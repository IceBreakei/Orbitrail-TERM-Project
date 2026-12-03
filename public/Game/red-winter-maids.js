import {weaponSizeMultiplier,weaponKnockbackMultiplier,attackTimeFormula} from './game-config.js';
import {totalHastePercent,totalWeaponDamage,rollAttackDamage} from './combat-stats.js';
import {stationaryWeaponIntervalScale} from './tuning-parts.js';
import {getAllEnemies,getEnemy,damageEnemy,isBossEnemy} from './world-state.js';
import {getCombatHitbox,getEnemyHurtbox,segmentHitsBody} from './combat-hitboxes.js';
import {createEnemySpatialIndex} from './enemy-spatial-index.js';
import {drawLuminousPlasma} from './luminous-nova.js';
import {beginKnockback} from './knockback.js';
export const redWinterMaidsSettings={interval:1,minimumFrames:20,volleyDuration:.5,projectileDuration:.5,speed:900,slashGap:5/60,bulletGap:3/60,slashDamage:1.3,bulletDamage:1.1,slashArea:1.5,bulletArea:1.25,slashLimit:10,bulletLimit:5,hitCooldown:.5,splitCount:6,exDuration:10,chainRange:125};
/** Haste changes volley starts only. Emission clocks retain their frame-based gaps. */
export function createRedWinterMaidsAttack({random=Math.random}={}){const s=redWinterMaidsSettings;let owner=null,enabled=true,time=0,cooldown=0,exRemaining=0,volleys=[],projectiles=[],counts={slash:0,bullet:0,chain:0};
 function reset(){if(owner?.combatBuffs)delete owner.combatBuffs['red-winter-maids-ex'];owner=null;time=0;cooldown=0;exRemaining=0;volleys=[];projectiles=[];counts={slash:0,bullet:0,chain:0};}
 function cast(player){if(!player.attackSlots?.some(w=>w?.id==='red-winter-maids'))return false;if(owner!==player){reset();owner=player;}exRemaining=s.exDuration;player.combatBuffs??={};player.combatBuffs['red-winter-maids-ex']={name:'Soviet Cleanliness',remaining:exRemaining};return true;}
 function emit(player,kind,angle){const center=getCombatHitbox(player,false),size=weaponSizeMultiplier(player)*(kind==='slash'?s.slashArea:s.bulletArea),dx=Math.cos(angle),dy=Math.sin(angle),edge=1/Math.hypot(dx/center.rx,dy/center.ry)+3;projectiles.push({kind,color:kind==='bullet'?'red':undefined,x:center.x+dx*edge,y:center.y+dy*edge,angle,age:0,speed:s.speed,size,radius:(kind==='slash'?28:5)*size,remaining:kind==='slash'?s.slashLimit:s.bulletLimit,hits:new Map(),exSkill:exRemaining>0});counts[kind]++;}
 function update(delta,player,aim=0,eraseProjectiles){if(!player.attackSlots?.some(w=>w?.id==='red-winter-maids')){reset();return;}if(owner!==player){reset();owner=player;}if(!(delta>0))return;let left=delta,index=null;
  while(left>1e-8){if(enabled&&cooldown<=1e-8){volleys.push({age:0,slash:0,bullet:0});cooldown=attackTimeFormula(s.interval*(player.tuningParts?stationaryWeaponIntervalScale(player):1),totalHastePercent(player),s.minimumFrames);}
   for(const v of volleys){while(v.slash<s.volleyDuration-1e-8&&v.age+1e-8>=v.slash){for(const offset of [-.22,0,.22])emit(player,'slash',aim+offset);v.slash+=s.slashGap;}while(v.bullet<s.volleyDuration-1e-8&&v.age+1e-8>=v.bullet){emit(player,'bullet',aim+Math.PI+(random()-.5)*.55);v.bullet+=s.bulletGap;}}
   const dt=Math.min(left,1/120);left-=dt;time+=dt;cooldown=Math.max(0,cooldown-dt);for(const v of volleys)v.age+=dt;volleys=volleys.filter(v=>v.age<s.volleyDuration-1e-8);exRemaining=Math.max(0,exRemaining-dt);if(player.combatBuffs?.['red-winter-maids-ex']){if(exRemaining>1e-8)player.combatBuffs['red-winter-maids-ex'].remaining=exRemaining;else delete player.combatBuffs['red-winter-maids-ex'];}
   if(!projectiles.length)continue;if(!index)index=createEnemySpatialIndex(getAllEnemies(),getEnemyHurtbox);const pending=[];
   for(let i=projectiles.length-1;i>=0;i--){const b=projectiles[i],from={x:b.x,y:b.y};b.age+=dt;b.x+=Math.cos(b.angle)*s.speed*dt;b.y+=Math.sin(b.angle)*s.speed*dt;
    if(b.kind==='slash'&&b.exSkill&&exRemaining>0&&eraseProjectiles)eraseProjectiles({player,attack:b,eraseChance:1,random,intersects:p=>segmentHitsBody({x:p.x,y:p.y,rx:(p.radius||0)+b.radius,ry:(p.radius||0)+b.radius},from.x,from.y,b.x,b.y)});
    const targets=index.querySegment(from,b,b.radius).filter(e=>getEnemy(e.id)&&time-(b.hits.get(e.id)??-Infinity)>=s.hitCooldown-1e-8).sort((a,c)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(c.x-from.x,c.y-from.y));
    for(const enemy of targets){if(b.remaining<=0)break;const body=getEnemyHurtbox(enemy);if(!segmentHitsBody({...body,rx:body.rx+b.radius,ry:body.ry+b.radius},from.x,from.y,b.x,b.y))continue;b.hits.set(enemy.id,time);b.remaining--;
     const base=totalWeaponDamage(player,'red-winter-maids',b.kind==='slash'?s.slashDamage:s.bulletDamage,[],{projectileCount:s.splitCount,hitCooldownFrames:30}),hit=rollAttackDamage(player,base,random,{target:enemy,weaponId:'red-winter-maids',skillAttack:b.exSkill});if(damageEnemy(enemy.id,hit.damage,player,hit.type,{weaponId:'red-winter-maids',canMiss:true,skillAttack:b.exSkill,noncriticalDamage:hit.noncriticalDamage})===false)continue;
     if(b.exSkill&&exRemaining>0&&b.kind==='slash'&&!isBossEnemy(enemy)){const distance=120*weaponKnockbackMultiplier(player),motion=beginKnockback(enemy,Math.cos(b.angle)*distance,Math.sin(b.angle)*distance,.15);if(motion){enemy.skillKnockback=motion;enemy.knockbackMovementRemaining=Math.max(enemy.knockbackMovementRemaining||0,.15);}}
     if(b.exSkill&&exRemaining>0&&b.kind==='bullet'&&!b.didChain){b.didChain=true;const next=getAllEnemies().filter(e=>e.id!==enemy.id&&getEnemy(e.id)&&!b.hits.has(e.id)).map(e=>({enemy:e,body:getEnemyHurtbox(e)})).filter(t=>Math.hypot(t.body.x-body.x,t.body.y-body.y)<=s.chainRange).sort((a,c)=>Math.hypot(a.body.x-body.x,a.body.y-body.y)-Math.hypot(c.body.x-body.x,c.body.y-body.y))[0];if(next){pending.push({...b,x:body.x,y:body.y,angle:Math.atan2(next.body.y-body.y,next.body.x-body.x),age:0,color:'red',didChain:false,remaining:s.bulletLimit,hits:new Map(b.hits)});counts.chain++;}}
    }
    if(b.remaining<=0||b.age>=s.projectileDuration-1e-8)projectiles.splice(i,1);
   }projectiles.push(...pending);
  }
 }
 function draw(ctx,camera){for(const b of projectiles){if(b.kind==='bullet'){drawLuminousPlasma(ctx,camera,b,10*b.size,s.projectileDuration);continue;}ctx.save();ctx.translate(b.x-camera.x,b.y-camera.y);ctx.rotate(b.angle);ctx.globalAlpha=Math.min(1,b.age/.025,Math.max(0,(s.projectileDuration-b.age)/.12));const r=b.radius,g=ctx.createLinearGradient(-r,0,r,0);g.addColorStop(0,'rgba(180,229,255,0)');g.addColorStop(.65,'rgba(210,242,255,.55)');g.addColorStop(1,'rgba(255,255,255,.95)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-r*.4,-r);ctx.quadraticCurveTo(r*1.3,0,-r*.4,r);ctx.quadraticCurveTo(r*.45,0,-r*.4,-r);ctx.fill();ctx.restore();}}
 return {ready:Promise.resolve(),cast,update,draw,reset,setAutoattackEnabled(v){enabled=Boolean(v);if(!enabled)volleys=[];},getAuraSources(){return projectiles;},get projectiles(){return projectiles;},get projectileCount(){return projectiles.length;},get shots(){return {...counts};},get exRemaining(){return exRemaining;}};
}
