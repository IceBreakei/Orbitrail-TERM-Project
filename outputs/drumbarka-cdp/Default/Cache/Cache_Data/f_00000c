/** Equipment definitions and account-local content unlocks. Guest unlocks stay in memory. */
let itemUnlockStore=null,itemUnlockKey=null;
const unlockedItems=new Set();
let developerUnlocks=false,simulateAccount=false;
const simulatedUnlocks=new Set();
/** Developer bypass never writes unlocks; simulation is a separate fresh test profile. */
export function setUnlockSimulation(enabled){
  const next=developerUnlocks&&Boolean(enabled);
  if(next&&!simulateAccount)simulatedUnlocks.clear();
  simulateAccount=next;
}
export function hasRecordedContentUnlock(id){return (simulateAccount?simulatedUnlocks:unlockedItems).has(id);}
export function isUnlockSimulation(){return simulateAccount;}
export function isContentUnlocked(id,defaultUnlocked=false){
  return (developerUnlocks&&!simulateAccount)||defaultUnlocked||(simulateAccount?simulatedUnlocks:unlockedItems).has(id);
}
export function unlockContent(id){
  if(simulateAccount){simulatedUnlocks.add(id);return;}
  unlockedItems.add(id);
  try {itemUnlockStore?.setItem(itemUnlockKey,JSON.stringify([...unlockedItems]));} catch {}
}
/** Called only for actual boss defeats; normal enemies cannot satisfy this objective. */
export function unlockStageBossRewards(stage,bossType){
  if(stage===5)unlockContent('sensei-umbrella');
  if(stage===1&&bossType==='shiroko')unlockContent('saint-predator');
  if(stage===2&&bossType==='arisu')unlockContent('aris-laser');
  if(stage===3&&bossType==='iroha')unlockContent('maid-force');
  if(stage===4&&bossType==='neru')unlockContent('wakamo-bayonet');
}
export function configureItemUnlocks(storage,uid,{developer=false}={}) {
  developerUnlocks=Boolean(uid&&developer);simulateAccount=false;simulatedUnlocks.clear();
  itemUnlockStore=uid?storage:null;itemUnlockKey=uid?`orbitrail.items.${uid}`:null;unlockedItems.clear();
  try {for(const id of JSON.parse(itemUnlockStore?.getItem(itemUnlockKey)||'[]'))unlockedItems.add(id);} catch {}
}
export function refreshAccountUnlocks(ids){unlockedItems.clear();for(const id of ids)unlockedItems.add(id);}
export function unlockItem(id){unlockContent(id);}
export function isItemUnlocked(id){return isContentUnlocked(id);}
/** Unlocks are permanent eligibility; future Customize selections separately filter rewards. */
export function isItemRewardEnabled(player,id) {
  if(player.attackSlots?.some(w=>w?.consumedItemIds?.includes(id)))return false;
  const disabled=player.disabledItemIds;
  return !(disabled instanceof Set?disabled.has(id):Array.isArray(disabled)&&disabled.includes(id));
}
export function createMalkuthHat(awakened=false) {
  return {id:'malkuth-hat',name:"Malkuth's Hat",icon:'../sprites/items/malkuth.png',iconFit:true,iconCrop:{x:0,y:19,width:1254,height:1235},level:1,maxLevel:awakened?1:3,awakened,isSuper:awakened};
}
export function malkuthDescription(item) {
  return item.awakened?'Attack damage is multiplied by 1.5.':`Attack damage is multiplied by ${[1.2,1.3,1.4][Math.min(2,Math.max(0,(item.level||1)-1))]}, but lose 20% critical chance.`;
}
export function itemDamageBonus(player) {
  const hat=player.equipmentSlots?.find(item=>item?.id==='malkuth-hat');
  const superBonus=player.attackSlots?.some(w=>w?.id==='decagrammaton') ? .3 : 0;
  return superBonus+(hat?(hat.awakened?1.5:[1.2,1.3,1.4][Math.min(2,Math.max(0,(hat.level||1)-1))]):1);
}
export function itemCritPenalty(player) {
  const hat=player.equipmentSlots?.find(item=>item?.id==='malkuth-hat');
  // Reserved capability for a future MAX-rank penalty-negation item.
  const negate=player.equipmentSlots?.some(item=>item?.negatesItemPenalties&&Number.isFinite(item.maxLevel)&&item.level>=item.maxLevel);
  return hat&&!hat.awakened&&!negate?20*itemPenaltyMultiplier(player):0;
}
function malkuthUpgradeChoices(player) {
  if(!isItemRewardEnabled(player,'malkuth-hat'))return [];
  const slots=player.equipmentSlots||[],hat=slots.find(item=>item?.id==='malkuth-hat');
  if(hat){if(hat.awakened||hat.level>=3)return [];
    return [{id:'malkuth-level',name:`Malkuth's Hat LV ${hat.level||1} -> ${(hat.level||1)+1===3?'MAX':`LV ${(hat.level||1)+1}`}`,weapon:hat,category:'Item',description:malkuthDescription({...hat,level:(hat.level||1)+1})}];}
  if(!isItemUnlocked('malkuth-hat')||slots.filter(Boolean).length>=(player.maxItemSlots??6))return [];
  const item=createMalkuthHat();return [{id:'malkuth-new',name:"Malkuth's Hat LV 1",weapon:item,category:'NEW Item',description:malkuthDescription(item)}];
}
export function createRacerPass(superItem=false){return {id:'racer-pass',name:'Racer Pass',icon:'../sprites/items/Racer Pass.png',iconFit:true,iconCrop:{x:43,y:12,width:214,height:220},level:1,maxLevel:superItem?1:3,
  isSuper:superItem,awakened:superItem,itemType:'Stat',weight:1,defaultUnlocked:true};}
export function racerPassDescription(item){const index=Math.min(2,Math.max(0,(item.level||1)-1));
 return item.isSuper?'Increase attack size and knockback effects by 30%. Increase Pick Up Range by 100% and Max HP by 20.':
 `Increase attack size and knockback effects by ${[10,15,20][index]}%. Increase Pick Up Range by ${[30,40,50][index]}%.`;}
export function createSafetyHelmet(superItem=false){return {id:'safety-helmet',name:'Safety Helmet',icon:'../sprites/items/Safety Helmet.png',iconFit:true,iconCrop:{x:31,y:42,width:231,height:166},
 level:1,maxLevel:superItem?1:5,isSuper:superItem,awakened:superItem,itemType:'Utility',weight:4,defaultUnlocked:true};}
export function safetyHelmetStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='safety-helmet');
 if(!item)return {chance:0,super:false};const superItem=Boolean(item.isSuper||item.awakened);
 return {chance:superItem ? .4 : [.15,.2,.25,.3,.35][Math.min(4,Math.max(0,(item.level||1)-1))],super:superItem};}
export function safetyHelmetDescription(item){const stats=safetyHelmetStats({equipmentSlots:[item]});
 return `${Math.round(stats.chance*100)}% chance to negate 1 hit${stats.super?' and heal 10% Max HP':''}, and create a shockwave that knocks back nearby targets within 140px.`;}
export function createLifeJacket(superItem=false){return {id:'life-jacket',name:'Life Jacket',icon:'../sprites/items/Life Jacket.png',
 iconFit:true,iconCrop:{x:42,y:13,width:212,height:219},level:1,maxLevel:superItem?1:5,isSuper:superItem,awakened:superItem,itemType:'Utility',weight:3,defaultUnlocked:true};}
export function lifeJacketStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='life-jacket');if(!item)return null;
 const superItem=Boolean(item.isSuper||item.awakened);return {capacity:superItem?40:15+5*Math.min(4,Math.max(0,(item.level||1)-1)),reduction:superItem?15:10,super:superItem};}
