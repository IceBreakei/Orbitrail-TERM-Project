import {summerSunglassesCritBonus} from './item-catalog.js';
import {characterCriticalMultiplier} from './combat-stats.js';
import {onEnemyDamage,getEnemy,damageEnemy} from './world-state.js';

/** A next-tick heap keeps independently stacked crit effects from scanning every frame. */
export function createSummerSunglassesEffects({getPlayer}){
 let queue=[],clock=0;
 function push(stack){
  let i=queue.length;queue.push(stack);
  while(i>0){const parent=(i-1)>>1;if(queue[parent].next<=stack.next)break;queue[i]=queue[parent];i=parent;}
  queue[i]=stack;
 }
 function pop(){
  const first=queue[0],last=queue.pop();
  if(queue.length){let i=0;while(i*2+1<queue.length){let child=i*2+1;if(child+1<queue.length&&queue[child+1].next<queue[child].next)child++;if(queue[child].next>=last.next)break;queue[i]=queue[child];i=child;}queue[i]=last;}
  return first;
 }
 const stop=onEnemyDamage(event=>{
  const {enemy,source,weaponId,isCritical,triggersSkills,requestedDamage,noncriticalDamage}=event;
  if(source!==getPlayer()||!isCritical||triggersSkills===false||enemy.hp<=0||!summerSunglassesCritBonus(source,weaponId))return;
  const base=Number.isFinite(noncriticalDamage)?noncriticalDamage:requestedDamage/Math.max(1,characterCriticalMultiplier(source));
  const total=Math.max(0,Math.round(base*5));if(!total)return;
  push({enemy,owner:source,weaponId,total,next:clock+1,ticks:0});
 });
 return {update(delta){
  const dt=Math.max(0,Number(delta)||0);if(!dt)return;clock+=dt;
  while(queue.length&&queue[0].next<=clock+1e-8){
   const stack=pop(),enemy=stack.enemy;
   if(getEnemy(enemy.id)!==enemy||enemy.hp<=0)continue;
   const amount=Math.round(stack.total*(stack.ticks+1)/5)-Math.round(stack.total*stack.ticks/5);stack.ticks++;
   if(amount>0)damageEnemy(enemy.id,amount,stack.owner,'normal',{weaponId:stack.weaponId,isCritical:false,triggersSkills:false,summerSunglasses:true});
   if(stack.ticks<5&&enemy.hp>0){stack.next+=1;push(stack);}
  }
 },reset(){queue=[];clock=0;},dispose(){stop();queue=[];clock=0;}};
}
