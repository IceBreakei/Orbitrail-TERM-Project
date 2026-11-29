import {goldenWristbandCap,isUnlockSimulation,unlockContent} from './item-catalog.js';
import {onPlayerHealthDamage,addPlayerExp,ensurePlayerStats} from './player-stats.js';

export function createGoldenWristbandEffects({getPlayer}){
 let states=new WeakMap();
 function stateFor(player){let state=states.get(player);if(!state){state={unhurt:0,rate:1,elapsed:0,equipped:false,grantedMode:null};states.set(player,state);}return state;}
 const stop=onPlayerHealthDamage((player,damage)=>{
  if(player!==getPlayer()||!(damage>0))return;
  const state=stateFor(player);state.unhurt=0;state.rate=1;
 });
 return {update(delta,player=getPlayer()){
  const dt=Math.max(0,Number(delta)||0);if(!dt||!(player.hp>0))return;
  const state=stateFor(player);state.unhurt+=dt;
  const mode=isUnlockSimulation();
  if(state.unhurt>=300-1e-8&&state.grantedMode!==mode){unlockContent('achievement:no-touchy');unlockContent('golden-wristband');state.grantedMode=mode;}
  const cap=goldenWristbandCap(player);
  if(!cap){state.equipped=false;state.rate=1;state.elapsed=0;return;}
  if(!state.equipped){state.equipped=true;state.rate=1;state.elapsed=0;}
  state.rate=Math.min(state.rate,cap);state.elapsed+=dt;
  while(state.elapsed>=2-1e-8&&player.hp>0){
   state.elapsed=Math.max(0,state.elapsed-2);ensurePlayerStats(player);
   if(player.hp>=player.maxHp)state.rate=Math.min(cap,state.rate+1);
   addPlayerExp(player,player.maxExp*state.rate/100,{fractional:true});
  }
 },reset(){states=new WeakMap();},dispose(){stop();states=new WeakMap();}};
}