export function lifeJacketDescription(item){const stats=lifeJacketStats({equipmentSlots:[item]});return `Gain a shield that absorbs up to ${stats.capacity} damage. Every 15 seconds, this shield refreshes. Also reduces damage taken by ${stats.reduction}%.${stats.super?' When shield is full, heal 10 HP every 3 seconds.':''}`;}
export function syncLifeJacketShield(player){const stats=lifeJacketStats(player);
 if(!stats){delete player.lifeJacketState;return;}
 const key=`${stats.capacity}:${stats.super}`;
 if(player.lifeJacketState?.key!==key)player.lifeJacketState={key,capacity:stats.capacity,remaining:stats.capacity,refreshElapsed:0,healElapsed:0};
}
export function totalPlayerShield(player){return Math.max(0,player.shield||0)+Math.max(0,player.lifeJacketState?.remaining||0);}
export function createChisePlushie(){return {id:'chise-plushie',name:'Chise Plushie',icon:'../sprites/items/Chise-nyan Doll.png',
 iconFit:true,iconCrop:{x:57,y:13,width:195,height:225},level:1,maxLevel:3,itemType:'Utility',weight:3,defaultUnlocked:false,
 unlockObjective:'Survive for 10 minutes as Arona in a single run'};}
export function chiseImmediateFraction(player){const item=player.equipmentSlots?.find(i=>i?.id==='chise-plushie');return item?[.3,.2,.1][Math.min(2,Math.max(0,(item.level||1)-1))]:1;}
export function chisePlushieDescription(item){const fraction=chiseImmediateFraction({equipmentSlots:[item]});return `Delay taken damage. On any hit by a target, take only ${Math.round(fraction*100)}% of the damage initially, then take the remaining damage gradually.`;}
export function createSpecialPharmaceuticals(){return {id:'special-pharmaceuticals',name:'Special Pharmaceuticals',icon:'../sprites/items/Special Pharmaceuticals.png',iconFit:true,level:1,maxLevel:3,itemType:'Utility',weight:1,defaultUnlocked:false,unlockObjective:'Survive for 10 minutes as Plana in a single run'};}
export function itemPenaltyMultiplier(player){const item=player.equipmentSlots?.find(i=>i?.id==='special-pharmaceuticals');return item?[.67,.34,0][Math.min(2,Math.max(0,(item.level||1)-1))]:1;}
export function specialPharmaceuticalsDescription(item){const reduction=[33,66,100][Math.min(2,Math.max(0,(item.level||1)-1))];return reduction===100?'Negate any negative effects of items placed on the player.':`Reduce the negative effects of any items placed on the player by ${reduction}%.`;}
export function createOverheatedOverclocking(superItem=false){return {id:'overheated-overclocking',name:'Overheated Overclocking',icon:'../sprites/items/Gate Unlock Code.png',
 iconFit:true,iconCrop:{x:42,y:24,width:234,height:204},level:1,maxLevel:superItem?1:3,isSuper:superItem,awakened:superItem,itemType:'Stat',weight:2,defaultUnlocked:false,
 unlockObjective:"It's Safe I Swear: Complete a stage using Luminous Nova"};}
export function overclockingStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='overheated-overclocking');if(!item)return {atk:0,skillDamage:0,drainPercent:0};
 const superItem=Boolean(item.isSuper||item.awakened);return {atk:superItem?100:[40,60,80][Math.min(2,Math.max(0,(item.level||1)-1))],skillDamage:superItem?200:0,drainPercent:superItem?0:5*itemPenaltyMultiplier(player)};}
export function overclockingDescription(item){const stats=overclockingStats({equipmentSlots:[item]});return stats.skillDamage?'Gain 100% ATK. Also gain 200% Skill Damage.':`Lose 5% Max HP every second (until 1 HP remains), but gain ${stats.atk}% ATK.`;}
export function itemSkillDamageMultiplier(player,{includeLemonade=true}={}){return Math.max(0,1+(overclockingStats(player).skillDamage+magusaFiguringBonus(player)+(Number(player.skillDamageBonusPercent)||0))/100)*(includeLemonade?lemonadeDamageMultiplier(player,null,true):1);}
export function itemHpDrainNegated(player){return player.equipmentSlots?.some(item=>item&&(item.negatesItemPenalties||item.negatesItemHpDrain)&&Number.isFinite(item.maxLevel)&&item.level>=item.maxLevel)||false;}
export function unlockStageClearRewards(player){
 if(!player.characterSkills?.some(Boolean)){unlockContent('magusa-figuring');unlockContent('achievement:skill-issue');}
 if(String(player.label||'').toLowerCase()==='plana'){unlockContent('achievement:very-minty');unlockContent('mint-choco-parfait');}
 if(player.selectedRunMode==='stage'&&player.hp>0&&player.usbRevivesUsed===3)unlockContent('analyzed-data');
 if(player.selectedRunMode==='stage'&&player.equipmentSlots?.some(i=>i?.id==='red-packets'))unlockContent('subscriptions');
 if(player.equipmentSlots?.some(i=>i?.id==='sports-drink')){unlockContent('achievement:soaking');unlockContent('water-dousing');}
 if(!player.attackSlots?.some(w=>w?.id==='luminous-nova'))return false;
 unlockContent('achievement:its-safe-i-swear');unlockContent('overheated-overclocking');return true;
}
export function itemUpgradeChoices(player){
 const choices=malkuthUpgradeChoices(player),slots=player.equipmentSlots||[];
 for(const [id,prefix,create,describe,max] of [['corporation-pin','corporation',createCorporationPin,corporationPinDescription,3],['ninja-earrings','ninja',createNinjaEarrings,ninjaEarringsDescription,3],['magusa-figuring','magusa',createMagusaFiguring,magusaFiguringDescription,3],['mooncakes','mooncakes',createMooncakes,mooncakesDescription,3],['golden-wristband','goldenwristband',createGoldenWristband,goldenWristbandDescription,3],['yuuka-headband','yuukaheadband',createYuukaHeadband,yuukaHeadbandDescription,3],['summer-sunglasses','summershades',createSummerSunglasses,summerSunglassesDescription,3],['crafter-glass-panels','glasspanels',createCrafterGlassPanels,crafterGlassPanelsDescription,3],['bandana-devil-hat','bandana',createBandanaDevilHat,bandanaDevilHatDescription,3],['mint-choco-parfait','mint',createMintChocoParfait,mintChocoParfaitDescription,5],['jtf-armband','jtf',createJTFArmband,jtfArmbandDescription,3],['mustache-ointment','ointment',createMustacheOintment,mustacheOintmentDescription,3],['opera-glass','opera',createOperaGlass,operaGlassDescription,5],['attache-case','attache',createAttacheCase,attacheCaseDescription,3],['sugar-cubes','sugar',createSugarCubes,sugarCubesDescription,3],['prophet-core','prophet',createProphetCore,prophetCoreDescription,5],['food-delivery','fooddelivery',createFoodDelivery,foodDeliveryDescription,5],['analyzed-data','analyzeddata',createAnalyzedData,analyzedDataDescription,1],['usb','usb',createUSB,usbDescription,3],['lemonade','lemonade',createLemonade,lemonadeDescription,3],['red-packets','redpackets',createRedPackets,redPacketsDescription,5],['subscriptions','subscriptions',createSubscriptions,subscriptionsDescription,3],['soul-food-of-all','soulfood',createSoulFoodOfAll,soulFoodOfAllDescription,1],['mysterious-health-goods','healthgoods',createMysteriousHealthGoods,mysteriousHealthGoodsDescription,3],['cool-glasses','glasses',createCoolGlasses,coolGlassesDescription,1],['mastery-certificate','mastery',createMasteryCertificate,masteryCertificateDescription,5],['certificate-scraps','scraps',createCertificateScraps,certificateScrapsDescription,3],['receipt-bundle','receipt',createReceiptBundle,receiptBundleDescription,5],['thread-spool','spool',createThreadSpool,threadSpoolDescription,3],['sports-drink','sports',createSportsDrink,sportsDrinkDescription,3],['racer-pass','racer',createRacerPass,racerPassDescription,3],['safety-helmet','helmet',createSafetyHelmet,safetyHelmetDescription,5],['life-jacket','jacket',createLifeJacket,lifeJacketDescription,5],['chise-plushie','chise',createChisePlushie,chisePlushieDescription,3],['overheated-overclocking','overclock',createOverheatedOverclocking,overclockingDescription,3],['special-pharmaceuticals','pharmaceuticals',createSpecialPharmaceuticals,specialPharmaceuticalsDescription,3]]){
  if(!isItemRewardEnabled(player,id))continue;const item=slots.find(i=>i?.id===id);
  if(['corporation-pin','ninja-earrings','magusa-figuring','mooncakes','golden-wristband','yuuka-headband','summer-sunglasses','crafter-glass-panels','bandana-devil-hat','mint-choco-parfait','jtf-armband','mustache-ointment','opera-glass','attache-case','sugar-cubes','prophet-core','analyzed-data','usb','red-packets','subscriptions','mastery-certificate','certificate-scraps','receipt-bundle','thread-spool','chise-plushie','overheated-overclocking','special-pharmaceuticals'].includes(id)&&!item&&!isContentUnlocked(id))continue;
  if(item&&!item.isSuper&&!item.awakened&&(item.level||1)<max)choices.push({id:`${prefix}-level`,name:`${item.name} LV ${item.level||1} -> ${(item.level||1)+1===max?'MAX':`LV ${(item.level||1)+1}`}`,
    weapon:item,category:'Item',description:describe({...item,level:(item.level||1)+1})});
  else if(!item&&slots.filter(Boolean).length<(player.maxItemSlots??6)){const weapon=create();choices.push({id:`${prefix}-new`,name:`${weapon.name} LV 1`,weapon,category:'NEW Item',description:describe(weapon)});}
 }
 return choices;
}
/** Reconcile flat Super HP exactly once, including upgrades, swaps and removal. */
export function syncRacerPassHealth(player){
 const bonus=player.equipmentSlots?.some(i=>i?.id==='racer-pass'&&(i.isSuper||i.awakened))?20:0;
 if(!Number.isFinite(player.maxHp))return;
 const difference=bonus-(player.racerPassHpApplied||0);player.racerPassHpApplied=bonus;
 if(player.hardcore)return;
 if(difference){player.maxHp+=difference;player.hp=Math.min(player.maxHp,Math.max(0,(player.hp??player.maxHp)+Math.max(0,difference)));}
}
export function applyItemUpgrade(player,id) {
  const choice=itemUpgradeChoices(player).find(choice=>choice.id===id);if(!choice)return false;
  if(id==='corporation-level'||id==='ninja-level'||id==='magusa-level'||id==='mooncakes-level'||id==='goldenwristband-level'||id==='yuukaheadband-level'||id==='summershades-level'||id==='glasspanels-level'||id==='bandana-level'||id==='mint-level'||id==='jtf-level'||id==='ointment-level'||id==='opera-level'||id==='attache-level'||id==='sugar-level'||id==='prophet-level'||id==='fooddelivery-level'||id==='usb-level'||id==='lemonade-level'||id==='redpackets-level'||id==='subscriptions-level'||id==='healthgoods-level'||id==='mastery-level'||id==='scraps-level'||id==='receipt-level'||id==='spool-level'||id==='sports-level'||id==='malkuth-level'||id==='racer-level'||id==='helmet-level'||id==='jacket-level'||id==='chise-level'||id==='overclock-level'||id==='pharmaceuticals-level')choice.weapon.level++;
  else {const slots=player.equipmentSlots??=[],empty=slots.findIndex(item=>!item);if(empty>=0)slots[empty]=choice.weapon;else slots.push(choice.weapon);}
  return true;
}

