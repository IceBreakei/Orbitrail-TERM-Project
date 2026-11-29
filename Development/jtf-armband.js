import {jtfArmbandStats,unlockContent} from './item-catalog.js';
import {onPlayerHit,onPlayerHealthDamage} from './player-stats.js';
import {rollAttackDamage} from './combat-stats.js';
import {getAllEnemies,damageEnemy} from './world-state.js';
import {getCombatHitbox} from './combat-hitboxes.js';

/** Counters identify the attacker explicitly; projectile distance is irrelevant. */
export function createJTFArmbandEffects({getPlayer,random=Math.random}){
 let damageTotals=new WeakMap();
 const removeDamage=onPlayerHealthDamage((player,amount)=>{
  if(player!==getPlayer())return;
  const total=(damageTotals.get(player)||0)+Math.max(0,amount||0);
  damageTotals.set(player,total);
  if(total>=500){unlockContent('achievement:student-council-order');unlockContent('jtf-armband');}
 });
 const remove=onPlayerHit((player,hit)=>{
  if(player!==getPlayer())return;
  const stats=jtfArmbandStats(player),attacker=hit.attacker;
  if(!stats.chance||!attacker||attacker.hp<=0||random()>=stats.chance)return;
  const targets=new Set([attacker]);
  if(stats.radius){const center=getCombatHitbox(attacker,true);
   for(const enemy of getAllEnemies()){
    if(enemy.hp<=0||enemy.supplyBox)continue;
    const body=getCombatHitbox(enemy,true);
    if(Math.hypot(body.x-center.x,body.y-center.y)<=stats.radius)targets.add(enemy);
   }
  }
  for(const enemy of targets){const result=rollAttackDamage(player,stats.damage,random,{target:enemy});
   damageEnemy(enemy.id,result.damage,player,result.type,{weaponId:'jtf-armband'});
  }
 });
 return {reset(){damageTotals=new WeakMap();},dispose(){remove();removeDamage();damageTotals=new WeakMap();}};
}
