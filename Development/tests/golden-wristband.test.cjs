const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');const c=vm.createContext({showDamageNumber(){}});
for(const file of ['game-config','item-catalog','tuning-parts','combat-stats','player-stats','golden-wristband'])vm.runInContext(fs.readFileSync(`Development/${file}.js`,'utf8').replace(/^import .*;\r?\n/gm,'').replace(/^export \{.*\}.*;\r?\n/gm,'').replaceAll('export ',''),c);
const run=s=>vm.runInContext(s,c),near=(a,b)=>assert(Math.abs(a-b)<1e-7,`${a} != ${b}`);
run("configureItemUnlocks(null,'ordinary');var p={label:'Plana',hp:100,maxHp:100,invincible:false,level:1,exp:0,equipmentSlots:[]},fx=createGoldenWristbandEffects({getPlayer:()=>p});ensurePlayerStats(p);");
assert(!run("itemUpgradeChoices(p).some(x=>x.id==='goldenwristband-new')"));run('fx.update(299);damagePlayer(p,5);fx.update(299)');assert(!run("hasRecordedContentUnlock('golden-wristband')"));run('fx.update(1)');assert(run("hasRecordedContentUnlock('golden-wristband')"));assert(run("hasRecordedContentUnlock('achievement:no-touchy')"));
run('p.equipmentSlots=[createGoldenWristband()];p.hp=p.maxHp;fx.reset();p.exp=0;fx.update(1.99)');assert.equal(run('p.exp'),0);run('fx.update(.01)');near(run('p.exp'),run('p.maxExp')*.02);
for(const [level,percent]of [[1,.04],[2,.05],[3,.05]]){run(`p.equipmentSlots[0].level=${level};fx.reset();p.exp=0;fx.update(4)`);near(run('p.exp'),run('p.maxExp')*percent);}
run('fx.update(2)');near(run('p.exp'),run('p.maxExp')*.09);
run('damagePlayer(p,1);p.exp=0;fx.update(2)');near(run('p.exp'),run('p.maxExp')*.01);run('p.hp=p.maxHp;p.exp=0;fx.update(2)');near(run('p.exp'),run('p.maxExp')*.02);
run('p.shield=10;damagePlayer(p,5);p.exp=0;fx.update(2)');near(run('p.exp'),run('p.maxExp')*.03);
run('p.equipmentSlots.push(createOperaGlass());p.equipmentSlots[1].level=5;fx.reset();p.exp=0;fx.update(2)');near(run('p.exp'),run('p.maxExp')*.02*1.3);
run('fx.reset();p.exp=0;p.hp=50;p.equipmentSlots=[createGoldenWristband()];fx.update(2)');assert(run('p.exp>0&&p.exp<1'));
run('p.equipmentSlots=[];p.exp=0;fx.update(10)');assert.equal(run('p.exp'),0);
run("configureItemUnlocks(null,'fresh');fx.reset();p.hp=0;fx.update(300)");assert(!run("hasRecordedContentUnlock('golden-wristband')"));run('p.hp=100;fx.update(300)');assert(run("hasRecordedContentUnlock('golden-wristband')"));
run('p.level=1;p.exp=0;ensurePlayerStats(p);var requirement=p.maxExp;for(var i=0;i<25;i++)addPlayerExp(p,requirement*.04,{fractional:true})');assert.equal(run('p.level'),2);near(run('p.exp'),0);
console.log('PASS Wristband no-damage unlock/reset/death, full-HP ramp-before-grant, caps, HP versus shield damage, Opera EXP multiplier, fractional EXP, removal and exact level threshold');
run('p.level=1;ensurePlayerStats(p);p.exp=p.maxExp-1-1e-12;addPlayerExp(p,1)');assert.equal(run('p.level'),2);near(run('p.exp'),0);console.log('PASS regular EXP pickups safely cross a threshold containing fractional wristband progress');