export function createSportsDrink(superItem=false){return {id:'sports-drink',name:'Sports Drink',icon:'../sprites/items/Sports Drink.png',iconFit:true,iconCrop:{x:57,y:14,width:179,height:223},level:1,maxLevel:superItem?1:3,isSuper:superItem,awakened:superItem,itemType:'Stat',weight:4,defaultUnlocked:true};}
export function sportsDrinkDescription(item){return item.isSuper||item.awakened?'Gain 30% crit, but your aiming direction becomes slightly unstable.':`Gain 1% crit every second up to ${[10,15,20][Math.min(2,Math.max(0,(item.level||1)-1))]}%. Enemy-hit HP damage halves the accumulated buff. Eating food grants +5% crit for 10 seconds.`;}
export function sportsDrinkCritBonus(player){const item=player.equipmentSlots?.find(i=>i?.id==='sports-drink');if(!item)return 0;if(item.isSuper||item.awakened)return 30;return Math.min([10,15,20][Math.min(2,Math.max(0,(item.level||1)-1))],player.sportsDrinkState?.crit||0)+(player.sportsDrinkState?.foodRemaining>0?5:0);}
/** Food only: healing from potions, shields and other items must not call this hook. */
export function consumeSportsDrinkFood(player){if(!player.equipmentSlots?.some(i=>i?.id==='sports-drink'))return;const state=player.sportsDrinkState??={crit:0,elapsed:0,time:0,foodRemaining:0};state.foodRemaining=10;}
export function updateSportsDrink(player,delta){const item=player.equipmentSlots?.find(i=>i?.id==='sports-drink');if(!item){delete player.sportsDrinkState;player.sportsDrinkAimOffset=0;return;}const state=player.sportsDrinkState??={crit:0,elapsed:0,time:0,foodRemaining:0};const dt=Math.max(0,Number(delta)||0);state.time+=dt;state.foodRemaining=Math.max(0,state.foodRemaining-dt);player.sportsDrinkAimOffset=0;if(item.isSuper||item.awakened){state.crit=0;state.elapsed=0;player.sportsDrinkAimOffset=(Math.sin(state.time*3.7)+.4*Math.sin(state.time*6.1))*.035*itemPenaltyMultiplier(player)||0;return;}state.elapsed+=dt;const ticks=Math.floor(state.elapsed);state.elapsed-=ticks;state.crit=Math.min([10,15,20][Math.min(2,Math.max(0,(item.level||1)-1))],state.crit+ticks);}

export function createThreadSpool(superItem=false){return {id:'thread-spool',name:'Thread Spool',icon:"../sprites/items/Rena's Spool.png",iconFit:true,iconCrop:{x:72,y:22,width:161,height:210},level:1,maxLevel:superItem?1:3,isSuper:superItem,awakened:superItem,itemType:'Stat',weight:4,defaultUnlocked:false,unlockObjective:'Unspooled: Survive for 10 minutes as Plana in a single run'};}
export function threadSpoolBonuses(player){const item=player.equipmentSlots?.find(i=>i?.id==='thread-spool');if(!item)return {pickup:0,gain:0};const superItem=item.isSuper||item.awakened;return {pickup:superItem?500:100*Math.max(1,Math.min(3,item.level||1)),gain:superItem?15:0};}
export function threadSpoolDescription(item){return item.isSuper||item.awakened?'Gain 500% Pick Up Range. EXP and Credits gained increase by 15%.':`Gain ${threadSpoolBonuses({equipmentSlots:[item]}).pickup}% Pick Up Range.`;}
export function creditGainBonus(player){return (Number(player.moneyUpBonus)||0)+threadSpoolBonuses(player).gain;}

export function createReceiptBundle(superItem=false){return {id:'receipt-bundle',name:'Receipt Bundle',icon:'../sprites/items/Receipt Bundle.png',iconFit:true,iconCrop:{x:66,y:15,width:180,height:221},level:1,maxLevel:superItem?1:5,isSuper:superItem,awakened:superItem,itemType:'Utility',weight:3,defaultUnlocked:false,unlockObjective:'Find a Crafter'};}
export function receiptBundleBonuses(player){const item=player.equipmentSlots?.find(i=>i?.id==='receipt-bundle');if(!item)return {discount:0,dropBuff:0,minSeconds:0,maxSeconds:0};const index=Math.max(0,Math.min(4,(item.level||1)-1)),superItem=item.isSuper||item.awakened;return {discount:superItem?50:[20,25,30,35,40][index],dropBuff:superItem?.5:[.18,.28,.38,.45,.5][index],minSeconds:superItem?60:[120,105,90,75,60][index],maxSeconds:superItem?60:[240,210,180,150,120][index]};}
export function receiptBundleDescription(item){const superItem=item.isSuper||item.awakened,b=receiptBundleBonuses({equipmentSlots:[item]}),index=Math.max(0,Math.min(4,(item.level||1)-1));return `Enhancing and enchanting Credit costs are reduced by ${b.discount}%. Crafters appear ${superItem||index===4?'twice as often':`${[20,40,60,80][index]}% more often`}. `+(superItem?'A free Crafter appears every 60 seconds of active play.':`A free Crafter also appears every ${b.minSeconds}-${b.maxSeconds} seconds of active play.`);}
/** Shared Credit discount for enhancements and future enchanting; never discounts notes. */
export function crafterCreditCost(player,baseCost){return Math.max(0,Math.floor(baseCost*(1-receiptBundleBonuses(player).discount/100)));}
export function receiptCrafterDropChance(player){return 1/(Math.floor(1300*(1-receiptBundleBonuses(player).dropBuff))+1);}

