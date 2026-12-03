from pathlib import Path
p=Path('Development/tests/armed-supernova-pattern.test.cjs');s=p.read_text();s=s.replace("for(const n of [4,6,10,64])", "c.ink=[Array.from({length:9},(_,i)=>({x:100+90*Math.cos(i*Math.PI/4),y:100+90*Math.sin(i*Math.PI/4)}))];assert(run('analyzeSkillDrawing(ink).skillId')==='abi-eshuh-ex','Rotated regular octagon');for(const n of [4,6,10,64])");p.write_text(s)
