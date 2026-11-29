import {resetLevelStatUpgrades} from './item-catalog.js';
import {mooncakesStats} from './item-catalog.js';
import {onEnemyDamage,getEnemy,damageEnemy} from './world-state.js';

/** Repeats copy the resolved initial hit; no new damage penalty, critical roll or repeat chain. */
export function createMooncakesEffects({getPlayer,getCharacters=()=>[getPlayer()],random=Math.random}){
 const stop=onEnemyDamage(({enemy,source,requestedDamage,hitType,weaponId,triggersSkills})=>{
  if(source!==getPlayer()||triggersSkills===false||enemy.hp<=0||getEnemy(enemy.id)!==enemy||!source.attackSlots?.some(w=>w?.id===weaponId))return;
  const stats=mooncakesStats(source);if(!stats.repeatChance||random()>=stats.repeatChance)return;
  const damage=Math.max(1,Math.round(requestedDamage*.33));
  damageEnemy(enemy.id,damage,source,hitType,{weaponId,isCritical:false,triggersSkills:false,mooncakesRepeat:true});
 });
 return {reset(){for(const player of getCharacters()){player.mooncakesHastePicks=0;resetLevelStatUpgrades(player);}},dispose(){stop();}};
}
