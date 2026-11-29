import {foodDeliveryStats,foodDropChance} from './item-catalog.js';
import {spawnFoodDrop} from './exp-drops.js';
import {normalSpriteSize,spriteDisplayPadding} from './scene-metrics.js';

/** Independent enemy rolls and equipped-time delivery timers share the same food pickup. */
export function createFoodDrops({random=Math.random,spawn=spawnFoodDrop}={}){
 const timers=new WeakMap();
 function dropNear(target){return spawn(target.x,target.y+(target.spriteSize||normalSpriteSize)/2-spriteDisplayPadding,random);}
 return {
  roll(enemy,player){if(random()<foodDropChance(player))return dropNear(enemy);return null;},
  update(player,delta){
   const {interval}=foodDeliveryStats(player);
   if(!interval){timers.delete(player);return;}
   if(!(delta>0)||!Number.isFinite(delta)||!(player.hp>0))return;
   let elapsed=(timers.get(player)||0)+delta;
   while(elapsed>=interval-1e-8){elapsed=Math.max(0,elapsed-interval);dropNear(player);}
   timers.set(player,elapsed);
  }
 };
}
