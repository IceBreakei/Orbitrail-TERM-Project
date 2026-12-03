from pathlib import Path
root=Path('Development')
def change(name,fn):
 p=root/name;p.write_text(fn(p.read_text(encoding='utf-8')),encoding='utf-8')
change('synergy-recipes.js',lambda s:s.replace('\n}];',"\n},{\n id:'sea-shells',ingredients:['time-to-surf','orbital-compass'],\n result:{id:'sea-shells',name:'sea shells by the sea shore',attackType:'Ranged',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'She sells seashells by the seashore.',consumedWeaponIds:['time-to-surf','orbital-compass'],icon:'../sprites/attacks/Shell.png',iconFit:true,iconCrop:{x:52,y:40,width:201,height:162}},\n description:'A Synnergy of Time to Surf and Orbital Compass. Throw seashells in all directions that explode into waves!'\n}];"))
change('save-schema.js',lambda s:s.replace('"winter-season":"weapon",','"sea-shells":"weapon",\n  "winter-season":"weapon",'))
change('admin-skills.js',lambda s:s.replace('const skillIds = {',"const skillIds = { 'sea-shells':'sea-shells-ex',"))
for name in ['movement.js','movement-optimized.js']:
 def integrate(s):
  s="import {createSeaShellsAttack} from './sea-shells.js';\n"+s
  line=next(l for l in s.splitlines() if l.startswith('const winterSeasonAttack'))
  s=s.replace(line,'const seaShellsAttack = authorized ? createSeaShellsAttack() : null;\n'+line)
  s=s.replace('  winterSeasonAttack?.reset();','  seaShellsAttack?.reset();\n  winterSeasonAttack?.reset();').replace('    winterSeasonAttack?.update(delta,activeCharacter);','    seaShellsAttack?.update(delta,activeCharacter);\n    winterSeasonAttack?.update(delta,activeCharacter);').replace('  winterSeasonAttack?.draw(context,camera);','  seaShellsAttack?.draw(context,camera);\n  winterSeasonAttack?.draw(context,camera);')
  s=s.replace('infiniteHandbookAttack,winterSeasonAttack','infiniteHandbookAttack,seaShellsAttack,winterSeasonAttack').replace('winterSeasonAttack.ready,','seaShellsAttack.ready, winterSeasonAttack.ready,')
  s=s.replace("          if(detail.skillId==='cascade-of-winter')","          if(detail.skillId==='sea-shells-ex')seaShellsAttack.cast(detail.player);\n          if(detail.skillId==='cascade-of-winter')")
  return s.replace('        winterSeasonAttack.setAutoattackEnabled(enabled);','        seaShellsAttack.setAutoattackEnabled(enabled);\n        winterSeasonAttack.setAutoattackEnabled(enabled);')
 change(name,integrate)
change('pause-menu.js',lambda s:s.replace("'../sprites/attacks/Winter Season.png'];","'../sprites/attacks/Winter Season.png','../sprites/attacks/Shell.png'];"))
change('skill-pattern-recognition.js',lambda s:s.replace("  if (weapon?.id === 'winter-season')","  if (weapon?.id === 'sea-shells') return recognizeSeaShellsPattern(strokes,isCurrent);\n  if (weapon?.id === 'winter-season')").replace('cascadeWinterReferenceStrokes,cascadeWinterEvidence]\n','cascadeWinterReferenceStrokes,cascadeWinterEvidence],\n  [[\'sea-shells\'],\'sea-shells-ex\',\'She sells seashells by the seashore.\',seaShellsReferenceStrokes,seaShellsEvidence]\n').replace("signature:entry.skillId==='cascade-of-winter'?","signature:entry.skillId==='sea-shells-ex'?seaShellsEvidence(clean):entry.skillId==='cascade-of-winter'?").replace("confidence:entry.skillId==='cascade-of-winter'","confidence:entry.skillId==='sea-shells-ex'&&seaShellsEvidence(clean)?1.13:entry.skillId==='cascade-of-winter'"))
p=root/'skill-pattern-recognition.js';s=p.read_text(encoding='utf-8')+'''
export function seaShellsReferenceStrokes(){return [[[100,10],[100,85]],[[65,50],[100,85],[135,50]],[[100,190],[100,115]],[[65,150],[100,115],[135,150]]].map(s=>s.map(([x,y])=>({x,y})));}
function seaShellsEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==4)return false;const refs=seaShellsReferenceStrokes().map(s=>sampleBufferedInk(s.length?[s]:[],48));const costs=lines.map(s=>{const points=sampleBufferedInk([s],48);return refs.map(ref=>{let best=0;for(let deg=-12;deg<=12;deg+=4){const a=deg*Math.PI/180,c=Math.cos(a),t=Math.sin(a),rot=points.map(p=>({x:100+(p.x-100)*c-(p.y-100)*t,y:100+(p.x-100)*t+(p.y-100)*c}));best=Math.max(best,bufferedInkMetrics(rot,{points:ref,parts:[ref]}).score);}return best;});});function assign(i,used){if(i===4)return true;for(let j=0;j<4;j++)if(!(used&(1<<j))&&costs[i][j]>.68&&assign(i+1,used|(1<<j)))return true;return false;}return assign(0,0);}
export function recognizeSeaShellsPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='sea-shells-ex'?result:{valid:false,reason:'Draw two vertical arrows pointing toward each other.'};}
''';p.write_text(s,encoding='utf-8')
entry='''<details class="pause-weapon-divider" data-weapon="sea-shells"><summary><h2 data-thin-text>sea shells by the sea shore</h2><span class="pause-divider-marker" aria-hidden="true">+</span></summary><article class="pause-skill-entry"><div><svg class="pause-cast-pattern" viewBox="0 0 200 200" aria-label="Two vertical arrows pointing at each other" style="fill:none;stroke:url(#cast-ink-shells);stroke-width:7;stroke-linecap:round;stroke-linejoin:round"><defs><linearGradient id="cast-ink-shells" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#7aeaff"/><stop offset="1" stop-color="#b7a6ff"/></linearGradient></defs><path d="M100 10V85 M65 50L100 85L135 50 M100 190V115 M65 150L100 115L135 150"/></svg></div><div><h3 data-thin-text>She sells seashells by the seashore.</h3><p data-thin-text>For 8 seconds, seashells split into two more seashells for two generations before exploding into waves.</p></div></article></details>'''
for name in ['movement.html','movement-optimized.html']:
 def append(s):
  start=s.index('<details class="pause-weapon-divider" data-weapon="winter-season"');end=s.index('</details>',start)+len('</details>');return s[:end]+entry+s[end:]
 change(name,append)
change('tests/golden-crafter.test.cjs',lambda s:s.replace("synergyRecipes.length'),12","synergyRecipes.length'),13"))
