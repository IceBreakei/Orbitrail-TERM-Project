import {analyzedDataLivesRemaining,itemPenaltyMultiplier,usbRevivesRemaining} from './item-catalog.js';
import {applyRunCreditPenalty} from './exp-drops.js';
import {reviveWithUSB} from './usb.js';

/** A single run owns the consumed life, accumulated active time and settlement latch. */
export function createAnalyzedDataSystem({penalize=applyRunCreditPenalty,reviveUSB=reviveWithUSB}={}){
 const settled=new WeakSet();
 return {
  update(player,delta){
   if(!(delta>0)||!Number.isFinite(delta)||!(player.hp>0)||!player.equipmentSlots?.some(i=>i?.id==='analyzed-data'))return;
   const state=player.analyzedDataState??={elapsed:0,atkPercent:0};
   state.elapsed+=delta;
   const minutes=Math.floor((state.elapsed+1e-8)/60);
   if(minutes>0){state.elapsed=Math.max(0,state.elapsed-minutes*60);state.atkPercent+=6*minutes;}
  },
  remaining(player){return usbRevivesRemaining(player)+analyzedDataLivesRemaining(player);},
  revive(player){
   if(player.hp>0)return false;
   // USB is always spent first and never activates Analyzed Data's drawback.
   if(usbRevivesRemaining(player)>0)return reviveUSB(player);
   if(!analyzedDataLivesRemaining(player))return false;
   player.analyzedDataLifeUsed=true;
   player.analyzedDataState={elapsed:0,atkPercent:0};
   player.hp=player.maxHp;
   player.chisePendingDamage=0;player.chiseTickElapsed=0;
   return true;
  },
  settle(player){
   if(settled.has(player))return 0;
   settled.add(player);
   return player.analyzedDataLifeUsed?penalize(.5*itemPenaltyMultiplier(player)):0;
  }
 };
}
