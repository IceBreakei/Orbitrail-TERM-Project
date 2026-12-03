const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const enemies=new Map(),hits=[],controls=[];
const c=vm.createContext({getAllEnemies:()=>[...enemies.values()],getEnemy:id=>enemies.get(id),isBossEnemy:e=>e.boss===true,
 damageEnemy:(id,damage,p,type)=>{hits.push({id,damage,type});const e=enemies.get(id);if(e){e.hp-=damage;if(e.hp<=0)enemies.delete(id);}return e;},applySkillControl:(...args)=>controls.push(args)});
for(const name of ['game-config','item-catalog','tuning-parts','combat-stats','combat-hitboxes','enemy-spatial-index','luminous-nova','decagrammaton','decagrammaton-ultimate','skill-cast-state','skill-drawing','plana-pattern','skill-accuracy','skill-pattern-recognition','true-infinite-handbooks','super-synergy-recipes','super-synergy-rules'])vm.runInContext(fs.readFileSync(`Development/${name}.js`,'utf8').replace(/^import .*;\r?\n/gm,'').replace(/^export \{.*\}.*;\r?\n/gm,'').replaceAll('export ','').replaceAll('import.meta.url',"'file:///Development/true-infinite-handbooks.js'"),c);
const run=s=>vm.runInContext(s,c);
(async()=>{
run("var extra={id:'decagrammaton-ultimate',icon:'ultimate.png',skillCooldownRemaining:100,prophetExtraReady:true}");
assert((await run('recognizeLoadoutPattern(decagrammatonReferenceStrokes(),[extra],null)')).valid,'Actual pattern recognition accepts an extra during recharge');
run('extra.prophetExtraReady=false');assert.equal((await run('recognizeLoadoutPattern(decagrammatonReferenceStrokes(),[extra],null)')).valid,false,'Exhausted recharge rejects drawing');
const hud=fs.readFileSync('Development/hud.js','utf8');assert(hud.includes("classList.toggle('prophet-extra-ready'"));assert(hud.includes('Extra EX use ready; recharging'));
console.log('PASS real EX recognition accepts stored extra during cooldown, rejects exhausted timer and exposes HUD extra-ready state');
})().catch(error=>{console.error(error);process.exitCode=1});
