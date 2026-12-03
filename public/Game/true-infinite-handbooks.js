import {weaponSizeMultiplier} from './game-config.js';
import {totalWeaponDamage,rollAttackDamage} from './combat-stats.js';
import {getAllEnemies,getEnemy,damageEnemy,onEnemyDefeat} from './world-state.js';
import {getCombatHitbox,getEnemyHurtbox,segmentHitsBody} from './combat-hitboxes.js';
import {createEnemySpatialIndex} from './enemy-spatial-index.js';
const ringStats={count:6,damage:1.15,hitCooldown:40/60,area:1.5,speed:8*60,width:40,height:45.6};
export const infiniteHandbookSettings={interval:110/60,minimumInterval:110/60,duration:110/60,splitCount:8,
 arius:{...ringStats,area:1.5,orbit:180,direction:1,color:null},millennium:{...ringStats,area:1.875,orbit:270,direction:-1,color:'#287bd0'},abydos:{...ringStats,area:2.25,orbit:360,direction:1,color:'#7c293e'},extra:{...ringStats,area:2.625,orbit:450,direction:-1,color:null,exOnly:true}};
export function createInfiniteHandbookWeapon(){return {id:'true-infinite-student-handbooks',name:'True Infinite Student Handbooks',level:1,maxLevel:1,attackType:'Melee',ranged:false,isSynergy:true,isSuperSynergy:true,exSkill:true,skillName:'Follow the School Rules!',critChancePercent:20,inheritedSuperMint:false,icon:'../sprites/attacks/Book Band.png',iconFit:true,consumedWeaponIds:['full-house','student-handbook','throwing-cards'],consumedItemIds:['mint-choco-parfait']};}
/** Crop and tint once at load time; keep original luminance, lettering and alpha. */
export function recolorHandbook(image,color,createCanvas=()=>document.createElement('canvas')){const canvas=createCanvas();canvas.width=200;canvas.height=228;const ctx=canvas.getContext('2d');ctx.drawImage(image,48,12,200,228,0,0,200,228);if(color){ctx.globalCompositeOperation='color';ctx.fillStyle=color;ctx.fillRect(0,0,200,228);ctx.globalCompositeOperation='destination-in';ctx.drawImage(image,48,12,200,228,0,0,200,228);ctx.globalCompositeOperation='source-over';}return canvas;}
/** A permanent orbit uses elapsed time, never Haste or repeated duration-based respawns. */
export function createInfiniteHandbookAttack({random=Math.random}={}){let owner=null,enabled=true,time=0,projectiles=[],remainingKills=0;const images={};
 const ready=typeof Image==='undefined'?Promise.resolve():new Promise(resolve=>{const image=new Image();image.onload=()=>{for(const kind of ['arius','millennium','abydos','extra'])images[kind]=recolorHandbook(image,infiniteHandbookSettings[kind].color);resolve();};image.onerror=()=>resolve();image.src=new URL('../sprites/attacks/Arius Student Handbook.png',import.meta.url).href;});
 function endEX(){remainingKills=0;projectiles=projectiles.filter(b=>!b.exOnly);if(owner?.combatBuffs)delete owner.combatBuffs['true-infinite-student-handbooks-ex'];}
 const stopDefeats=onEnemyDefeat(({source})=>{if(source!==owner||remainingKills<=0)return;remainingKills--;if(remainingKills<=0)endEX();else owner.combatBuffs['true-infinite-student-handbooks-ex'].stacks=remainingKills;});
 function resetVisuals(){time=0;projectiles=[];}
 function reset(){endEX();owner=null;time=0;projectiles=[];}
 function cast(player){if(!player.attackSlots?.some(w=>w?.id==='true-infinite-student-handbooks'))return false;if(owner!==player){reset();owner=player;}if(!projectiles.length)spawn(player);projectiles=projectiles.filter(b=>!b.exOnly);spawn(player,['extra']);remainingKills=100;player.combatBuffs??={};player.combatBuffs['true-infinite-student-handbooks-ex']={name:'Follow the School Rules! - defeats remaining',stacks:100};return true;}

 function spawn(player,kinds=['arius','millennium','abydos']){const body=getCombatHitbox(player,false);for(const kind of kinds){const s=infiniteHandbookSettings[kind];for(let i=0;i<s.count;i++){const phase=i*Math.PI*2/s.count;projectiles.push({kind,phase,exOnly:Boolean(s.exOnly),born:time,x:body.x,y:body.y,angle:phase,rotation:0,trail:[],trailElapsed:0,hits:new Map(),size:1,radius:0});}}}
 function update(delta,player){if(!player.attackSlots?.some(w=>w?.id==='true-infinite-student-handbooks')){reset();return;}if(owner!==player){reset();owner=player;}if(!(delta>0))return;if(!enabled&&!remainingKills){projectiles=[];return;}if(!projectiles.length){spawn(player);if(remainingKills)spawn(player,['extra']);}
  const index=createEnemySpatialIndex(getAllEnemies(),getEnemyHurtbox);let left=delta;
  while(left>1e-8){const dt=Math.min(left,1/120);left-=dt;time+=dt;const center=getCombatHitbox(player,false),size=weaponSizeMultiplier(player),emerge=Math.min(1,time/.35),pose=emerge*emerge*(3-2*emerge);
   for(const b of projectiles){if(b.exOnly&&!remainingKills)continue;const s=infiniteHandbookSettings[b.kind],from={x:b.x,y:b.y};b.angle+=dt*s.speed*s.direction/(s.orbit*size);const p=b.exOnly?Math.min(1,(time-b.born)/.35):pose;b.size=s.area*size*p;b.orbit=s.orbit*size*p;b.radius=Math.hypot(s.width,s.height)*b.size/2;b.x=center.x+Math.cos(b.angle)*b.orbit;b.y=center.y+Math.sin(b.angle)*b.orbit;b.rotation=Math.sin(b.angle)*.12;
    b.trailDuration=1;
    for(const ghost of b.trail)ghost.age+=dt;while(b.trail.length&&b.trail[0].age>=b.trailDuration)b.trail.shift();b.trailElapsed+=dt;if(b.trailElapsed>=.05){b.trailElapsed%=.05;b.trail.push({x:b.x,y:b.y,rotation:b.rotation,size:b.size,angle:b.angle,age:0});while(b.trail.length>Math.ceil(b.trailDuration/.05)+1)b.trail.shift();}
    for(const enemy of index.querySegment(from,b,b.radius)){if((b.exOnly&&!remainingKills)||!getEnemy(enemy.id)||time-(b.hits.get(enemy.id)??-Infinity)<s.hitCooldown-1e-8)continue;const body=getEnemyHurtbox(enemy);if(!segmentHitsBody({...body,rx:body.rx+b.radius,ry:body.ry+b.radius},from.x,from.y,b.x,b.y))continue;b.hits.set(enemy.id,time);
     const base=totalWeaponDamage(player,'true-infinite-student-handbooks',s.damage,[],{projectileCount:8,hitCooldownFrames:s.hitCooldown*60}),hit=rollAttackDamage(player,base,random,{target:enemy,weaponId:'true-infinite-student-handbooks',damageMod:remainingKills>0?4:1,skillAttack:remainingKills>0});damageEnemy(enemy.id,hit.damage,player,hit.type,{weaponId:'true-infinite-student-handbooks',noncriticalDamage:hit.noncriticalDamage,canMiss:remainingKills<=0,skillAttack:remainingKills>0});
    }
   }
  }
 }
 function drawPose(ctx,camera,b,pose,alpha){const image=images[b.kind],s=infiniteHandbookSettings[b.kind];if(!image||pose.size<=0)return;ctx.save();ctx.globalAlpha=alpha;ctx.translate(pose.x-camera.x,pose.y-camera.y);ctx.rotate(pose.rotation);ctx.scale(pose.size,pose.size);
  ctx.drawImage(image,-s.width/2,-s.height/2,s.width,s.height);ctx.restore();}
 function draw(ctx,camera){for(const b of projectiles){for(const g of b.trail){const fade=Math.max(0,1-g.age/b.trailDuration);drawPose(ctx,camera,b,{...g,size:g.size*fade},.25*fade*fade);}drawPose(ctx,camera,b,b,1);}}
 return {ready,cast,update,draw,reset,resetVisuals,dispose(){reset();stopDefeats();},get remainingKills(){return remainingKills;},setAutoattackEnabled(v){enabled=Boolean(v);},getAuraSources(){return projectiles;},get projectileCount(){return projectiles.length;},get projectiles(){return projectiles;}};
}