export function createCertificateScraps(){return {id:'certificate-scraps',name:'Certificate Scraps',icon:'../sprites/items/Notebook Scraps.png',iconFit:true,iconCrop:{x:44,y:24,width:220,height:202},level:1,maxLevel:3,itemType:'Stat',weight:2,defaultUnlocked:false,unlockObjective:'Too Good: Die while using Mastery Certificate'};}
export function certificateScrapsDescription(item){return `While the starting weapon's EX Skill is on cooldown, increase crit by ${[15,20,25][Math.max(0,Math.min(2,(item.level||1)-1))]}%.`;}
export function certificateScrapsCritBonus(player){const item=player.equipmentSlots?.find(i=>i?.id==='certificate-scraps');if(!item)return 0;const id=player.mainWeaponId??(String(player.label||'').toLowerCase()==='plana'?'plana-umbrella':null),weapon=id&&player.attackSlots?.find(w=>w?.id===id);return weapon&&weapon.exSkill!==false&&weapon.skillCooldownRemaining>0?[15,20,25][Math.max(0,Math.min(2,(item.level||1)-1))]:0;}
/** Prepared for Mastery Certificate; quitting a living run is never a death. */
export function unlockDeathItemRewards(player){if(!(player.hp<=0)||player.invincible||!player.equipmentSlots?.some(i=>i?.id==='mastery-certificate'))return false;unlockContent('achievement:too-good');unlockContent('certificate-scraps');return true;}

export function createMasteryCertificate(){return {id:'mastery-certificate',name:'Mastery Certificate',icon:'../sprites/items/Mastery Certificate.png',iconFit:true,iconCrop:{x:34,y:52,width:240,height:153},level:1,maxLevel:5,itemType:'Utility',weight:3,defaultUnlocked:false,unlockObjective:'Defeat at least 5,000 enemies in one run'};}
export function masteryCertificateBonuses(player){const item=player.equipmentSlots?.find(i=>i?.id==='mastery-certificate'),level=item?Math.max(1,Math.min(5,item.level||1)):0;return {level,spawnRate:2*level,strength:level?[10,15,20,25,30][level-1]:0,killsPerCredit:level?[5,4,3,2,1][level-1]:0};}
export function masteryCertificateDescription(item){const level=Math.max(1,Math.min(5,item.level||1));if(level===5)return "Don't do it.";const strength=[5,15,25,33][level-1],increase=['',' more',' further',' even further beyond'][level-1];return `Increase regular student spawns${increase}, and students become ${strength}% stronger. `+(level===4?'Are you sure about this?':`Gain 1 Credit for every ${[5,4,3][level-1]} targets defeated since taking this item.`);}

export function createCoolGlasses(){return {id:'cool-glasses',name:'Cool Glasses',icon:'../sprites/items/Event 06 - Buff 16.png',iconFit:true,iconCrop:{x:18,y:65,width:145,height:51},level:1,maxLevel:1,itemType:'Stat',weight:1,defaultUnlocked:true};}
export function coolGlassesDescription(){return 'Multiply all damage dealt by 1.3 times and increase Haste by 10%. Take 30% more damage.';}
export function coolGlassesBonuses(player){return player.equipmentSlots?.some(i=>i?.id==='cool-glasses')?{damage:1.3,haste:10,damageTaken:1+.3*itemPenaltyMultiplier(player)}:{damage:1,haste:0,damageTaken:1};}

export function createMysteriousHealthGoods(superItem=false){return {id:'mysterious-health-goods',name:'Mysterious Health Goods',icon:'../sprites/items/Mysterious Health Goods.png',iconFit:true,iconCrop:{x:60,y:31,width:189,height:185},level:1,maxLevel:superItem?1:3,isSuper:superItem,awakened:superItem,itemType:'Healing',weight:3,defaultUnlocked:true};}
export function mysteriousHealthGoodsStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='mysterious-health-goods');if(!item)return null;const superItem=item.isSuper||item.awakened,index=Math.max(0,Math.min(2,(item.level||1)-1));return {flat:superItem?8:[2,4,6][index],extraPercent:superItem?5:0,killChance:.3,lowHpChance:.04,lowHpPercent:superItem?30:[20,25,30][index],threshold:.15,cooldown:12/60};}
export function mysteriousHealthGoodsDescription(item){const s=mysteriousHealthGoodsStats({equipmentSlots:[item]});return `Defeating a target has a 30% chance to life-steal ${s.flat} HP`+(s.extraPercent?', then a further 5% of Max HP.':'.')+` If taking a hit while below 15% HP, there is a 4% chance to heal ${s.lowHpPercent}% of Max HP.`;}

export function createSoulFoodOfAll(){return {id:'soul-food-of-all',name:'Soul Food of All',icon:'../sprites/items/Event 52 - Tonkotsu Ramen.png',iconFit:true,iconCrop:{x:24,y:0,width:885,height:687},level:1,maxLevel:1,itemType:'Healing',weight:1,defaultUnlocked:true};}
export function soulFoodOfAllDescription(){return 'All healing is doubled. Shop Regeneration is unaffected.';}
export function healingMultiplier(player){return player.equipmentSlots?.some(i=>i?.id==='soul-food-of-all')?2:1;}

let itemCreditReader=()=>0;
export function configureItemCreditReader(reader){itemCreditReader=reader;}
export function createSubscriptions(){return {id:'subscriptions',name:'Subscriptions',icon:'../sprites/items/Financial Statement.png',iconFit:true,iconCrop:{x:38,y:16,width:226,height:222},level:1,maxLevel:3,itemType:'Stat',weight:3,defaultUnlocked:false,unlockObjective:'Clear Stage Mode with Red Packets equipped'};}
export function subscriptionsStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='subscriptions');if(!item)return {atk:0,reduction:0,drain:0};const index=Math.max(0,Math.min(2,(item.level||1)-1)),active=itemCreditReader()>0;return {atk:active?[30,40,50][index]:0,reduction:active?[10,18,25][index]:0,drain:3*itemPenaltyMultiplier(player)};}
export function subscriptionsDescription(item){const index=Math.max(0,Math.min(2,(item.level||1)-1));return `Lose 3 Credits every second. While Credits are above 0, increase ATK by ${[30,40,50][index]}% and take ${[10,18,25][index]}% less damage.`;}

export function createRedPackets(superItem=false){return {id:'red-packets',name:'Red Packets',icon:'../sprites/items/Gift Certificate.png',iconFit:true,iconCrop:{x:31,y:31,width:239,height:191},level:1,maxLevel:superItem?1:5,isSuper:superItem,awakened:superItem,itemType:'Stat',weight:2,defaultUnlocked:false,unlockObjective:'Finish a run with at least 5,000 Credits in hand'};}
export function redPacketsBonuses(player){const item=player.equipmentSlots?.find(i=>i?.id==='red-packets');return {pickupPercent:item?(item.isSuper||item.awakened?150:20*Math.max(1,Math.min(5,item.level||1))):0,autoCollect:Boolean(item),superItem:Boolean(item&&(item.isSuper||item.awakened))};}
export function redPacketsDescription(item){return `Targets drop ${item.isSuper||item.awakened?150:20*Math.max(1,Math.min(5,item.level||1))}% more Credits. All Credit pickups are collected automatically.`+(item.isSuper||item.awakened?' Every 10 Credit pickups grant 1% ATK for the rest of the run.':'');}
export function creditPickupGainBonus(player){return creditGainBonus(player)+redPacketsBonuses(player).pickupPercent;}

export function redPacketsAttackBonus(player){return Math.max(0,Number(player.redPacketsState?.atkStacks)||0);}
export function recordRedPacketsPickup(player){if(!redPacketsBonuses(player).superItem)return;const state=player.redPacketsState??={pickups:0,atkStacks:0};state.pickups++;if(state.pickups%10===0)state.atkStacks++;}
export function unlockRunCreditRewards(balance,{completed=false}={}){if(!completed||!Number.isFinite(balance)||balance<5000)return false;unlockContent('red-packets');return true;}

