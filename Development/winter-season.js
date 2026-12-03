import {weaponSizeMultiplier} from './game-config.js';
import {totalWeaponDamage,rollAttackDamage} from './combat-stats.js';
import {getAllEnemies,getEnemy,damageEnemy} from './world-state.js';
import {getCombatHitbox,getEnemyHurtbox,segmentHitsBody} from './combat-hitboxes.js';
import {createEnemySpatialIndex} from './enemy-spatial-index.js';
export const winterSeasonSettings={bookCount:5,bookDamage:.25,bookHitCooldown:40/60,bookArea:1.3,bookSpeed:360,orbit:160,width:40,height:45.6,shardDamage:.7,shardInterval:8/60,shardDuration:25/60,shardSpeed:1200,shardHitLimit:7,shardHitCooldown:.25,shardLength:34,shardWidth:12,slowPercent:30,slowSeconds:1,exDuration:15,outerOrbit:260};
/** Permanent books have independent fixed firing clocks; neither clock depends on Haste. */
export function createWinterSeasonAttack({random=Math.random}={}){
 const s=winterSeasonSettings;let owner=null,enabled=true,time=0,exRemaining=0,books=[],shards=[],shots=0,image=null;
 const ready=typeof Image==='undefined'?Promise.resolve():new Promise(resolve=>{image=new Image();image.onload=resolve;image.onerror=()=>{image=null;resolve();};image.src=new URL('../sprites/attacks/Arius Student Handbook.png',import.meta.url).href;});
 function reset(){if(owner?.combatBuffs)delete owner.combatBuffs['winter-season-ex'];owner=null;time=0;exRemaining=0;books=[];shards=[];shots=0;}
 function ring(ring){for(let i=0;i<s.bookCount;i++)books.push({ring,angle:i*Math.PI*2/s.bookCount+(ring?Math.PI/s.bookCount:0),x:0,y:0,hits:new Map(),fire:0,trail:[],trailTime:0,size:0,radius:0});}
 function cast(player){if(!player.attackSlots?.some(w=>w?.id==='winter-season'))return false;if(owner!==player){reset();owner=player;}exRemaining=s.exDuration;player.combatBuffs??={};player.combatBuffs['winter-season-ex']={name:'Cascade of Winter',remaining:s.exDuration};return true;}
 function hit(enemy,scale,frames,exSkill=false){const base=totalWeaponDamage(owner,'winter-season',scale,[],{projectileCount:s.bookCount,hitCooldownFrames:frames}),roll=rollAttackDamage(owner,base,random,{target:enemy,weaponId:'winter-season',skillAttack:exSkill});return damageEnemy(enemy.id,roll.damage,owner,roll.type,{weaponId:'winter-season',skillAttack:exSkill,noncriticalDamage:roll.noncriticalDamage,canMiss:true});}
 function fire(book,size,enemies){enemies=enemies.filter(e=>getEnemy(e.id)&&e.hp>0);if(!enemies.length)return;const target=enemies.reduce((best,e)=>{const body=getEnemyHurtbox(e);return !best||Math.hypot(body.x-book.x,body.y-book.y)<best.distance?{body,distance:Math.hypot(body.x-book.x,body.y-book.y)}:best;},null),angle=Math.atan2(target.body.y-book.y,target.body.x-book.x),count=book.ring?2:1;
  for(let i=0;i<count;i++){const a=angle+(count===2?(i?1:-1)*.055:0);shards.push({x:book.x,y:book.y,angle:a,age:0,size,radius:Math.hypot(s.shardLength,s.shardWidth)*size/2,remaining:s.shardHitLimit,hits:new Map(),exSkill:book.ring===1});shots++;}
 }
 function update(delta,player){if(!player.attackSlots?.some(w=>w?.id==='winter-season')){reset();return;}if(owner!==player){reset();owner=player;}if(!(delta>0))return;const enemies=getAllEnemies().filter(e=>e.hp>0),index=createEnemySpatialIndex(enemies,getEnemyHurtbox);let left=delta;
  while(left>1e-8){const dt=Math.min(left,1/120,exRemaining>1e-8?exRemaining:Infinity);left-=dt;time+=dt;exRemaining=Math.max(0,exRemaining-dt);if(player.combatBuffs?.['winter-season-ex']){if(exRemaining>1e-8)player.combatBuffs['winter-season-ex'].remaining=exRemaining;else delete player.combatBuffs['winter-season-ex'];}
   const size=weaponSizeMultiplier(player),center=getCombatHitbox(player,false);
   if(enabled){if(!books.length)ring(0);if(exRemaining>1e-8&&!books.some(b=>b.ring===1))ring(1);if(exRemaining<=1e-8)books=books.filter(b=>b.ring===0);
    for(const b of books){const radius=(b.ring?s.outerOrbit:s.orbit)*size,emerge=Math.min(1,time/.35),from=b.size?{x:b.x,y:b.y}:center;b.size=s.bookArea*size*emerge;b.radius=Math.hypot(s.width,s.height)*b.size/2;b.angle+=dt*s.bookSpeed/radius;b.x=center.x+Math.cos(b.angle)*radius*emerge;b.y=center.y+Math.sin(b.angle)*radius*emerge;
     for(const g of b.trail)g.age+=dt;b.trail=b.trail.filter(g=>g.age<.7);b.trailTime+=dt;if(b.trailTime>=.05){b.trailTime%=.05;b.trail.push({x:b.x,y:b.y,size:b.size,age:0});}
     for(const enemy of index.querySegment(from,b,b.radius)){if(!getEnemy(enemy.id)||time-(b.hits.get(enemy.id)??-Infinity)<s.bookHitCooldown-1e-8)continue;const body=getEnemyHurtbox(enemy);if(!segmentHitsBody({...body,rx:body.rx+b.radius,ry:body.ry+b.radius},from.x,from.y,b.x,b.y))continue;b.hits.set(enemy.id,time);hit(enemy,s.bookDamage,40,b.ring===1);}
     b.fire-=dt;if(b.fire<=1e-8){fire(b,size,enemies);b.fire+=s.shardInterval;}
    }
   }else books=[];
   for(let i=shards.length-1;i>=0;i--){const b=shards[i],from={x:b.x,y:b.y};b.age+=dt;b.x+=Math.cos(b.angle)*s.shardSpeed*dt;b.y+=Math.sin(b.angle)*s.shardSpeed*dt;const targets=index.querySegment(from,b,b.radius).sort((a,c)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(c.x-from.x,c.y-from.y));for(const enemy of targets){if(b.remaining<=0)break;if(!getEnemy(enemy.id)||time-(b.hits.get(enemy.id)??-Infinity)<s.shardHitCooldown-1e-8)continue;const body=getEnemyHurtbox(enemy);if(!segmentHitsBody({...body,rx:body.rx+b.radius,ry:body.ry+b.radius},from.x,from.y,b.x,b.y))continue;b.hits.set(enemy.id,time);b.remaining--;if(hit(enemy,s.shardDamage,15,b.exSkill)!==false&&getEnemy(enemy.id)){enemy.areaSlowRemaining=Math.max(enemy.areaSlowRemaining||0,s.slowSeconds);enemy.areaSlowPercent=Math.max(enemy.areaSlowPercent||0,s.slowPercent);}}
    if(b.age>=s.shardDuration-1e-8||b.remaining<=0)shards.splice(i,1);
   }
  }
 }
 function drawBook(ctx,camera,b,alpha=1){if(!image?.complete||!image.naturalWidth)return;ctx.save();ctx.globalAlpha=alpha;ctx.translate(b.x-camera.x,b.y-camera.y);ctx.scale(b.size,b.size);ctx.drawImage(image,48,12,200,228,-s.width/2,-s.height/2,s.width,s.height);ctx.restore();}
 function draw(ctx,camera){for(const b of books){for(const g of b.trail){const fade=1-g.age/.7;drawBook(ctx,camera,{...g,size:g.size*fade},.22*fade*fade);}drawBook(ctx,camera,b);}for(const b of shards){ctx.save();ctx.translate(b.x-camera.x,b.y-camera.y);ctx.rotate(b.angle);ctx.scale(b.size,b.size);ctx.globalAlpha=Math.min(1,(s.shardDuration-b.age)/.08);ctx.fillStyle='#71cfff';ctx.strokeStyle='#dcf9ff';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(s.shardLength/2,0);ctx.lineTo(-s.shardLength/2,-s.shardWidth/2);ctx.lineTo(-s.shardLength*.3,0);ctx.lineTo(-s.shardLength/2,s.shardWidth/2);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}}
 return {ready,update,draw,cast,reset,setAutoattackEnabled(v){enabled=Boolean(v);},getAuraSources(){return [...books,...shards];},get books(){return books;},get shards(){return shards;},get shotsFired(){return shots;},get exRemaining(){return exRemaining;}};
}
