import {getAllEnemies,rememberEnemy,removeEnemy,onSupplyBoxBreak} from './world-state.js';
import {spawnFoodDrop,spawnTestDrop} from './exp-drops.js';
import {experienceForLevel} from './player-stats.js';

export const supplyBoxSettings={minSeconds:10,maxSeconds:20,minDistance:500,maxDistance:1000,maxBoxes:4,width:64,height:64*156/170,icon:'../sprites/Supply Box.png',crop:{x:70,y:47,width:170,height:156}};
const integer=(random,min,max)=>min+Math.floor(Math.min(1-Number.EPSILON,Math.max(0,random()))*(max-min+1));
export function rollSupplyBoxLoot(player,random=Math.random){
 const roll=random();
 if(roll<.05)return {kind:'nothing',count:0};
 if(roll<.25)return {kind:'food',count:integer(random,1,3)};
 if(roll<.5)return {kind:'credits',count:integer(random,5,25),value:10};
 if(roll<.65)return player.shopUnlocks?.['special-attack']===true
  ?{kind:'rechargeBooster',count:integer(random,2,4)}:{kind:'credits',count:integer(random,5,25),value:10};
 if(roll<.9)return {kind:'exp',count:integer(random,10,20),value:Math.max(1,Math.floor(experienceForLevel(player.level||1)*.05))};
 return player.shopUnlocks?.tuning===true?{kind:'tuning',count:1}:{kind:'nothing',count:0};
}

/** Breakables share weapon targeting but never enter enemy AI, contact or defeat accounting. */
export function createSupplyBoxes({getPlayer,getStage=()=>null,isPlacementClear=()=>true,dropTuning=()=>false,spawnRechargeBooster=null,random=Math.random,
 food=spawnFoodDrop,pickup=spawnTestDrop}={}){
 const settings=supplyBoxSettings,pendingBoosters=[];
 let serial=0,lastStage=getStage(),remaining=settings.minSeconds+random()*(settings.maxSeconds-settings.minSeconds);
 const image=new Image();image.src=settings.icon;const ready=image.decode();
 const boxes=()=>getAllEnemies().filter(enemy=>enemy.supplyBox);
 function dropLoot(box){
  const result=rollSupplyBoxLoot(getPlayer(),random);
  if(result.kind==='rechargeBooster'&&!spawnRechargeBooster){pendingBoosters.push({x:box.x,y:box.y,count:result.count});return result;}
  for(let i=0;i<result.count;i++){
   if(result.kind==='food')food(box.x,box.y,random);
   else if(result.kind==='credits'||result.kind==='exp')pickup(result.kind,result.value,box.x,box.y,random);
   else if(result.kind==='tuning')dropTuning(box.x,box.y,random);
   else if(result.kind==='rechargeBooster')spawnRechargeBooster(box.x,box.y,random);
  }
  return result;
 }
 const unsubscribe=onSupplyBoxBreak(({enemy})=>dropLoot(enemy));
 function spawn(){
  if(boxes().length>=settings.maxBoxes)return null;
  const player=getPlayer();
  for(let attempt=0;attempt<96;attempt++){
   const angle=random()*Math.PI*2,distance=settings.minDistance+random()*(settings.maxDistance-settings.minDistance);
   const x=player.x+Math.cos(angle)*distance,y=player.y+Math.sin(angle)*distance;
   if(!isPlacementClear(x,y,settings.width/2)||boxes().some(box=>Math.hypot(box.x-x,box.y-y)<settings.width))continue;
   const hp=integer(random,2,4);
   return rememberEnemy(`supply-box:${++serial}`,{type:'supply-box',supplyBox:true,x,y,hp,maxHp:hp,ai:false,contactDamage:0,knockbackImmune:true,spriteSize:settings.width,
    spriteHurtbox:{offsetX:0,offsetY:0,width:settings.width,height:settings.height}});
  }
  return null;
 }
 function clear(){for(const box of boxes())removeEnemy(box.id);pendingBoosters.length=0;}
 return {ready,spawn,clear,dropLoot,get pendingBoosters(){return pendingBoosters.map(drop=>({...drop}));},
  update(delta){
   if(getStage()!==lastStage){clear();lastStage=getStage();remaining=settings.minSeconds+random()*(settings.maxSeconds-settings.minSeconds);}
   if(!(delta>0)||!Number.isFinite(delta))return;
   for(const box of boxes())box.damageFlashElapsed=(box.damageFlashElapsed??1)+delta;
   remaining=Math.max(0,remaining-delta);if(remaining>1e-8||boxes().length>=settings.maxBoxes)return;
   remaining=spawn()?settings.minSeconds+random()*(settings.maxSeconds-settings.minSeconds):1;
  },
  draw(context,camera,width,height){
   if(!image.naturalWidth)return;
   const crop=settings.crop;
   for(const box of boxes()){
    const x=box.x-camera.x,y=box.y-camera.y;
    if(x<-settings.width||y<-settings.height||x>width+settings.width||y>height+settings.height)continue;
    context.save();context.globalAlpha=box.damageFlashElapsed<.1?.6:1;
    context.drawImage(image,crop.x,crop.y,crop.width,crop.height,x-settings.width/2,y-settings.height/2,settings.width,settings.height);context.restore();
   }
  },dispose(){unsubscribe();clear();}
 };
}