export function createLemonade(){return {id:'lemonade',name:'Lemonade',icon:'../sprites/items/Event 27 - Lemon Drink.png',iconFit:true,iconCrop:{x:70,y:30,width:252,height:272},level:1,maxLevel:3,itemType:'Stat',weight:4,defaultUnlocked:true};}
export function lemonadeStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='lemonade');if(!item)return {hp:0,points:0};const index=Math.max(0,Math.min(2,(item.level||1)-1));return {hp:[15,20,25][index],points:[6,5,4][index]};}
export function lemonadeDescription(item){const s=lemonadeStats({equipmentSlots:[item]});return `Gain ${s.hp} Max HP. For every ${s.points} points of total Max HP, increase starting weapon and all EX Skill damage by 1%.`;}
export function syncLemonadeHealth(player){if(!Number.isFinite(player.maxHp))return;const bonus=lemonadeStats(player).hp,difference=bonus-(player.lemonadeHpApplied||0);player.lemonadeHpApplied=bonus;if(player.hardcore)return;if(difference){player.maxHp+=difference;player.hp=Math.min(player.maxHp,Math.max(0,(player.hp??player.maxHp)+(player.hp>0?Math.max(0,difference):0)));}}
export function lemonadeDamageMultiplier(player,weaponId,exAttack=false){const s=lemonadeStats(player),main=player.mainWeaponId??(player.label==='Plana'?'plana-umbrella':null);if(!s.points||(!exAttack&&(!main||weaponId!==main)))return 1;return 1+Math.floor(Math.max(0,player.maxHp||0)/s.points)/100;}


export function createUSB(superItem=false){return {id:'usb',name:'USB',icon:'../sprites/items/Analysis USB.png',iconFit:true,iconCrop:{x:57,y:23,width:194,height:197},level:1,maxLevel:superItem?1:3,isSuper:superItem,awakened:superItem,itemType:'Utility',weight:2,defaultUnlocked:false,unlockObjective:'Survive 10 minutes as Plana in a single run'};}
export function usbRevivesRemaining(player){const item=player.equipmentSlots?.find(i=>i?.id==='usb');return item?Math.max(0,(item.isSuper||item.awakened?5:Math.max(1,Math.min(3,item.level||1)))-(player.usbRevivesUsed||0)):0;}
export function usbDescription(item){const superItem=item.isSuper||item.awakened,total=superItem?5:Math.max(1,Math.min(3,item.level||1));return `Gain ${total} total revive${total===1?'':'s'}. On revive, heal 50% Max HP and defeat all non-Boss targets.${superItem?' Each Super revive permanently grants +20% ATK and +10% SPD for this run.':''}`;}


export function createAnalyzedData(){return {id:'analyzed-data',name:'Analyzed Data',icon:'../sprites/items/Type D-X.png',iconFit:true,iconCrop:{x:0,y:0,width:304,height:240},level:1,maxLevel:1,itemType:'Stat',weight:2,defaultUnlocked:false,unlockObjective:'Clear a Stage Mode run after using exactly 3 USB revives'};}
export function analyzedDataAttackBonus(player){return player.equipmentSlots?.some(i=>i?.id==='analyzed-data')?Math.max(0,player.analyzedDataState?.atkPercent||0):0;}
export function analyzedDataLivesRemaining(player){return player.equipmentSlots?.some(i=>i?.id==='analyzed-data')&&!player.analyzedDataLifeUsed?1:0;}
export function analyzedDataDescription(){return 'Gain 1 life. Gain 6% ATK every minute. Using this life restores full HP, resets the gained ATK and loses 50% of run-earned Credits at the end of the run.';}


export function createFoodDelivery(){return {id:'food-delivery',name:'Food Delivery',icon:'../sprites/items/Anpan.png',iconFit:true,iconCrop:{x:49,y:14,width:224,height:221},level:1,maxLevel:5,itemType:'Healing',weight:4,defaultUnlocked:true};}
export function foodDeliveryStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='food-delivery');if(!item)return {interval:0,dropBonus:0};const index=Math.max(0,Math.min(4,(item.level||1)-1));return {interval:[10,9,8,7,6][index],dropBonus:[10,12,15,18,20][index]};}
export function foodDeliveryDescription(item){const s=foodDeliveryStats({equipmentSlots:[item]});return `Every ${s.interval} seconds, food drops nearby. Increase food drop chance from defeated targets by ${s.dropBonus}%.`;}
export function foodDropChance(player){return Math.min(1,1/(200*Math.max(.005,1-(foodDeliveryStats(player).dropBonus+(Number(player.foodUpBonus)||0))/100)));}


export function createProphetCore(superItem=false){return {id:'prophet-core',name:'Prophet Core',icon:'../sprites/items/Prophet Core.png',iconFit:true,iconCrop:{x:60,y:20,width:189,height:210},level:1,maxLevel:superItem?1:5,isSuper:superItem,awakened:superItem,itemType:'Stat',weight:2,defaultUnlocked:false,unlockObjective:'Power of Skills: Unlock and use a character personal EX Skill'};}
export function prophetCoreStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='prophet-core');const superItem=Boolean(item&&(item.isSuper||item.awakened));return {reduction:player.attackSlots?.some(w=>w?.id==='shell-core')?30:item?(superItem?45:[20,25,30,35,40][Math.max(0,Math.min(4,(item.level||1)-1))]):0,extraUse:superItem};}
export function prophetCoreDescription(item){const s=prophetCoreStats({equipmentSlots:[item]});return `Reduce all EX Skill cooldowns by ${s.reduction}%.`+(s.extraUse?' Each recharge grants one extra use while its cooldown runs; the extra use does not restart the cooldown.':'');}
export function recordPersonalEXUse(player,weapon){const main=player.mainWeaponId??(player.label==='Plana'?'plana-umbrella':null);if(!player.shopUnlocks?.['special-attack']||!main||weapon?.id!==main)return false;unlockContent('achievement:power-of-skills');unlockContent('prophet-core');return true;}


export function createSugarCubes(superItem=false){return {id:'sugar-cubes',name:'Suger Cubes',icon:'../sprites/items/Sugar Cubes.png',iconFit:true,iconCrop:{x:49,y:9,width:207,height:229},level:1,maxLevel:superItem?1:3,isSuper:superItem,awakened:superItem,itemType:'Stat',weight:3,defaultUnlocked:false,unlockObjective:'Survive 10 minutes as Plana in a single run'};}
export function sugarCubesStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='sugar-cubes');if(!item)return {haste:0,spd:0,penalty:0};const index=Math.max(0,Math.min(2,(item.level||1)-1)),superItem=item.isSuper||item.awakened;return {haste:superItem?30:[10,15,20][index],spd:superItem?60:[40,50,60][index],penalty:superItem?0:.2*itemPenaltyMultiplier(player)};}
export function sugarCubesDescription(item){const s=sugarCubesStats({equipmentSlots:[item]});return `Increase Haste by ${s.haste}% and SPD by ${s.spd}%.`+(s.penalty?' Reduce pickup-time Max HP by 20%; later flat Max HP gains are unaffected.':'');}
export function sugarCubesHealthFactor(player){return 1-sugarCubesStats(player).penalty;}
/** Capture permanent pickup-time HP once; later flat HP gains cannot enlarge the penalty. */
export function syncSugarCubesHealth(player){
 if(!Number.isFinite(player.maxHp))return;
 const item=player.equipmentSlots?.find(i=>i?.id==='sugar-cubes'),applied=player.shopApplied,old=player.sugarCubesHpApplied||0;
 if(item&&!item.isSuper&&!item.awakened&&!player.sugarCubesState){
  const normal=player.hardcore&&applied?.hardcore?applied.normalMaxHp+(player.goodCookingHpApplied||0)-(applied.normalGoodCookingHp||0)+(player.racerPassHpApplied||0)-(applied.normalRacerHp||0)+(player.lemonadeHpApplied||0)-(applied.normalLemonadeHp||0)+(player.mustacheOintmentHpApplied||0)-(applied.normalOintmentHp||0)+(player.levelUpHpApplied||0)-(applied.normalLevelUpHp||0)+(applied.normalSugarHp||0)-old:player.maxHp;
  player.sugarCubesState={rawPickupHp:Math.max(1,normal+old-(applied?.hp||0)-(player.temporaryMaxHpBonus||0))};
 }
 const penalty=item?Math.round((player.sugarCubesState?.rawPickupHp||0)*sugarCubesStats(player).penalty):0;
 player.sugarCubesHpApplied=penalty;
 if(!player.hardcore){
  player.maxHp=Math.max(1,player.maxHp+old-penalty);
  if(applied){
   const base=player.maxHp-(player.temporaryMaxHpBonus||0)-(applied.hp||0)-(player.goodCookingHpApplied||0)-(player.racerPassHpApplied||0)-(player.lemonadeHpApplied||0)-(player.mustacheOintmentHpApplied||0)-(player.levelUpHpApplied||0)+penalty;
   const rank=Math.max(0,Math.min(10,Math.trunc(Number(player.abilityUpgradeRanks?.['max-hp-up'])||0)));
   const bonus=Math.round(base*.04*rank*sugarCubesHealthFactor(player));
   player.maxHp+=bonus-(applied.hp||0);applied.hp=bonus;
  }
  player.hp=Math.min(player.hp??player.maxHp,player.maxHp);
 }
 if(!item)delete player.sugarCubesState;
}


