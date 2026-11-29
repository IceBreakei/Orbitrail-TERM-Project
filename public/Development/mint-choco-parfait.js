import {mintChocoParfaitStats} from './item-catalog.js';
import {characterCriticalMultiplier} from './combat-stats.js';
import {onModifyEnemyHit} from './world-state.js';

/** Count accepted hits, after misses; visual-only critical copies cannot advance this counter. */
export function createMintChocoParfaitEffects({getPlayer}){
 let counts=new WeakMap();
 const stop=onModifyEnemyHit(({enemy,source,amount,hitType,options})=>{
  if(!source||source!==getPlayer())return;
  if(!mintChocoParfaitStats(source).super){counts.delete(source);return;}
  if(options.triggersSkills===false||options.isCritical===false||['yuuka','sensei'].includes(enemy.type))return;
  const count=((counts.get(source)||0)+1)%10;counts.set(source,count);
  if(count||['critical','orangecritical','supercritical'].includes(hitType))return;
  const multiplier=characterCriticalMultiplier(source);
  return {amount:Math.max(1,Math.round(amount*multiplier)),hitType:multiplier>=2?'orangecritical':'critical',options:{...options,isCritical:true}};
 });
 return {reset(){counts=new WeakMap();},dispose(){stop();counts=new WeakMap();}};
}
