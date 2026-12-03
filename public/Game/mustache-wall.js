import {weaponSizeMultiplier,weaponKnockbackMultiplier} from './game-config.js';
import {totalWeaponDamage,rollAttackDamage} from './combat-stats.js';
import {getAllEnemies,getEnemy,damageEnemy} from './world-state.js';
import {getCombatHitbox,getEnemyHurtbox} from './combat-hitboxes.js';
import {beginKnockback} from './knockback.js';
export const mustacheWallSettings={damage:2,interval:10,minimumInterval:10,count:4,hitCooldown:.5,area:2,duration:10,eraseChance:.1,knockbackSeconds:.25,knockbackSpeed:16*60,wallLength:112,wallThickness:22,orbit:56};
/** Four touching sides form a closed box; aiming rotates the whole enclosure. */
export function mustacheWallGeometry(player,angle=0){const center=getCombatHitbox(player,false),scale=weaponSizeMultiplier(player)*(player.flat===true?1.2:1)*mustacheWallSettings.area;
 return Array.from({length:4},(_,i)=>{const a=angle+i*Math.PI/2;return {x:center.x+Math.cos(a)*56*scale,y:center.y+Math.sin(a)*56*scale,angle:a,length:112*scale,thickness:22*scale};});}
export function mustacheWallTouches(wall,body){const dx=body.x-wall.x,dy=body.y-wall.y,c=Math.cos(wall.angle),s=Math.sin(wall.angle),normal=dx*c+dy*s,tangent=-dx*s+dy*c,rx=body.rx??body.radius??0,ry=body.ry??body.radius??0;
 return Math.abs(normal)<=wall.thickness/2+Math.hypot(rx*c,ry*s)&&Math.abs(tangent)<=wall.length/2+Math.hypot(rx*s,ry*c);}