export function createAttacheCase(superItem=false){return {id:'attache-case',name:'Attache Case',icon:'../sprites/items/Attache Case.png',iconFit:true,iconCrop:{x:44,y:30,width:214,height:196},level:1,maxLevel:superItem?1:3,isSuper:superItem,awakened:superItem,itemType:'Utility',weight:2,defaultUnlocked:false,unlockObjective:'Defeat a Sensei'};}
export function attacheCaseStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='attache-case');if(!item)return {distance:0,spd:0,pickupPenalty:0};const index=Math.max(0,Math.min(2,(item.level||1)-1)),superItem=item.isSuper||item.awakened;return {distance:superItem?25:[100,75,50][index],spd:superItem?50:[20,30,40][index],pickupPenalty:superItem?0:30*itemPenaltyMultiplier(player)};}
export function attacheCaseDescription(item){const s=attacheCaseStats({equipmentSlots:[item]});return `Gain 1 Credit per ${s.distance}px traveled and increase SPD by ${s.spd}%.`+(s.pickupPenalty?' Reduce Pick Up Range by 30%.':'');}
export function unlockAttacheCaseReward(enemy){if(enemy?.type!=='sensei')return false;unlockContent('attache-case');return true;}


export function createOperaGlass(superItem=false){return {id:'opera-glass',name:'Opera Glass',icon:'../sprites/items/Opera Glass.png',iconFit:true,iconCrop:{x:44,y:32,width:212,height:187},level:1,maxLevel:superItem?1:5,isSuper:superItem,awakened:superItem,itemType:'Stat',weight:3,defaultUnlocked:false,unlockObjective:'Decked Out: Reach LV 50 in a single run'};}
export function operaGlassStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='opera-glass');if(!item)return {expPercent:0,rainbowMultiplier:1};const superItem=item.isSuper||item.awakened;return {expPercent:superItem?40:[10,15,20,25,30][Math.max(0,Math.min(4,(item.level||1)-1))],rainbowMultiplier:superItem?2:1};}
export function operaGlassDescription(item){const s=operaGlassStats({equipmentSlots:[item]});return `Increase EXP gain by ${s.expPercent}%. Gain 0.3% additive weapon damage per level gained after acquiring Opera Glass.`;}
export function recordOperaGlassLevel(player){
 if(player.level>=50&&!hasRecordedContentUnlock('opera-glass')){unlockContent('achievement:decked-out');unlockContent('opera-glass');}
 if(player.equipmentSlots?.some(i=>i?.id==='opera-glass'))player.operaGlassLevels=Math.max(0,player.operaGlassLevels||0)+1;
}
export function operaGlassWeaponMultiplier(player,weaponId){return player.equipmentSlots?.some(i=>i?.id==='opera-glass')&&weaponId&&weaponId!=='swipe'&&!player.characterSkills?.some(skill=>skill?.id===weaponId)?1+Math.max(0,player.operaGlassLevels||0)*.003:1;}

export function createMustacheOintment(){return {id:'mustache-ointment',name:'Mustache Ointment',icon:'../sprites/items/Mustache Shampoo.png',iconFit:true,iconCrop:{x:76,y:23,width:147,height:210},level:1,maxLevel:3,itemType:'Healing',weight:4,defaultUnlocked:false,unlockObjective:'Die after 10 minutes in Stage Mode or Endless Mode'};}
export function mustacheOintmentStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='mustache-ointment');if(!item)return null;const i=Math.max(0,Math.min(2,(item.level||1)-1));return {hp:[10,20,30][i],recovery:[.8,.9,1][i],interval:3,tickFraction:.1};}
export function mustacheOintmentDescription(item){const s=mustacheOintmentStats({equipmentSlots:[item]});return `Increase Max HP by ${s.hp}. After being hit, heal 10% Max HP every 3 seconds until ${Math.round(s.recovery*100)}% of HP damage taken is recovered (minimum 1 HP).`;}
export function syncMustacheOintmentHealth(player){if(!Number.isFinite(player.maxHp))return;const bonus=mustacheOintmentStats(player)?.hp||0,difference=bonus-(player.mustacheOintmentHpApplied||0);player.mustacheOintmentHpApplied=bonus;if(player.hardcore)return;if(difference){player.maxHp+=difference;player.hp=Math.min(player.maxHp,Math.max(0,(player.hp??player.maxHp)+(player.hp>0?Math.max(0,difference):0)));}}

export function createJTFArmband(superItem=false){return {id:'jtf-armband',name:'JTF Armband',icon:'../sprites/items/JTF Armband.png',iconFit:true,iconCrop:{x:60,y:24,width:178,height:203},level:1,maxLevel:superItem?1:3,isSuper:superItem,awakened:superItem,itemType:'Utility',weight:2,defaultUnlocked:false,unlockObjective:'Student Council Order!: Take 500 damage in a single run'};}
export function jtfArmbandStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='jtf-armband');if(!item)return {reduction:0,spdPenalty:0,chance:0,damage:0,radius:0};const i=Math.max(0,Math.min(2,(item.level||1)-1)),superItem=item.isSuper||item.awakened;return {reduction:superItem?30:25,spdPenalty:superItem?0:10*itemPenaltyMultiplier(player),chance:superItem?.75:[.5,.6,.7][i],damage:superItem?3:[2,2.5,3][i],radius:superItem?60:0};}
export function jtfArmbandDescription(item){const s=jtfArmbandStats({equipmentSlots:[item]});return `Reduce damage taken by ${s.reduction}%.`+(s.spdPenalty?' Reduce SPD by 10%.':'')+` When attacked, there is a ${Math.round(s.chance*100)}% chance the attacker`+(s.radius?' and all targets within 60px':'')+` take ${s.damage*100}% of player ATK as counter damage.`;}

export function createMintChocoParfait(superItem=false){return {id:'mint-choco-parfait',name:'Mint Choco Parfait',icon:'../sprites/items/Mint Choco Parfait.png',iconFit:true,iconCrop:{x:83,y:24,width:163,height:201},level:1,maxLevel:superItem?1:5,isSuper:superItem,awakened:superItem,itemType:'Stat',weight:2,defaultUnlocked:false,unlockObjective:'Very Minty: Clear a stage with Plana'};}
export function mintChocoParfaitStats(player){const inherited=player.attackSlots?.find(w=>w?.id==='true-infinite-student-handbooks'),item=player.equipmentSlots?.find(i=>i?.id==='mint-choco-parfait');if(!item)return {critDamage:inherited?50:0,cooldownMultiplier:1,super:Boolean(inherited?.inheritedSuperMint)};const superItem=Boolean(item.isSuper||item.awakened),i=Math.max(0,Math.min(4,(item.level||1)-1));return {critDamage:inherited?50:(superItem?50:[10,20,30,40,50][i]),cooldownMultiplier:superItem?1:1+.25*itemPenaltyMultiplier(player),super:superItem||Boolean(inherited?.inheritedSuperMint)};}
export function mintChocoParfaitDescription(item){const s=mintChocoParfaitStats({equipmentSlots:[item]});return `Increase critical hit damage by ${s.critDamage}%.`+(s.super?' Every 10th hit is guaranteed to be a Critical Hit.':' Increase all EX Skill cooldowns by 25%.');}

