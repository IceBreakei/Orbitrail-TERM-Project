const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');const c=vm.createContext({});
for(const file of ['game-config','item-catalog','tuning-parts','combat-stats'])vm.runInContext(fs.readFileSync(`Development/${file}.js`,'utf8').replace(/^import .*;\r?\n/gm,'').replace(/^export \{.*\}.*;\r?\n/gm,'').replaceAll('export ',''),c);
const run=s=>vm.runInContext(s,c);
run("configureItemUnlocks(null,'fresh');var p={level:10,hp:70,label:'Plana',baseATK:100,equipmentSlots:[],attackSlots:[],combatStats:{critPercent:0}};");
assert(!run("itemUpgradeChoices(p).some(x=>x.id==='magusa-new')"));
run("p.characterSkills=[{id:'swipe'}];unlockStageClearRewards(p)");assert(!run("hasRecordedContentUnlock('magusa-figuring')"));
run('p.characterSkills=[];unlockStageClearRewards(p)');assert(run("hasRecordedContentUnlock('achievement:skill-issue')"));assert(run("applyItemUpgrade(p,'magusa-new')"));
for(const [rank,bonus]of [[1,43],[2,76],[3,110]]){if(rank>1)assert(run("applyItemUpgrade(p,'magusa-level')"));assert.equal(run('magusaFiguringBonus(p)'),bonus);assert.equal(run("rollAttackDamage(p,10,()=>.5,{weaponId:'normal'}).damage"),100);assert.equal(run("rollAttackDamage(p,10,()=>.5,{weaponId:'swipe',skillAttack:true,exAttack:false}).damage"),100+bonus);assert.equal(run("rollAttackDamage(p,10,()=>.5,{weaponId:'ex',skillAttack:true}).damage"),100+bonus);}
assert(!run("applyItemUpgrade(p,'magusa-level')"));run('p.level=50');assert.equal(run('magusaFiguringBonus(p)'),150);run('p.equipmentSlots=[]');assert.equal(run('magusaFiguringBonus(p)'),0);assert(fs.existsSync('sprites/items/Wooden Doll - Nagusa.png'));
console.log('PASS Magusa Figuring unlock, ranks, level scaling, normal attack exclusion, Character Skill and EX damage, max rank and removal');
const targets=[{id:'a',hp:100,x:0,y:0}],hits=[];Object.assign(c,{getEnemyHurtbox:e=>({...e,rx:1,ry:1}),getAllEnemies:()=>targets,damageEnemy:(...args)=>hits.push(args)});
vm.runInContext(fs.readFileSync('Development/character-skills.js','utf8').replace(/^import .*;\r?\n/gm,'').replaceAll('export ',''),c);
run("p.equipmentSlots=[createMagusaFiguring()];p.level=10;p.characterSkills=[{id:'celestia',level:1}];applyCelestiaCritical({source:p,enemy:{x:0,y:0},requestedDamage:100,isCritical:true},()=>0)");assert.equal(hits[0][1],143);assert.equal(hits[0][4].triggersSkills,false);
console.log('PASS Celestia copied damage receives item bonus and remains nonrecursive');
