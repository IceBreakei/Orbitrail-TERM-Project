import { totalPickupBonus, racerPassBonuses } from './game-config.js';
import {snowQueenCritBonus,ninjaEarringsStats,mooncakesStats,yuukaHeadbandStats,jtfArmbandStats,attacheCaseStats,sugarCubesStats,analyzedDataAttackBonus,redPacketsAttackBonus,subscriptionsStats,coolGlassesBonuses,certificateScrapsCritBonus,threadSpoolBonuses, sportsDrinkCritBonus, itemCritPenalty, overclockingStats } from './item-catalog.js';
import {tuningPerk} from './tuning-parts.js';
import { createBitmapText } from './bitmap-font.js';
import { ensurePlayerStats } from './player-stats.js';

/** Signed bonuses are relative to a neutral 100% base, including character defaults. */
function signedStatPercent(value){const rounded=Number(value.toFixed(2));return `${rounded>=0?'+':''}${rounded}%`;}
/** Shared stat labels, icons and formatting for Pause and Crafter screens. */
export const characterStatRows = [
  ['HP','Bond.png',p=>`${Math.ceil(p.hp)}/${p.maxHp}`],
  ['ATK','Tournament Water Gun.png',p=>signedStatPercent((p.baseATK??100)-100+(Number(p.combatStats?.atkPercent)||0)+(p.levelUpStats?.atkPercent||0)+overclockingStats(p).atk+analyzedDataAttackBonus(p)+(p.usbSuperRevives||0)*20+subscriptionsStats(p).atk+redPacketsAttackBonus(p)+Object.values(p.combatBuffs||{}).reduce((sum,buff)=>sum+(Number(buff?.atkPercent)||0),0))],
  ['SPD','Crew Whistle.png',p=>signedStatPercent(Object.values(p.combatBuffs||{}).reduce((sum,b)=>sum+(Number(b?.spdPercent)||0),0)+attacheCaseStats(p).spd+sugarCubesStats(p).spd+yuukaHeadbandStats(p).spd-jtfArmbandStats(p).spdPenalty+(p.usbSuperRevives||0)*10+(p.baseSPD??100)-100+(Number(p.combatStats?.spdPercent)||0)+(p.levelUpStats?.spdPercent||0)+(p.tuningParts?tuningPerk(p.tuningParts,'characterSpeedPercent'):0))],
  ['CRT','Event 27 - 10 Sided Dice.png',p=>`${Number(Math.max(0,Math.min(100,Object.values(p.combatBuffs||{}).reduce((sum,buff)=>sum+(Number(buff?.critPercent)||0),(Number(p.combatStats?.critPercent)||0)+(p.levelUpStats?.critPercent||0)+certificateScrapsCritBonus(p)+sportsDrinkCritBonus(p)+snowQueenCritBonus(p)+ninjaEarringsStats(p).crit-itemCritPenalty(p)))).toFixed(2))}%`],
  ['Pickup','Event 06 - Buff 14.png',p=>signedStatPercent(totalPickupBonus(p))],
  ['Haste','Skill Book Node.png',p=>`+${(Number(p.combatStats?.hastePercent)||0)+(p.levelUpHastePercent||0)+mooncakesStats(p).haste+coolGlassesBonuses(p).haste+sugarCubesStats(p).haste+ninjaEarringsStats(p).haste+Object.values(p.combatBuffs||{}).reduce((sum,b)=>sum+(Number(b?.hastePercent)||0),0)}%`]
];

/** Bind existing Pause markup, or build the identical holographic panel for another menu. */
export function createCharacterStatsPanel({root,portrait,nameCanvas,rowsContainer,scale=1}) {
  if(!portrait||!nameCanvas||!rowsContainer) {
    root.replaceChildren();
    portrait=document.createElement('img');portrait.className='pause-hologram';portrait.alt='';
    const content=document.createElement('div');content.className='pause-stat-content';
    nameCanvas=document.createElement('canvas');rowsContainer=document.createElement('div');
    content.append(nameCanvas,rowsContainer);root.append(portrait,content);
  }
  const name=createBitmapText(nameCanvas,{variant:'font2',scale:1.2*scale});
  rowsContainer.replaceChildren();
  const rows=characterStatRows.map(([label,file,value])=>{
    const row=document.createElement('div');row.className='pause-stat-row';
    const icon=document.createElement('img');icon.alt='';icon.src=`../sprites/icons/${file}`;
    const labelCanvas=document.createElement('canvas'),valueCanvas=document.createElement('canvas');
    const labelText=createBitmapText(labelCanvas,{variant:'font2',scale:1.1*scale});
    const valueText=createBitmapText(valueCanvas,{variant:'font2',scale:1.1*scale});
    labelText.setText(label);row.append(icon,labelCanvas,valueCanvas);rowsContainer.append(row);
    return {value,valueText};
  });
  return {
    /** Read the current character each time a menu opens; never reuse stale HP or bonuses. */
    update(player) {
      const character=ensurePlayerStats(player);name.setText(character.label||'Character');
      for(const row of rows)row.valueText.setText(row.value(character));
      const label=String(character.label||'').toLowerCase();
      const source=label.includes('plana')?'../sprites/Plana_Portrait.png':label.includes('arona')?'../sprites/Arona_Portrait.png':'';
      portrait.hidden=!source;if(source)portrait.src=source;
    }
  };
}