export function createBandanaDevilHat(){return {id:'bandana-devil-hat',name:'Bandana',icon:'../sprites/items/Event 46 - Bandana.png',iconFit:true,iconCrop:{x:23,y:24,width:275,height:272},level:1,maxLevel:3,itemType:'Stat',weight:2,defaultUnlocked:false,unlockObjective:'Deal at least 1,000 damage to one enemy in a single hit'};}
export function bandanaDevilHatDuration(player){const item=player.equipmentSlots?.find(i=>i?.id==='bandana-devil-hat');return item?[25,35,45][Math.max(0,Math.min(2,(item.level||1)-1))]:0;}
export function bandanaDevilHatDescription(item){return `After using any EX Skill, gain a ${bandanaDevilHatDuration({equipmentSlots:[item]})} second buff that multiplies all Ranged and Multishot weapon damage by 1.3x.`;}
export function activateBandanaDevilHat(player){const duration=bandanaDevilHatDuration(player);if(duration)player.bandanaBuffRemaining=duration;}
export function updateBandanaDevilHat(player,delta){player.bandanaBuffRemaining=bandanaDevilHatDuration(player)?Math.max(0,(player.bandanaBuffRemaining||0)-Math.max(0,Number(delta)||0)):0;}
export function bandanaDevilHatMultiplier(player,weaponId){
 if(!(player.bandanaBuffRemaining>0)||!bandanaDevilHatDuration(player)||!weaponId)return 1;
 const weapon=player.attackSlots?.find(w=>w?.id===weaponId),type=String(weapon?.attackType||weapon?.shotType||'').toLowerCase().replace(/[^a-z]/g,'');
 return type==='ranged'||type==='multishot'?1.3:1;
}

export function createCrafterGlassPanels(){return {id:'crafter-glass-panels',name:"Crafter's Glass Panels",icon:'../sprites/items/Glass Fragment.png',iconFit:true,iconCrop:{x:38,y:21,width:232,height:215},level:1,maxLevel:3,itemType:'Utility',weight:1,defaultUnlocked:false,unlockObjective:"Please Don't Fail: Successfully enhance a weapon once"};}
export function crafterGlassPanelsStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='crafter-glass-panels');return {uses:item?2:1,enhancementDamage:item?[2,2.5,3][Math.max(0,Math.min(2,(item.level||1)-1))]:2};}
export function crafterGlassPanelsDescription(item){const s=crafterGlassPanelsStats({equipmentSlots:[item]});return 'Regular Crafters spawned after taking this item can be used twice.'+(s.enhancementDamage>2?` All weapon enhancements add ${s.enhancementDamage} damage per rank instead of 2, including existing enhancements.`:'');}

export function createSummerSunglasses(){return {id:'summer-sunglasses',name:'Summer Sunglasses',icon:'../sprites/items/Summer Sunglasses.png',iconFit:true,iconCrop:{x:55,y:76,width:200,height:100},level:1,maxLevel:3,itemType:'Stat',weight:2,defaultUnlocked:false,unlockObjective:'Shades Galore: Reach 10 minutes as Plana in one run'};}
export function isRangedOrMultishotWeapon(player,weaponId){const weapon=player.attackSlots?.find(w=>w?.id===weaponId),type=String(weapon?.attackType||weapon?.shotType||'').toLowerCase().replace(/[^a-z]/g,'');return type==='ranged'||type==='multishot';}
export function summerSunglassesCritBonus(player,weaponId){const item=player.equipmentSlots?.find(i=>i?.id==='summer-sunglasses');return item&&isRangedOrMultishotWeapon(player,weaponId)?[10,20,30][Math.max(0,Math.min(2,(item.level||1)-1))]:0;}
export function summerSunglassesDescription(item){const bonus=[10,20,30][Math.max(0,Math.min(2,(item.level||1)-1))];return `Ranged and Multishot weapons gain +${bonus}% crit chance. Each critical hit separately deals 500% of noncritical weapon damage over 5 seconds.`;}

export function createYuukaHeadband(){return {id:'yuuka-headband',name:"Yuuka's Headband",icon:'../sprites/items/Event 41 - Hairband.png',iconFit:true,iconCrop:{x:54,y:38,width:204,height:174},level:1,maxLevel:3,itemType:'Stat',weight:3,defaultUnlocked:false,unlockObjective:'Pajama Party: Reach 10 minutes as Plana in one run'};}
export function yuukaHeadbandStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='yuuka-headband');if(!item)return {spd:0,meleeDamage:0};const i=Math.max(0,Math.min(2,(item.level||1)-1));return {spd:[20,30,40][i],meleeDamage:[5,10,15][i]};}
export function yuukaHeadbandDescription(item){const s=yuukaHeadbandStats({equipmentSlots:[item]});return `Increase SPD by ${s.spd}%. In addition, increase Melee weapon damage by ${s.meleeDamage}%.`;}
export function yuukaHeadbandDamageMultiplier(player,weaponId){const weapon=player.attackSlots?.find(w=>w?.id===weaponId);if(!weapon)return 1;const type=String(weapon.attackType||weapon.shotType||(weaponId==='plana-umbrella'?'Melee':'')).toLowerCase();return type==='melee'?1+yuukaHeadbandStats(player).meleeDamage/100:1;}

export function createGoldenWristband(){return {id:'golden-wristband',name:'Golden Wristband',icon:'../sprites/items/Water Park Wristband.png',iconFit:true,iconCrop:{x:43,y:38,width:212,height:165},level:1,maxLevel:3,itemType:'Stat',weight:2,defaultUnlocked:false,unlockObjective:'No Touchy: Take no HP damage for 5 continuous minutes in one run'};}
export function goldenWristbandCap(player){const item=player.equipmentSlots?.find(i=>i?.id==='golden-wristband');return item?[2,3,4][Math.max(0,Math.min(2,(item.level||1)-1))]:0;}
export function goldenWristbandDescription(item){return `Gain 1% of the current EXP bar every 2 seconds. At full HP, the rate increases by 1% before each tick, up to ${goldenWristbandCap({equipmentSlots:[item]})}%. Taking HP damage resets the rate to 1%.`;}

export function createMooncakes(){return {id:'mooncakes',name:'Mooncakes',icon:'../sprites/items/Event 39 - Mooncake.png',iconFit:true,iconCrop:{x:15,y:4,width:293,height:144},level:1,maxLevel:3,itemType:'Stat',weight:2,defaultUnlocked:false,unlockObjective:'Yum~: Choose Haste Stat Up 10 times when leveling up in one run'};}
export function mooncakesStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='mooncakes');if(!item)return {haste:0,damageMultiplier:1,repeatChance:0};return {haste:[40,50,60][Math.max(0,Math.min(2,(item.level||1)-1))],damageMultiplier:1-.25*itemPenaltyMultiplier(player),repeatChance:.1};}
export function mooncakesDescription(item){return `Increase Haste by ${mooncakesStats({equipmentSlots:[item]}).haste}%. All attacks deal 0.75x damage, but weapon hits have a 10% chance to hit again for 33% of the initial damage.`;}
export function recordMooncakesHastePick(player){player.mooncakesHastePicks=(player.mooncakesHastePicks||0)+1;if(player.mooncakesHastePicks>=10){unlockContent('achievement:yum');unlockContent('mooncakes');}}

export const levelStatUpgradeCatalog=[
 {id:'stat-hp',name:'Max HP',amount:10,weight:2,icon:'Bond.png'},
 {id:'stat-atk',name:'ATK Up',key:'atkPercent',amount:8,weight:3,icon:'Tournament Water Gun.png'},
 {id:'stat-spd',name:'SPD Up',key:'spdPercent',amount:12,weight:4,icon:'Crew Whistle.png'},
 {id:'stat-crit',name:'CRIT Up',key:'critPercent',amount:3,weight:3,icon:'Event 27 - 10 Sided Dice.png'},
 {id:'stat-pickup',name:'Pick Up Range',key:'pickupPercent',amount:20,weight:4,icon:'Event 06 - Buff 14.png'},
 {id:'stat-haste',name:'Haste Up',amount:5,weight:2,icon:'Skill Book Node.png'}
];
export function levelStatChoices(){return levelStatUpgradeCatalog.map(stat=>({id:stat.id,name:stat.name,category:'Stat',weight:stat.weight,
 weapon:{id:stat.id,name:stat.name,weight:stat.weight,isStatUpgrade:true,iconFit:true,icon:'../sprites/icons/'+stat.icon},
 description:`Increase ${stat.id==='stat-hp'?'Max HP by 10% of character base HP':stat.name.replace(/ Up$/,'')+' by '+stat.amount+'%'} until the end of this run.`}));}
