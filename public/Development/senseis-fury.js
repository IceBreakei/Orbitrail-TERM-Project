import {weaponSizeMultiplier,attackTimeFormula} from './game-config.js';
import {totalHastePercent,totalWeaponDamage,rollAttackDamage} from './combat-stats.js';
import {stationaryWeaponIntervalScale} from './tuning-parts.js';
import {getAllEnemies,getEnemy,damageEnemy} from './world-state.js';
import {getCombatHitbox,getEnemyHurtbox,segmentHitsBody} from './combat-hitboxes.js';
import {createEnemySpatialIndex} from './enemy-spatial-index.js';
export const senseisFurySettings={interval:5/60,minimumFrames:3,damage:.85,area:1.6,speed:900,range:320,hitCooldown:1,splitCount:4,exDuration:10,exDamage:10};
/** Unbounded map axes use the visible edge; finite axes use the actual map boundary. */
export function senseisFuryEdgeDistance(origin,angle,view,bounds={}){
 const v=view||{x:origin.x-640,y:origin.y-360,width:1280,height:720},dx=Math.cos(angle),dy=Math.sin(angle),edges={left:Number.isFinite(bounds?.left)?bounds.left:v.x,right:Number.isFinite(bounds?.right)?bounds.right:v.x+v.width,top:Number.isFinite(bounds?.top)?bounds.top:v.y,bottom:Number.isFinite(bounds?.bottom)?bounds.bottom:v.y+v.height};
 const distances=[];if(Math.abs(dx)>1e-8)distances.push(((dx>0?edges.right:edges.left)-origin.x)/dx);if(Math.abs(dy)>1e-8)distances.push(((dy>0?edges.bottom:edges.top)-origin.y)/dy);const distance=Math.min(...distances.filter(n=>n>=0));return Number.isFinite(distance)?Math.max(1,distance):320;
}
export function createSenseisFuryAttack({random=Math.random}={}){
 const s=senseisFurySettings;let owner=null,enabled=true,time=0,cooldown=0,exRemaining=0,projectiles=[],shots=0;
 function reset(){if(owner?.combatBuffs)delete owner.combatBuffs['senseis-fury-ex'];owner=null;time=0;cooldown=0;exRemaining=0;projectiles=[];shots=0;}
 function cast(player){if(!player?.attackSlots?.some(w=>w?.id==='senseis-fury'))return false;if(owner!==player){reset();owner=player;}exRemaining=s.exDuration;player.combatBuffs??={};player.combatBuffs['senseis-fury-ex']={name:'It was supposed to be my win!',remaining:exRemaining};return true;}
 function emit(player,angle,view,bounds){const center=getCombatHitbox(player,false),size=s.area*weaponSizeMultiplier(player),dx=Math.cos(angle),dy=Math.sin(angle),edge=1/Math.hypot(dx/(center.rx||1),dy/(center.ry||1))+3,origin={x:center.x+dx*edge,y:center.y+dy*edge},exSkill=exRemaining>1e-8,range=exSkill?senseisFuryEdgeDistance(origin,angle,view,bounds):s.range;projectiles.push({...origin,angle,size,radius:40*size,age:0,distance:0,range,hits:new Map(),exSkill,alternate:shots%2});shots++;}
 function update(delta,player,aim=0,view=null,bounds=null){if(!player?.attackSlots?.some(w=>w?.id==='senseis-fury')){reset();return;}if(owner!==player){reset();owner=player;}if(!(delta>0))return;let left=delta,index=null;
  while(left>1e-8){if(enabled&&cooldown<=1e-8){emit(player,aim,view,bounds);cooldown=attackTimeFormula(s.interval*(player.tuningParts?stationaryWeaponIntervalScale(player):1),totalHastePercent(player),s.minimumFrames);}
   const dt=Math.min(left,1/120);left-=dt;time+=dt;cooldown=Math.max(0,cooldown-dt);exRemaining=Math.max(0,exRemaining-dt);if(player.combatBuffs?.['senseis-fury-ex']){if(exRemaining>1e-8)player.combatBuffs['senseis-fury-ex'].remaining=exRemaining;else delete player.combatBuffs['senseis-fury-ex'];}
   if(!projectiles.length)continue;index??=createEnemySpatialIndex(getAllEnemies(),getEnemyHurtbox);
   for(let i=projectiles.length-1;i>=0;i--){const b=projectiles[i],from={x:b.x,y:b.y},step=Math.min(s.speed*dt,b.range-b.distance);b.age+=dt;b.distance+=step;b.x+=Math.cos(b.angle)*step;b.y+=Math.sin(b.angle)*step;
    for(const enemy of index.querySegment(from,b,b.radius)){if(!getEnemy(enemy.id)||time-(b.hits.get(enemy.id)??-Infinity)<s.hitCooldown-1e-8)continue;const body=getEnemyHurtbox(enemy);if(!segmentHitsBody({...body,rx:body.rx+b.radius,ry:body.ry+b.radius},from.x,from.y,b.x,b.y))continue;b.hits.set(enemy.id,time);const base=totalWeaponDamage(player,'senseis-fury',s.damage,[],{projectileCount:s.splitCount,hitCooldownFrames:60})*(b.exSkill?s.exDamage:1),hit=rollAttackDamage(player,base,random,{target:enemy,weaponId:'senseis-fury',skillAttack:b.exSkill});damageEnemy(enemy.id,hit.damage,player,hit.type,{weaponId:'senseis-fury',canMiss:true,skillAttack:b.exSkill,noncriticalDamage:hit.noncriticalDamage});}
    if(b.distance>=b.range-1e-8)projectiles.splice(i,1);
   }
  }
 }
 function draw(ctx,camera){for(const b of projectiles){ctx.save();ctx.translate(b.x-camera.x,b.y-camera.y);ctx.rotate(b.angle);ctx.scale(1,b.alternate?-1:1);ctx.globalAlpha=Math.min(1,b.age/.025,Math.max(0,(b.range-b.distance)/70));const r=b.radius,g=ctx.createLinearGradient(-r,0,r,0);g.addColorStop(0,'rgba(0,175,165,0)');g.addColorStop(.55,b.alternate?'rgba(70,245,235,.6)':'rgba(0,190,175,.65)');g.addColorStop(1,'rgba(190,255,255,.98)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-r*.4,-r);ctx.quadraticCurveTo(r*1.3,0,-r*.4,r);ctx.quadraticCurveTo(r*.45,0,-r*.4,-r);ctx.fill();ctx.restore();}}
 return {ready:Promise.resolve(),cast,update,draw,reset,setAutoattackEnabled(v){enabled=Boolean(v);},getAuraSources(){return projectiles;},get projectiles(){return projectiles;},get shots(){return shots;},get exRemaining(){return exRemaining;}};
}
