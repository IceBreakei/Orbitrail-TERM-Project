import {attacheCaseStats,creditGainBonus} from './item-catalog.js';
import {gainCredits} from './exp-drops.js';

/** Feed only collision-resolved physical movement; map changes and teleports never call this. */
export function createAttacheCaseSystem({award=gainCredits}={}){
 const states=new WeakMap();
 return {update(player){if(!attacheCaseStats(player).distance)states.delete(player);},
  recordMovement(player,from,to,{teleported=false}={}){
   const {distance}=attacheCaseStats(player);
   if(!distance){states.delete(player);return 0;}
   if(teleported||!(player.hp>0)||![from.x,from.y,to.x,to.y].every(Number.isFinite))return 0;
   const traveled=Math.hypot(to.x-from.x,to.y-from.y);if(!(traveled>0))return 0;
   const state=states.get(player)||{distance:0,credits:0};states.set(player,state);state.distance+=traveled;
   const count=Math.floor((state.distance+1e-8)/distance);if(!count)return 0;
   state.distance=Math.max(0,state.distance-count*distance);
   state.credits+=count*(1+creditGainBonus(player)/100)*(player.stageCoinMultiplier??1);
   const credits=Math.floor(state.credits+1e-8);
   if(credits>0&&award(credits)!==false){state.credits=Math.max(0,state.credits-credits);return credits;}
   return 0;
  }
 };
}
