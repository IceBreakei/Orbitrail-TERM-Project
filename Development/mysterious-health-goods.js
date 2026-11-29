import {mysteriousHealthGoodsStats} from './item-catalog.js';
import {healPlayer,onPlayerHit} from './player-stats.js';
import {onEnemyDefeat} from './world-state.js';

/** Shared normal/Super kill-proc cap; low-HP hit healing is a separate independent roll. */
export function createMysteriousHealthGoodsEffects({getPlayer,random=Math.random}){
 let cooldowns=new WeakMap();
 const removeDefeat=onEnemyDefeat(({source})=>{
  const player=getPlayer(),stats=mysteriousHealthGoodsStats(player);
  if(!stats||player.hp<=0||(source&&source!==player)||(cooldowns.get(player)||0)>1e-8||random()>=stats.killChance)return;
  cooldowns.set(player,stats.cooldown);
  healPlayer(player,stats.flat+player.maxHp*stats.extraPercent/100);
 });
 const removeHit=onPlayerHit(player=>{
  const stats=mysteriousHealthGoodsStats(player);
  if(player!==getPlayer()||!stats||player.hp<=0||!(player.hp/player.maxHp<stats.threshold)||random()>=stats.lowHpChance)return;
  healPlayer(player,player.maxHp*stats.lowHpPercent/100);
 });
 return {update(delta,player=getPlayer()){
  if(!mysteriousHealthGoodsStats(player)){cooldowns.delete(player);return;}
  cooldowns.set(player,Math.max(0,(cooldowns.get(player)||0)-Math.max(0,Number(delta)||0)));
 },reset(){cooldowns=new WeakMap();},dispose(){removeDefeat();removeHit();cooldowns=new WeakMap();}};
}