export function applyLevelStatUpgrade(player,id){
 const stat=levelStatUpgradeCatalog.find(s=>s.id===id);if(!stat)return false;
 if(id==='stat-hp'){
  player.baseMaxHp??=Math.max(1,(player.shopApplied?.normalMaxHp??player.maxHp??100)-(player.temporaryMaxHpBonus||0)-(player.shopApplied?.hp||0)-(player.goodCookingHpApplied||0)-(player.racerPassHpApplied||0)-(player.lemonadeHpApplied||0)-(player.mustacheOintmentHpApplied||0)-(player.levelUpHpApplied||0)+(player.sugarCubesHpApplied||0));
  player.levelUpHpPicks=(player.levelUpHpPicks||0)+1;
  if(sugarCubesStats(player).penalty>0)player.levelUpHpAfterSugarPicks=(player.levelUpHpAfterSugarPicks||0)+1;
  syncLevelStatHealth(player);
 }else if(id==='stat-haste'){player.levelUpHastePercent=(player.levelUpHastePercent||0)+5;recordMooncakesHastePick(player);}
 else{player.levelUpStats??={};player.levelUpStats[stat.key]=(player.levelUpStats[stat.key]||0)+stat.amount;}
 return true;
}
export function resetLevelStatUpgrades(player){
 if(player.sugarCubesState&&player.levelUpHpPicks){const beforeSugar=Math.round((player.baseMaxHp||100)*.1*(player.levelUpHpPicks-(player.levelUpHpAfterSugarPicks||0)));player.sugarCubesState.rawPickupHp=Math.max(1,player.sugarCubesState.rawPickupHp-beforeSugar);}
 if(!player.hardcore&&Number.isFinite(player.maxHp)){player.maxHp=Math.max(1,player.maxHp-(player.levelUpHpApplied||0));player.hp=Math.min(player.hp??player.maxHp,player.maxHp);}
 else if(player.shopApplied?.hardcore){player.shopApplied.normalMaxHp-=player.shopApplied.normalLevelUpHp||0;player.shopApplied.normalLevelUpHp=0;}
 player.levelUpStats={};player.levelUpHpPicks=0;player.levelUpHpAfterSugarPicks=0;player.levelUpHpApplied=0;player.levelUpHastePercent=0;
 if(player.sugarCubesState)syncSugarCubesHealth(player);
}

export function syncLevelStatHealth(player){
 if(!Number.isFinite(player.maxHp)||!player.levelUpHpPicks)return;
 const bonus=Math.round((player.baseMaxHp||100)*.1*(player.levelUpHpPicks-(player.levelUpHpAfterSugarPicks||0)*sugarCubesStats(player).penalty));
 const previous=player.levelUpHpApplied||0;player.levelUpHpApplied=bonus;
 if(!player.hardcore){player.maxHp+=bonus-previous;player.hp=Math.min(player.hp??player.maxHp,player.maxHp);}
}

export function createMagusaFiguring(){return {id:'magusa-figuring',name:'Nagusa Figuring',icon:'../sprites/items/Wooden Doll - Nagusa.png',iconFit:true,level:1,maxLevel:3,itemType:'Stat',weight:3,defaultUnlocked:false,unlockObjective:'Skill Issue: Clear any stage without any Character Skills (Clubs Off).'};}
export function magusaFiguringBonus(player){const item=player.equipmentSlots?.find(i=>i?.id==='magusa-figuring');return item?[33,66,100][Math.max(0,Math.min(2,(item.level||1)-1))]+Math.max(1,Number(player.level)||1):0;}
export function magusaFiguringDescription(item){return `Increase Character Skill and EX Skill attack damage by ${[33,66,100][Math.max(0,Math.min(2,(item.level||1)-1))]}%, plus a further 1% for each player level.`;}

export function createNinjaEarrings(){return {id:'ninja-earrings',name:'Ninja Earrings',icon:'../sprites/items/Ninja Earrings.png',iconFit:true,level:1,maxLevel:3,itemType:'Stat',weight:3,defaultUnlocked:false,unlockObjective:'Part Hunter: Sell 10 Tuning Parts in one run.'};}
export function ninjaEarringsStats(player){const item=player.equipmentSlots?.find(i=>i?.id==='ninja-earrings');if(!item)return {crit:0,haste:0,dropMultiplier:1,count:0};const rank=Math.max(0,Math.min(2,(item.level||1)-1)),count=Math.max(0,player.tuningParts?.droppedCount||0);return {crit:count*[.5,.75,1][rank],haste:count*[1,1.5,2][rank],dropMultiplier:1.3,count};}
export function ninjaEarringsDescription(item){const rank=Math.max(0,Math.min(2,(item.level||1)-1));return `Increase Tuning Part drop rate by 30%. For each Tuning Part dropped during this run, gain +${[.5,.75,1][rank]}% Crit and +${[1,1.5,2][rank]}% Haste.`;}
export function recordTuningPartSale(run){run.soldCount=(run.soldCount||0)+1;if(run.soldCount>=10){unlockContent('ninja-earrings');unlockContent('achievement:part-hunter');}}

export function createCorporationPin(){return {id:'corporation-pin',name:'Corporation Pin',icon:'../sprites/items/Hot Spring Towel.png',iconFit:true,level:1,maxLevel:3,itemType:'Stat',weight:3,defaultUnlocked:false,unlockObjective:'Big Hoarder: Reach 500% Pick Up Range during a run.'};}
export function corporationPinDescription(item){return `Every 40% of Pick Up Range increases the attack size of all weapons by ${[2,2.5,3][Math.max(0,Math.min(2,(item.level||1)-1))]}%.`;}

/** Flat Super Synnergy HP stays separate from base/shop HP and cannot bypass Hardcore. */
export function syncGoodCookingHealth(player){if(!Number.isFinite(player.maxHp))return;const bonus=player.attackSlots?.some(w=>w?.id==='actually-good-cooking')?100:0,difference=bonus-(player.goodCookingHpApplied||0);player.goodCookingHpApplied=bonus;if(player.hardcore)return;if(difference){player.maxHp=Math.max(1,player.maxHp+difference);player.hp=Math.min(player.maxHp,Math.max(0,(player.hp??player.maxHp)+(player.hp>0?Math.max(0,difference):0)));}}

/** Shell Core's six-stat buff is transient; permanent base/shop values stay untouched. */
export function syncShellCoreHealth(player){if(!Number.isFinite(player.maxHp))return;const old=player.shellCoreHpApplied||0,active=player.attackSlots?.some(w=>w?.id==='shell-core')&&player.combatBuffs?.['shell-core']?.remaining>0&&!player.hardcore,bonus=active?Math.round(Math.max(1,player.maxHp-old)*.5):0;player.shellCoreHpApplied=bonus;player.temporaryMaxHpBonus=Math.max(0,(player.temporaryMaxHpBonus||0)+bonus-old);if(!player.hardcore)player.maxHp=Math.max(1,player.maxHp+bonus-old);player.hp=Math.min(player.hp??player.maxHp,player.maxHp);}
export function activateShellCoreBuff(player){if(!player.attackSlots?.some(w=>w?.id==='shell-core')||player.shellCoreBuffCooldown>0)return false;player.combatBuffs??={};player.combatBuffs['shell-core']={name:'Shell Core - All Stats',remaining:10,atkPercent:50,spdPercent:50,critPercent:50,pickupPercent:50,hastePercent:50};player.shellCoreBuffCooldown=30;syncShellCoreHealth(player);return true;}
export function updateShellCoreBuff(player,delta){player.shellCoreBuffCooldown=Math.max(0,(player.shellCoreBuffCooldown||0)-Math.max(0,delta));const buff=player.combatBuffs?.['shell-core'];if(buff){buff.remaining=Math.max(0,buff.remaining-Math.max(0,delta));if(buff.remaining<1e-8||!player.attackSlots?.some(w=>w?.id==='shell-core'))delete player.combatBuffs['shell-core'];}syncShellCoreHealth(player);}

export function snowQueenCritBonus(player){return player.attackSlots?.some(w=>w?.id==='snow-queen-nagusa')?20:0;}