export function createMustacheWallAttack({random=Math.random}={}){let owner=null,time=0,walls=[],bouncers=[],exRemaining=0,enabled=true;
 function reset(){if(owner?.combatBuffs)delete owner.combatBuffs['mustache-wall-ex'];owner=null;time=0;walls=[];bouncers=[];exRemaining=0;}
 function cast(player,angle=0){if(!player.attackSlots?.some(w=>w?.id==='mustache-wall'))return false;if(owner!==player){reset();owner=player;}exRemaining=12;const body=getCombatHitbox(player,false),shape=mustacheWallGeometry(player,angle)[0];bouncers=Array.from({length:12},(_,i)=>{const a=angle+i*Math.PI/6+(random()-.5)*.15;return {...shape,x:body.x,y:body.y,angle:a,vx:Math.cos(a)*300,vy:Math.sin(a)*300,hits:new Map(),exSkill:true};});player.combatBuffs??={};player.combatBuffs['mustache-wall-ex']={name:'Mustache Wall',remaining:12};return true;}
 function update(delta,player,angle=0,eraseProjectiles,viewport={x:player.x-640,y:player.y-360,width:1280,height:720}){if(!player.attackSlots?.some(w=>w?.id==='mustache-wall')){reset();return;}if(owner!==player){reset();owner=player;}if(!(delta>0))return;time+=delta;
  const geometry=mustacheWallGeometry(player,angle);if(!enabled)walls=[];else if(!walls.length)walls=geometry.map(w=>({...w,hits:new Map()}));else walls.forEach((w,i)=>Object.assign(w,geometry[i]));
  if(exRemaining>0){exRemaining=Math.max(0,exRemaining-delta);if(exRemaining===0){bouncers=[];if(player.combatBuffs)delete player.combatBuffs['mustache-wall-ex'];}else{player.combatBuffs['mustache-wall-ex'].remaining=exRemaining;for(const b of bouncers){b.x+=b.vx*delta;b.y+=b.vy*delta;const radius=Math.hypot(b.length,b.thickness)/2;
    for(const [axis,velocity,start,extent]of [['x','vx',viewport.x,viewport.width],['y','vy',viewport.y,viewport.height]]){const lo=start+radius,hi=start+extent-radius;if(hi<=lo){b[axis]=start+extent/2;b[velocity]=0;continue;}while(b[axis]<lo||b[axis]>hi){if(b[axis]<lo){b[axis]=lo+(lo-b[axis]);b[velocity]=Math.abs(b[velocity]);}if(b[axis]>hi){b[axis]=hi-(b[axis]-hi);b[velocity]=-Math.abs(b[velocity]);}}}b.angle=Math.atan2(b.vy,b.vx);}}}
  const enemies=getAllEnemies();for(const wall of [...walls,...bouncers]){
   if(eraseProjectiles)eraseProjectiles({player,attack:wall,eraseChance:.1,random,intersects:p=>mustacheWallTouches(wall,{x:p.x,y:p.y,rx:p.radius||0,ry:p.radius||0})});
   for(const enemy of enemies){if(!getEnemy(enemy.id)||time-(wall.hits.get(enemy.id)??-Infinity)<.5-1e-8||!mustacheWallTouches(wall,getEnemyHurtbox(enemy)))continue;
    wall.hits.set(enemy.id,time);const base=totalWeaponDamage(player,'mustache-wall',2,[],{projectileCount:4,hitCooldownFrames:30}),hit=rollAttackDamage(player,base,random,{target:enemy,weaponId:'mustache-wall',damageMod:player.flat===true?1.2:1,skillAttack:Boolean(wall.exSkill)});
    if(damageEnemy(enemy.id,hit.damage,player,hit.type,{weaponId:'mustache-wall',skillAttack:Boolean(wall.exSkill),noncriticalDamage:hit.noncriticalDamage,canMiss:true})===false)continue;
    const target=getEnemy(enemy.id);if(target){const distance=16*60*.25*weaponKnockbackMultiplier(player),motion=beginKnockback(target,Math.cos(wall.angle)*distance,Math.sin(wall.angle)*distance,.25);if(motion){target.skillKnockback=motion;target.knockbackMovementRemaining=Math.max(target.knockbackMovementRemaining||0,.25);}}
   }
  }
 }
 function draw(ctx,camera){for(const wall of [...walls,...bouncers]){ctx.save();ctx.translate(wall.x-camera.x,wall.y-camera.y);ctx.rotate(wall.angle+Math.PI/2);const w=wall.length,h=wall.thickness;ctx.shadowBlur=0;
  const fill=ctx.createLinearGradient(0,-h/2,0,h/2);fill.addColorStop(0,'#ffffff');fill.addColorStop(.4,'#f5f5f8');fill.addColorStop(1,'#c9cbd4');ctx.fillStyle=fill;ctx.strokeStyle='#969ba9';ctx.lineWidth=2;
  // A raised center and two curled lobes give the inflatable its mustache silhouette.
  ctx.beginPath();ctx.moveTo(0,-h*.35);ctx.bezierCurveTo(-w*.15,-h*.8,-w*.3,h*.3,-w*.5,-h*.3);ctx.bezierCurveTo(-w*.5,h*.9,-w*.18,h*.8,0,h*.1);ctx.bezierCurveTo(w*.18,h*.8,w*.5,h*.9,w*.5,-h*.3);ctx.bezierCurveTo(w*.3,h*.3,w*.15,-h*.8,0,-h*.35);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=h*.12;ctx.beginPath();ctx.moveTo(-w*.35,0);ctx.quadraticCurveTo(-w*.2,-h*.15,-w*.07,-h*.05);ctx.moveTo(w*.07,-h*.05);ctx.quadraticCurveTo(w*.2,-h*.15,w*.35,0);ctx.stroke();ctx.restore();}}
 return {ready:Promise.resolve(),cast,update,draw,reset,setAutoattackEnabled(v){enabled=Boolean(v);},getAuraSources(){return [...walls,...bouncers];},get projectileCount(){return walls.length+bouncers.length;},get exRemaining(){return exRemaining;},get bouncers(){return bouncers;},get walls(){return walls;}};
}
