const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const c=vm.createContext({showDamageNumber(){},recordWeaponMax(){},rollLevelUpgrades:()=>[]});
for(const name of ['game-config','item-catalog','tuning-parts','combat-stats','player-stats','gacha-file-rules','character-survival-unlocks','weapon-max-order','loadout-admin','character-stats-panel','exp-drops'])vm.runInContext(fs.readFileSync(`Development/${name}.js`,'utf8').replace(/^import .*;\r?\n/gm,'').replace(/^export \{.*\}.*;\r?\n/gm,'').replaceAll('export ',''),c);
const run=s=>vm.runInContext(s,c);
vm.runInContext(fs.readFileSync('Development/crafter-rules.js','utf8').replace(/^import .*;\r?\n/gm,'').replaceAll('export ',''),c);


run("var p={label:'Plana',maxHp:70,hp:70,equipmentSlots:[],attackSlots:[],shopExpMultiplier:1};ensurePlayerStats(p);var savedUnlocks=new Map();var unlockStorage={getItem:k=>savedUnlocks.get(k),setItem:(k,v)=>savedUnlocks.set(k,v)};configureItemUnlocks(unlockStorage,'normal')");
assert(!run("itemUpgradeChoices(p).some(c=>c.id==='spool-new')"));
run("var timer=createCharacterSurvivalUnlocks();timer.update(599,p);timer.update(20,p,{paused:true})");assert(!run("isContentUnlocked('thread-spool')"));run('timer.update(1,p)');assert(run("isContentUnlocked('thread-spool')"));assert(run("isContentUnlocked('achievement:unspooled')"));run("configureItemUnlocks(unlockStorage,'normal')");assert(run("isContentUnlocked('thread-spool')"),'Unlock survives account reload');assert(run("applyItemUpgrade(p,'spool-new')"));
assert(run("crafterChoices(p).some(c=>c.id==='item:0:level')"));assert(run("applyCrafterChoice(p,'item:0:level').success"));assert.equal(run('p.equipmentSlots[0].level'),2);
assert.equal(run('createThreadSpool().weight'),4);assert.equal(run('createThreadSpool().itemType'),'Stat');
for(const [level,pickup]of [[1,100],[2,200],[3,300]]){run(`p.equipmentSlots[0].level=${level}`);assert.equal(run('threadSpoolBonuses(p).pickup'),pickup);assert.equal(run("characterStatRows.find(r=>r[0]==='Pickup')[2](p)"),`+${pickup}%`);}
assert(!run("itemUpgradeChoices(p).some(c=>c.id==='spool-level')"));
run("p.equipmentSlots[0].level=1;applyItemUpgrade(p,'spool-level')");assert.equal(run('p.equipmentSlots[0].level'),2);assert.equal(run('p.equipmentSlots.length'),1);
run("p.equipmentSlots[0].level=3;equipAdminItem(p,createThreadSpool())");assert(run('p.equipmentSlots[0].isSuper'));assert.equal(run('threadSpoolBonuses(p).pickup'),500);assert.equal(run('creditGainBonus(p)'),15);
run('p.level=100;p.shopExpMultiplier=1.2;p.exp=0;p.maxExp=10000;addPlayerExp(p,100)');assert.equal(run('p.exp'),135);
run("p.moneyUpBonus=20;p.stageCoinMultiplier=2;drops.set(1,{id:1,kind:'credits',value:100});collectSupportLoot(p)");assert.equal(run('getLootTotals().credits'),270);
run("p.combatStats.pickupPercent=10;p.equipmentSlots.push(createRacerPass())");assert.equal(run("characterStatRows.find(r=>r[0]==='Pickup')[2](p)"),'+540%');
run('p.equipmentSlots=[]');assert.equal(run('threadSpoolBonuses(p).pickup'),0);assert.equal(run('creditGainBonus(p)'),20);run('p.exp=0;p.maxExp=10000;addPlayerExp(p,100)');assert.equal(run('p.exp'),120);
run("configureItemUnlocks(null,'normal');var locked=rollFileRewards(p,{forceType:'super',superItems:[createThreadSpool(true)],random:()=>0})");assert.equal(run('locked.type'),'normal');run("unlockContent('thread-spool');var reward=rollFileRewards(p,{forceType:'super',superItems:[createThreadSpool(true)],random:()=>0})");assert.equal(run('reward.products[0].weapon.id'),'thread-spool');assert(run('acceptFileProduct(p,reward.products[0])'));assert(run('reward.products[0].description.includes("15%")'));
run("p.disabledItemIds=['thread-spool']");assert(!run("itemUpgradeChoices(p).some(c=>c.id==='spool-new')"));assert.equal(run("rollFileRewards(p,{forceType:'super',superItems:[createThreadSpool(true)],random:()=>0}).type"),'normal');
assert(fs.existsSync("sprites/items/Rena's Spool.png"));
console.log('PASS Thread Spool unlock at 600 active Plana seconds, normal/Super levels, admin progression, pickup display/stacking, EXP/Credits gains/removal and reward lock/disable gates');
