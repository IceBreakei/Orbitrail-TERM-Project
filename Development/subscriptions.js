import {configureItemCreditReader,subscriptionsStats} from './item-catalog.js';
import {getLootTotals,spendCredits} from './exp-drops.js';

/** Fractional mitigation carries forward; a depleted wallet never builds unpaid debt. */
export function createSubscriptionsEffects({getCredits=()=>getLootTotals().credits,spend=spendCredits}={}){
 const states=new WeakMap();configureItemCreditReader(getCredits);
 return {update(player,delta){
  const stats=subscriptionsStats(player);if(!stats.drain){states.delete(player);return;}
  if(!(delta>0)||!Number.isFinite(delta)||!(player.hp>0))return;
  const state=states.get(player)||{elapsed:0,fraction:0};states.set(player,state);state.elapsed+=delta;
  while(state.elapsed>=1-1e-8){state.elapsed-=1;const balance=Math.max(0,Math.floor(getCredits()));if(!balance){state.fraction=0;continue;}
   state.fraction+=stats.drain;const whole=Math.floor(state.fraction+1e-8),cost=Math.min(balance,whole);
   if(cost&&spend(cost))state.fraction-=cost;
   if(getCredits()<=0)state.fraction=0;
  }
 }};
}
