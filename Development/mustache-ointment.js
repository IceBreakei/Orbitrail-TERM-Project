import {mustacheOintmentStats,unlockContent} from './item-catalog.js';
import {healPlayer,onPlayerHit} from './player-stats.js';

/** Only enemy hits that actually remove HP create recovery; shields and passive drains do not. */
export function createMustacheOintmentEffects({getPlayer}){
 let states=new WeakMap();
 const removeHit=onPlayerHit((player,hit)=>{
  const stats=mustacheOintmentStats(player);
  if(player!==getPlayer()||!stats||player.hp<=0||!(hit.healthDamage>0))return;
  let state=states.get(player);
  if(!state){state={pending:0,elapsed:0};states.set(player,state);}
  state.pending+=Math.max(1,Math.floor(hit.healthDamage*stats.recovery));
 });
 return {update(delta,player=getPlayer()){
  const stats=mustacheOintmentStats(player),state=states.get(player);
  if(!stats||player.hp<=0){states.delete(player);return;}
  if(!state)return;
  state.elapsed+=Math.max(0,Number(delta)||0);
  while(state.elapsed>=stats.interval&&state.pending>0){
   state.elapsed-=stats.interval;
   const amount=Math.min(state.pending,Math.max(1,Math.floor(player.maxHp*stats.tickFraction)));
   healPlayer(player,amount);state.pending-=amount;
  }
  if(state.pending<=0)states.delete(player);
 },reset(){states=new WeakMap();},dispose(){removeHit();states=new WeakMap();}};
}
export function unlockMustacheOintmentOnDeath(player,seconds){
 if(player.hp>0||player.invincible||!(seconds>600)||!['stage','endless'].includes(player.selectedRunMode||'endless'))return false;
 unlockContent('mustache-ointment');return true;
}
