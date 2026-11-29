const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
for(const entry of ['movement','movement-optimized']){
 const code=fs.readFileSync(`Development/${entry}.js`,'utf8');
 const c=vm.createContext({onEnemyDamage:()=>()=>{},getEnemy:()=>null,damageEnemy(){}});
 for(const file of ['item-catalog','mooncakes','bandana-devil-hat'])vm.runInContext(fs.readFileSync(`Development/${file}.js`,'utf8').replace(/^import .*;\r?\n/gm,'').replaceAll('export ',''),c);
 vm.runInContext("var characters={plana:{hp:70,maxHp:77,levelUpHpApplied:7,levelUpHpPicks:1,levelUpStats:{atkPercent:8},levelUpHastePercent:5,mooncakesHastePicks:1,bandanaBuffRemaining:10},arona:{hp:140,maxHp:140,levelUpHastePercent:5,bandanaBuffRemaining:10}},selected='plana';",c);
 for(const name of ['Mooncakes','BandanaDevilHat']){
  const call=code.match(new RegExp('create'+name+'Effects\\(\\{getPlayer:.*?\\}\\)'))?.[0];assert(call,`${entry}: callback present`);
  assert.match(call,/getCharacters:\(\)=>Object.values\(characters\)/);
  vm.runInContext(`${call}.reset()`,c);
 }
 assert.equal(vm.runInContext('characters.plana.maxHp',c),70);assert.equal(vm.runInContext('characters.plana.levelUpHastePercent',c),0);assert.equal(vm.runInContext('characters.arona.levelUpHastePercent',c),0);assert.equal(vm.runInContext('characters.arona.bandanaBuffRemaining',c),0);
}
console.log('PASS both real runtime callbacks reset keyed character registries without startup iterable errors');
