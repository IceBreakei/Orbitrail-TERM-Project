import {weaponSizeMultiplier,studentHandbookSettings,throwingCardsSettings} from './game-config.js';
import {totalWeaponDamage,rollAttackDamage} from './combat-stats.js';
import {getAllEnemies,getEnemy,damageEnemy} from './world-state.js';
import {getCombatHitbox,getEnemyHurtbox,segmentHitsBody} from './combat-hitboxes.js';
import {createEnemySpatialIndex} from './enemy-spatial-index.js';
export const fullHouseSettings={interval:110/60,minimumInterval:110/60,duration:110/60,splitCount:8,books:{count:6,damage:.5,hitCooldown:40/60,area:1.5,speed:8*60,orbit:180,width:40,height:45.6},cards:{count:2,damage:1.25,hitCooldown:20/60,area:2,speed:10*60,orbit:300,width:28,height:37}};
/** A permanent orbit uses elapsed time, never Haste or repeated duration-based respawns. */
export function createFullHouseAttack({random=Math.random}={}){let owner=null,enabled=true,time=0,projectiles=[];const images={};
 const ready=Promise.all([['books','../sprites/attacks/Arius Student Handbook.png'],['cards','../sprites/attacks/Card Set.png']].map(([id,source])=>typeof Image==='undefined'?Promise.resolve():new Promise(resolve=>{const image=new Image();image.onload=()=>{images[id]=image;resolve();};image.onerror=()=>resolve();image.src=new URL(source,import.meta.url).href;})));
 function reset(){owner=null;time=0;projectiles=[];}
 function spawn(player){const body=getCombatHitbox(player,false);for(const kind of ['books','cards']){const s=fullHouseSettings[kind];for(let i=0;i<s.count;i++){const phase=i*Math.PI*2/s.count;projectiles.push({kind,phase,x:body.x,y:body.y,angle:phase,rotation:0,trail:[],trailElapsed:0,hits:new Map(),size:1,radius:0});}}}
 function update(delta,player){if(!player.attackSlots?.some(w=>w?.id==='full-house')){reset();return;}if(owner!==player){reset();owner=player;}if(!(delta>0))return;if(!enabled){projectiles=[];return;}if(!projectiles.length)spawn(player);
  const index=createEnemySpatialIndex(getAllEnemies(),getEnemyHurtbox);let left=delta;
  while(left>1e-8){const dt=Math.min(left,1/120);left-=dt;time+=dt;const center=getCombatHitbox(player,false),size=weaponSizeMultiplier(player),emerge=Math.min(1,time/.35),pose=emerge*emerge*(3-2*emerge);
   for(const b of projectiles){const s=fullHouseSettings[b.kind],from={x:b.x,y:b.y};b.angle+=dt*s.speed/(s.orbit*size);b.size=s.area*size*pose;b.orbit=s.orbit*size*pose;b.radius=Math.hypot(s.width,s.height)*b.size/2;b.x=center.x+Math.cos(b.angle)*b.orbit;b.y=center.y+Math.sin(b.angle)*b.orbit;b.rotation=b.kind==='cards'?time*throwingCardsSettings.spinSpeed:Math.sin(b.angle)*.12;
    b.trailDuration=b.kind==='cards'?Math.max(1.8,Math.PI*s.orbit*size/s.speed*1.25):1;
    for(const ghost of b.trail)ghost.age+=dt;while(b.trail.length&&b.trail[0].age>=b.trailDuration)b.trail.shift();b.trailElapsed+=dt;if(b.trailElapsed>=.05){b.trailElapsed%=.05;b.trail.push({x:b.x,y:b.y,rotation:b.rotation,size:b.size,angle:b.angle,age:0});while(b.trail.length>Math.ceil(b.trailDuration/.05)+1)b.trail.shift();}
    for(const enemy of index.querySegment(from,b,b.radius)){if(!getEnemy(enemy.id)||time-(b.hits.get(enemy.id)??-Infinity)<s.hitCooldown-1e-8)continue;const body=getEnemyHurtbox(enemy);if(!segmentHitsBody({...body,rx:body.rx+b.radius,ry:body.ry+b.radius},from.x,from.y,b.x,b.y))continue;b.hits.set(enemy.id,time);
     const base=totalWeaponDamage(player,'full-house',s.damage,[],{projectileCount:8,hitCooldownFrames:s.hitCooldown*60}),hit=rollAttackDamage(player,base,random,{target:enemy,weaponId:'full-house'});damageEnemy(enemy.id,hit.damage,player,hit.type,{weaponId:'full-house',noncriticalDamage:hit.noncriticalDamage,canMiss:true});
    }
   }
  }
 }
 function drawPose(ctx,camera,b,pose,alpha){const image=images[b.kind],s=fullHouseSettings[b.kind];if(!image||pose.size<=0)return;ctx.save();ctx.globalAlpha=alpha;ctx.translate(pose.x-camera.x,pose.y-camera.y);ctx.rotate(pose.rotation);ctx.scale(pose.size,pose.size);
  if(b.kind==='books')ctx.drawImage(image,48,12,200,228,-s.width/2,-s.height/2,s.width,s.height);
  else{ctx.scale(s.width/136,s.height/179);ctx.translate(-68,-89.5);ctx.beginPath();ctx.moveTo(25,0);ctx.lineTo(136,16);ctx.lineTo(113,179);ctx.lineTo(0,162);ctx.closePath();ctx.clip();ctx.drawImage(image,111,26,136,179,0,0,136,179);}ctx.restore();}
 function draw(ctx,camera){for(const b of projectiles){for(const g of b.trail){const fade=Math.max(0,1-g.age/b.trailDuration);drawPose(ctx,camera,b,{...g,size:g.size*(b.kind==='cards'?.35+.65*fade:fade)},b.kind==='cards'?.32*fade:.25*fade*fade);}drawPose(ctx,camera,b,b,1);}}
 return {ready,update,draw,reset,setAutoattackEnabled(v){enabled=Boolean(v);},getAuraSources(){return projectiles;},get projectileCount(){return projectiles.length;},get projectiles(){return projectiles;}};
}
