import {masteryCertificateBonuses,unlockContent} from './item-catalog.js';
import {getAllEnemies,onEnemySpawn,enemyHealthSnapshot,rescaleEnemyHealth} from './world-state.js';
import {gainCredits} from './exp-drops.js';

/** Run-local difficulty and kill accounting; no checkpoint or permanent balance state. */
export function createMasteryCertificateSystem({getPlayer}){
 let kills=0,firstTaken=null,settled=false,lastPlayer=null,lastLevel=-1;
 function apply(enemy,player=getPlayer()){
  if(enemy.supplyBox)return;
  const health=enemyHealthSnapshot(enemy);if(enemy.hasTakenDamage||!(health.hp>0)||health.hp<health.maxHp)return;
  const factor=1+masteryCertificateBonuses(player).strength/100,previous=enemy.masteryStrengthMultiplier??1;
  if(factor===previous)return;
  enemy.masteryBaseMaxHp??=health.maxHp??health.hp;
  rescaleEnemyHealth(enemy,Math.max(1,Math.round(enemy.masteryBaseMaxHp*factor)));
  const field=Number.isFinite(enemy.contactDamage)?'contactDamage':'contactDamageMultiplier';
  enemy[field]=(enemy[field]??1)*factor/previous;
  enemy.movementSpeedMultiplier=(enemy.movementSpeedMultiplier??1)*factor/previous;
  enemy.masteryStrengthMultiplier=factor;
 }
 function update(player=getPlayer()){
  const level=masteryCertificateBonuses(player).level;
  if(level&&firstTaken===null)firstTaken=kills;
  if(player===lastPlayer&&level===lastLevel)return;
  lastPlayer=player;lastLevel=level;for(const enemy of getAllEnemies())apply(enemy,player);
 }
 onEnemySpawn(enemy=>apply(enemy));
 return {update,recordDefeat(){update();kills++;if(kills===5000)unlockContent('mastery-certificate');},
  settle(player=getPlayer()){if(settled)return 0;update(player);settled=true;const rate=masteryCertificateBonuses(player).killsPerCredit;if(!rate||firstTaken===null)return 0;const credits=Math.floor(Math.floor((kills-firstTaken)/rate)*(player.stageCoinMultiplier??1));if(credits>0)gainCredits(credits);return credits;},
  get kills(){return kills;},get eligibleKills(){return firstTaken===null?0:kills-firstTaken;}};
}
