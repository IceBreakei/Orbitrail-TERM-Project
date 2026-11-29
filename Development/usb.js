import {usbRevivesRemaining,healingMultiplier} from './item-catalog.js';
import {getAllEnemies,isBossEnemy,damageEnemy} from './world-state.js';

/** Charges and Super gains belong to the run, never a replaceable inventory object. */
export function reviveWithUSB(player,{getEnemies=getAllEnemies,isBoss=isBossEnemy,defeat=damageEnemy}={}){
 if(player.hp>0||usbRevivesRemaining(player)<=0)return false;
 const item=player.equipmentSlots.find(i=>i?.id==='usb');
 player.usbRevivesUsed=(player.usbRevivesUsed||0)+1;
 if(item.isSuper||item.awakened)player.usbSuperRevives=(player.usbSuperRevives||0)+1;
 player.hp=Math.min(player.maxHp,Math.max(1,Math.floor(player.maxHp*.5*healingMultiplier(player))));
 // Deferred pre-death damage must not continue draining a freshly revived player.
 player.chisePendingDamage=0;player.chiseTickElapsed=0;
 for(const enemy of getEnemies())if(!isBoss(enemy)&&enemy.hp>0)
  defeat(enemy.id,enemy.hp,player,'normal',{weaponId:'usb',triggersSkills:false,isCritical:false});
 return true;
}

