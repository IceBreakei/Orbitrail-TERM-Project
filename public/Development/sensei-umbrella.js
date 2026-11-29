import {totalHastePercent} from './combat-stats.js';
import {senseiUmbrellaSettings,senseiUmbrellaLevelStats,attackTimeFormula,weaponSizeMultiplier} from './game-config.js';
import {ensureCombatStats,totalWeaponDamage,rollAttackDamage} from './combat-stats.js';
import {stationaryWeaponIntervalScale} from './tuning-parts.js';
import {getAllEnemies,damageEnemy} from './world-state.js';
import {getCombatHitbox,getEnemyHurtbox} from './combat-hitboxes.js';
import {bayonetHits} from './wakamo-bayonet.js';

/** Continuous aimed melee slashes; each slash can hit every overlapping target once. */
export function createSenseiUmbrellaAttack({random=Math.random}={}){
 const s=senseiUmbrellaSettings;
 let owner=null,enabled=true,cooldown=0,swing=null,combo=null,shots=0,sprite=null;
 const ready=typeof Image==='undefined'?Promise.resolve():new Promise(resolve=>{sprite=new Image();sprite.onload=resolve;sprite.onerror=()=>{sprite=null;resolve();};sprite.src=new URL('../sprites/attacks/Mini Event - Long Umbrella.png',import.meta.url).href;});
 function reset(){owner=null;cooldown=0;swing=null;combo=null;shots=0;}
 function angle(age,reverse){const t=Math.min(1,Math.max(0,age/s.swingDuration)),e=t*t*(3-2*t);return (reverse?1:-1)*s.arc/2+(reverse?-1:1)*e*s.arc;}
 function slash(player,stats,aim,reverse=false){swing={age:0,aim,reverse,stats,size:stats.size*weaponSizeMultiplier(player),hits:new Set()};shots++;}
 function update(delta,player,aim=0){const weapon=player.attackSlots?.find(w=>w?.id==='sensei-umbrella');if(!weapon){reset();return;}if(owner!==player){reset();owner=player;}if(!(delta>0))return;
  let left=delta;while(left>1e-8){const dt=Math.min(left,1/120);left-=dt;cooldown=Math.max(0,cooldown-dt);
   if(combo){combo.delay-=dt;if(combo.delay<=0){slash(player,combo.stats,aim,true);combo=null;}}
   if(enabled&&cooldown<=1e-8&&!swing&&!combo){const stats=senseiUmbrellaLevelStats(weapon.level);slash(player,stats,aim);cooldown=attackTimeFormula(stats.interval*stationaryWeaponIntervalScale(player),totalHastePercent(player),s.minimumFrames);if(stats.count===2)combo={delay:1/12,stats};}
   if(!swing)continue;const previous=swing.aim+angle(swing.age,swing.reverse);swing.age+=dt;const next=swing.aim+angle(swing.age,swing.reverse),body=getCombatHitbox(player,false);
   for(const enemy of getAllEnemies()){if(enemy.hp<=0||swing.hits.has(enemy.id)||!bayonetHits(getEnemyHurtbox(enemy),body,previous,next,s.range*swing.size))continue;swing.hits.add(enemy.id);
    const base=totalWeaponDamage(player,'sensei-umbrella',s.damage,swing.stats.damageBonuses,{projectileCount:swing.stats.count,hitCooldownFrames:s.hitCooldown*60}),hit=rollAttackDamage(player,base,random,{target:enemy,weaponId:'sensei-umbrella'});damageEnemy(enemy.id,hit.damage,player,hit.type,{canMiss:true,weaponId:'sensei-umbrella'});
   }
   if(swing.age>=s.swingDuration-1e-8)swing=null;
  }
 }
 function draw(context,camera){if(!swing||!owner||!sprite?.complete||!sprite.naturalWidth)return;const body=getCombatHitbox(owner,false),scale=s.range*swing.size/300;
  function blade(age,alpha){context.save();context.translate(body.x-camera.x,body.y-camera.y);context.rotate(swing.aim+angle(age,swing.reverse));context.translate(20+s.range*swing.size*.5,0);context.rotate(-Math.PI*.75);context.globalAlpha=alpha;context.drawImage(sprite,18,12,270,216,-135*scale,-108*scale,270*scale,216*scale);context.restore();}
  for(let i=3;i>0;i--){const age=swing.age-i*.009;if(age>=0)blade(age,.12*(1-i/4));}blade(swing.age,Math.min(1,swing.age/.012,(s.swingDuration-swing.age)/.012));
 }
 return {ready,update,draw,reset,get shotsFired(){return shots;},get active(){return Boolean(swing);},setAutoattackEnabled(value){enabled=Boolean(value);if(!enabled){swing=null;combo=null;}},getAuraSources(){if(!swing||!owner)return [];const b=getCombatHitbox(owner,false),a=swing.aim+angle(swing.age,swing.reverse),r=20+s.range*swing.size*.5;return [{x:b.x+Math.cos(a)*r,y:b.y+Math.sin(a)*r}];}};
}
