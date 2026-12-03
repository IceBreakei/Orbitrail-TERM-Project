import { decagrammatonReferenceStrokes } from './decagrammaton-ultimate.js';
import { segmentPlanaPattern } from './plana-pattern.js';
import { drawingModelImage, drawingBounds, normalizeSkillStrokes } from './skill-drawing.js';
import { drawingAccuracy, skillDamageMultiplier, planaReferenceStrokes } from './skill-accuracy.js';
import { skillCastSettings, luminousNovaSkillSettings } from './game-config.js';

/** Require interior ink in both symbol regions before allowing CLIP to rescue rough geometry. */
function hasBothSymbols(strokes) {
  const b = drawingBounds(strokes);
  if (!b) return false;
  const cx = (b.left + b.right) / 2, cy = (b.top + b.bottom) / 2;
  const w = b.right - b.left, h = b.bottom - b.top;
  if (!(w > 0) || !(h > 0)) return false;
  const inner = strokes.flat().filter(p => Math.hypot((p.x-cx)/(w/2), (p.y-cy)/(h/2)) < .76);
  return inner.some(p => p.y < cy && p.x < cx-w*.04) &&
    inner.some(p => p.y < cy && p.x > cx+w*.04) &&
    inner.some(p => p.y > cy && p.x < cx-w*.04) &&
    inner.some(p => p.y > cy && p.x > cx+w*.04);
}

/** Combine full-symbol CLIP, isolated QuickDraw parts and forgiving spatial validation. */
export async function recognizeWeaponPattern(strokes, weapon, recognizer, isCurrent = () => true) {
  if(!isCurrent())return {valid:false,cancelled:true};
  if(weapon?.id==='decagrammaton-ultimate'){
    const accuracy=drawingAccuracy(strokes,decagrammatonReferenceStrokes());
    const valid=accuracy>=.72;return {valid,skillId:'decagrammaton-ultimate',label:'Activate Protocol SUPERNOVA',score:accuracy,accuracy,matchAccuracy:accuracy,damageMultiplier:1,reason:valid?undefined:'Draw a square overlaid with a diamond.'};
  }
  if(weapon?.id==='decagrammaton')return recognizePrincessKeyPattern(strokes,recognizer,isCurrent);
  if(weapon?.id==='princess-key')return recognizePrincessKeyPattern(strokes,recognizer,isCurrent);
  if (weapon?.id === 'maid-force') return recognizeSqueekyCleanPattern(strokes,isCurrent);
  if (weapon?.id === 'bad-cooking') return recognizeBadCookingPattern(strokes,isCurrent);
  if (weapon?.id === 'true-infinite-student-handbooks') return recognizeSchoolRulesPattern(strokes,isCurrent);
  if(weapon?.id==='senseis-fury')return recognizeSenseisFuryPattern(strokes,isCurrent);
  if(weapon?.id==='cleaning-and-clearing')return recognizePureCleaninessPattern(strokes,isCurrent);
  if(weapon?.id==='multi-launch-rocket-system')return recognizeICBMPattern(strokes,isCurrent);
  if(weapon?.id==='snow-queen-nagusa')return recognizeNagoosPattern(strokes,isCurrent);
  if(weapon?.id==='frosted-beach')return recognizeLastWinterPattern(strokes,isCurrent);
  if(weapon?.id==='cheerleading-practice')return recognizeOneTwoPattern(strokes,isCurrent);
  if(weapon?.id==='summer-vacation')return recognizeHotSunnyDayPattern(strokes,isCurrent);
  if(weapon?.id==='spiked-serve')return recognizeCriticalHitPattern(strokes,isCurrent);
  if (weapon?.id === 'ace-of-spades') return recognizeSlightHandPattern(strokes,isCurrent);
  if (weapon?.id === 'supercharged-bayonet') return recognizeThunderSpellPattern(strokes,isCurrent);
  if (weapon?.id === 'armed-supernova') return recognizeAbiEshuhPattern(strokes,isCurrent);
  if (weapon?.id === 'broken-regulations') return recognizeCriminalRegulationsPattern(strokes,isCurrent);
  if (weapon?.id === 'pipe-bomb') return recognizePipeBombPattern(strokes,isCurrent);
  if (weapon?.id === 'shell-core') return recognizeShellCorePattern(strokes,isCurrent);
  if (weapon?.id === 'sea-shells') return recognizeSeaShellsPattern(strokes,isCurrent);
  if (weapon?.id === 'winter-season') return recognizeCascadeWinterPattern(strokes,isCurrent);
  if (weapon?.id === 'flattening-mustache') return recognizeGloryMustachesPattern(strokes,isCurrent);
  if (weapon?.id === 'actually-good-cooking') return recognizeCurryPattern(strokes,isCurrent);
  if (weapon?.id === 'elite-cooking') return recognizeEliteCookingPattern(strokes,isCurrent);
  if (weapon?.id === 'one-hundred-ghost-tales') return recognizeFoxWraithPattern(strokes,isCurrent);
  if (weapon?.id === 'koyuki-ball') return recognizeKoyukiPattern(strokes,isCurrent);
  if (weapon?.id === 'seaside-chaos') return recognizeWhatsSurfingPattern(strokes,isCurrent);
  if (weapon?.id === 'destroyer-of-taste') return recognizeTastePattern(strokes,isCurrent);
  if (weapon?.id === 'actually-a-bomb') return recognizeNuclearArmageddonPattern(strokes,isCurrent);
  if (weapon?.id === 'red-winter-maids') return recognizeSovietCleanlinessPattern(strokes,isCurrent);
  if (weapon?.id === 'mustache-wall') return recognizeMustacheWallPattern(strokes,isCurrent);
  if (weapon?.id === 'moustache-medal') return recognizePrstHonarsPattern(strokes,isCurrent);
  if (weapon?.id === 'cheering-balloons') return recognizeBoundyBloonsPattern(strokes,isCurrent);
  if (weapon?.id === 'saint-predator') return recognizeHolyResonancePattern(strokes,isCurrent);
  if (weapon?.id === 'bean-bag-bomb') return recognizeNuclearBeanPattern(strokes,isCurrent);
  if (weapon?.id === 'serve') return recognizeReturnThisPattern(strokes,isCurrent);
  if (weapon?.id === 'time-to-surf') return recognizeRidingWavesPattern(strokes,isCurrent);
  if (weapon?.id === 'wakamo-bayonet') return recognizeBayonetChargePattern(strokes,isCurrent);
  if (weapon?.id === 'orbital-compass') return recognizeOrbitalCompassPattern(strokes,isCurrent);
  if (weapon?.id === 'water-dousing') return recognizeSplashPattern(strokes,isCurrent);
  if (weapon?.id === 'student-handbook') return recognizeStrictRulesPattern(strokes,isCurrent);
  if (weapon?.id === 'throwing-cards') return recognizeSkilledThrowPattern(strokes,isCurrent);
  if (weapon?.id === 'molotov-cocktail') return recognizeMolotovPattern(strokes,isCurrent);
  if (weapon?.id === 'luminous-nova') return recognizeLuminousNovaPattern(strokes,recognizer,isCurrent);
  if (weapon?.id === 'aris-laser') return recognizeSupernovaPattern(strokes, recognizer, isCurrent);
  if (weapon?.id !== 'plana-umbrella') return { valid: false, reason: 'No drawing skill is defined for this weapon yet.' };
  if(recognizeStrictRulesPattern(strokes).valid)return {valid:false,reason:'This is the Strict Rules circle-and-plus pattern, not Umbrella.'};
  // CLIP can confuse overlapping frames with Umbrella's enclosing circle. Local geometry wins.
  if(linkedFrameEvidence(strokes))return {valid:false,reason:'This is a linked-frame pattern, not Umbrella.'};
  if (!isCurrent()) return { valid: false, cancelled: true };
  strokes = normalizeSkillStrokes(strokes);
  const pattern = segmentPlanaPattern(strokes);
  const accuracy = drawingAccuracy(strokes);
  let clipPredictions = [], clipError;
  try {
    if (recognizer.recognizeSymbol) clipPredictions = await recognizer.recognizeSymbol(drawingModelImage(strokes));
  } catch (error) {
    // Download/inference failure must not disable an otherwise recognized geometric cast.
    clipError = error.message;
  }
  if (!isCurrent()) return { valid: false, cancelled: true };
  const clipMatch = clipPredictions[0]?.label === 'a hand drawn circle enclosing an arrow above an X cross' &&
    clipPredictions[0].score >= skillCastSettings.clipMinimumScore;
  const rescued = clipMatch && accuracy >= skillCastSettings.referenceMinimum && hasBothSymbols(strokes);
  if (!pattern.valid && !rescued) return { ...pattern, clipPredictions, accuracy };
  const components = [];
  // When geometry cannot reliably split rough ink, ask QuickDraw about the whole sketch.
  const parts = pattern.valid ? pattern.parts : [{ name: 'whole pattern', strokes }];
  for (const part of parts) {
    if (!isCurrent()) return { valid: false, cancelled: true };
    try {
      const predictions = await recognizer.recognize(drawingModelImage(part.strokes));
      components.push({ name: part.name, predictions });
    } catch (error) {
      components.push({ name: part.name, predictions: [], error: error.message });
    }
  }
  if (!isCurrent()) return { valid: false, cancelled: true };
  return { valid: true, skillId: 'plana-umbrella-launch', label: 'Plana: Umbrella Launch',
    score: pattern.valid ? pattern.score : clipPredictions[0].score,
    accuracy, damageMultiplier: skillDamageMultiplier(accuracy), components, clipPredictions, clipError };
}


/** Let the drawing identify a ready EX skill; autoattacks never require weapon selection. */
export async function recognizeLoadoutPattern(strokes, skills, recognizer, isCurrent = () => true) {
 if(!isCurrent())return {valid:false,cancelled:true};
 const decision=analyzeSkillDrawing(strokes);
 if(!isCurrent())return {valid:false,cancelled:true};
 if(!decision.valid)return decision;
 const weapon=skills.find(w=>decision.ids.includes(w.id));
 if(!weapon||(weapon.skillCooldownRemaining>0&&!weapon.prophetExtraReady))return {valid:false,reason:'That skill is not equipped or is on cooldown. No other skill was selected.'};
 return {...decision,weapon};
}


/** Three crown spikes with open underside; a diamond sits above the crown. */
export function supernovaReferenceStrokes() {
  const path = points => points.map(([x,y]) => ({x,y}));
  return [path([[45,165],[35,110],[67.5,142],[100,110],[132.5,142],[165,110],[155,165]]),
    path([[100,25],[126,60],[100,95],[74,60],[100,25]])];
}

/** Geometric whole-symbol matching plus isolated QuickDraw assistance, with offline fallback. */
export async function recognizeSupernovaPattern(strokes, recognizer, isCurrent) {
  const normalized = normalizeSkillStrokes(strokes);
  const bounds = drawingBounds(normalized);
  if (!bounds) return {valid:false,reason:'Draw the Supernova pattern.'};
  const width = bounds.right-bounds.left, height = bounds.bottom-bounds.top;
  const split = bounds.top + height*.53;
  const upper = normalized.map(stroke=>stroke.filter(p=>p.y<split)).filter(s=>s.length);
  const lower = normalized.map(stroke=>stroke.filter(p=>p.y>=split)).filter(s=>s.length);
  const diamondBounds=drawingBounds(upper), crownBounds=drawingBounds(lower);
  // The narrow diamond sits above the wider crown; reject enclosing circles/partial symbols.
  if (!diamondBounds || !crownBounds || diamondBounds.right-diamondBounds.left>width*.75 ||
      crownBounds.right-crownBounds.left<width*.75 || diamondBounds.bottom-diamondBounds.top<height*.25) {
    return {valid:false,reason:'Draw a diamond above an open-bottom three-spike crown.'};
  }
  const accuracy = drawingAccuracy(strokes,supernovaReferenceStrokes());
  if (accuracy < .62) return {valid:false, reason:'Draw an open-bottom three-spike crown and a diamond.'};
  const components = [];
  for (const stroke of normalizeSkillStrokes(strokes)) {
    if (!isCurrent()) return {valid:false,cancelled:true};
    try { components.push({name:'Supernova component',predictions:await recognizer.recognize(drawingModelImage([stroke]))}); }
    catch { /* Local reference remains available when model inference is offline. */ }
  }
  return {valid:true,skillId:'supernova-beam',label:'Supernova',score:accuracy,accuracy,
    damageMultiplier:skillDamageMultiplier(accuracy),components};
}


/** Choose a cancellation target locally; empty/unrelated ink never selects a default slot. */
export function closestDrawingSkill(strokes, skills) {
 const decision=analyzeSkillDrawing(strokes);
 if(!decision.valid)return null;
 return skills.find(w=>decision.ids.includes(w.id)&&(!(w.skillCooldownRemaining>0)||w.prophetExtraReady))||null;
}


/** A circle enclosing a centered diamond; scale, stroke order and direction are unrestricted. */
export function luminousNovaReferenceStrokes() {
  return [Array.from({length:97},(_,i)=>({x:100+90*Math.cos(i/96*Math.PI*2),y:100+90*Math.sin(i/96*Math.PI*2)})),
    [[100,48],[152,100],[100,152],[48,100],[100,48]].map(([x,y])=>({x,y}))];
}

/** Vertically flipped triangle: left lower, right higher, third projecting upward between both. */
export function princessKeyReferenceStrokes() {
  const box=(left,top,right,bottom)=>[[left,top],[right,top],[right,bottom],[left,bottom],[left,top]].map(([x,y])=>({x,y}));
  return [box(15,90,115,190),box(95,70,195,170),box(55,10,155,110)];
}

/** Recognize closed, mostly horizontal/vertical frames without requiring exact reference spacing. */
export function linkedFrameEvidence(strokes) {
  const normalized=normalizeSkillStrokes(strokes);let frames=0,total=0,aligned=0;const frameBounds=[];
  for(const stroke of normalized) {
    if(stroke.length<4)continue;
    const bounds=drawingBounds([stroke]);if(!bounds)continue;
    const width=bounds.right-bounds.left,height=bounds.bottom-bounds.top;
    let length=0,axis=0;
    for(let i=1;i<stroke.length;i++) {
      const dx=Math.abs(stroke[i].x-stroke[i-1].x),dy=Math.abs(stroke[i].y-stroke[i-1].y),distance=Math.hypot(dx,dy);
      length+=distance;if(Math.min(dx,dy)<=Math.max(dx,dy)*.45)axis+=distance;
    }
    total+=length;aligned+=axis;
    const endGap=Math.hypot(stroke[0].x-stroke.at(-1).x,stroke[0].y-stroke.at(-1).y);
    if(width>=20&&height>=20&&endGap<Math.hypot(width,height)*.3&&axis/Math.max(1,length)>.65&&length>1.5*(width+height)){frames++;frameBounds.push(bounds);}
  }
  const interlocked=frameBounds.some((a,i)=>frameBounds.filter((b,j)=>i!==j&&
    Math.min(a.right,b.right)>Math.max(a.left,b.left)&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)).length>=2);
  return frames>=3&&interlocked&&total>0&&aligned/total>.65;
}

/** Reference matching is scale/stroke-order independent; QuickDraw supplies supporting shape predictions. */
export async function recognizePrincessKeyPattern(strokes,recognizer,isCurrent=()=>true) {
  const accuracy=drawingAccuracy(strokes,princessKeyReferenceStrokes()),frames=linkedFrameEvidence(strokes);
  if(accuracy<.88&&!frames)return {valid:false,reason:'Draw three interlocking squares.'};
  const components=[];
  try{components.push({name:'linked rectangles',predictions:await recognizer?.recognize(drawingModelImage(strokes))});}catch{}
  if(!isCurrent())return {valid:false,cancelled:true};
  return {valid:true,skillId:'princess-key-ex',label:'The Princess and the Key',score:Math.max(accuracy,frames ? .8 : 0),accuracy,matchAccuracy:Math.max(accuracy,frames ? .85 : 0),
    damageMultiplier:skillDamageMultiplier(accuracy),components};
}

/** Separate enclosing ink from diamond ink before combining forgiving geometry and AI assistance. */
export async function recognizeLuminousNovaPattern(strokes,recognizer,isCurrent=()=>true) {
  const normalized=normalizeSkillStrokes(strokes),points=[];
  for(const stroke of normalized)for(let i=1;i<stroke.length;i++) {
    const a=stroke[i-1],b=stroke[i],count=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/3));
    for(let j=0;j<=count;j++)points.push({x:a.x+(b.x-a.x)*j/count,y:a.y+(b.y-a.y)*j/count});
  }
  if(!points.length)return {valid:false,reason:'Draw a circle with a diamond inside.'};
  const radius=p=>Math.hypot((p.x-100)/100,(p.y-100)/100);
  const outer=points.filter(p=>radius(p)>.87),inner=points.filter(p=>radius(p)<.84);
  const sectors=new Set(outer.map(p=>(Math.floor((Math.atan2(p.y-100,p.x-100)+Math.PI)/Math.PI*4)+8)%8));
  const bounds=drawingBounds([inner]);
  if(sectors.size<7||!bounds||bounds.right-bounds.left<40||bounds.bottom-bounds.top<40)return {valid:false,reason:'Draw an enclosing circle and a centered diamond.'};
  const cx=(bounds.left+bounds.right)/2,cy=(bounds.top+bounds.bottom)/2;
  const rx=(bounds.right-bounds.left)/2,ry=(bounds.bottom-bounds.top)/2;
  const error=inner.reduce((sum,p)=>sum+Math.abs(Math.abs(p.x-cx)/rx+Math.abs(p.y-cy)/ry-1),0)/inner.length;
  if(Math.abs(cx-100)>25||Math.abs(cy-100)>25||error>.23)return {valid:false,reason:'Draw a diamond outline inside the circle.'};
  const accuracy=drawingAccuracy(strokes,luminousNovaReferenceStrokes());
  if(accuracy<luminousNovaSkillSettings.patternMinimumAccuracy)return {valid:false,reason:'Complete the circle and diamond.'};
  const components=[];
  for(const [name,ink] of [['circle',outer],['diamond',inner]]) {
    if(!isCurrent())return {valid:false,cancelled:true};
    try{components.push({name,predictions:await recognizer?.recognize(drawingModelImage([ink]))});}catch{}
  }
  if(!isCurrent())return {valid:false,cancelled:true};
  return {valid:true,skillId:'luminous-nova-aura',label:'Luminous Nova',score:accuracy,accuracy,damageMultiplier:1,components};
}

/** Circle enclosing a pointed, asymmetric flame with a rounded lower body. */
export function molotovReferenceStrokes(){return [Array.from({length:97},(_,i)=>({x:100+90*Math.cos(i/96*Math.PI*2),y:100+90*Math.sin(i/96*Math.PI*2)})),[[100,43],[104,77],[119,65],[123,88],[139,108],[140,125],[132,143],[117,155],[98,160],[80,153],[66,140],[61,123],[64,106],[76,84],[79,106],[90,86],[100,43]].map(([x,y])=>({x,y}))];}
export function recognizeMolotovPattern(strokes,isCurrent=()=>true){
 if(!isCurrent())return {valid:false,cancelled:true};
 const normalized=normalizeSkillStrokes(strokes),inner=normalized.flat().filter(p=>Math.hypot(p.x-100,p.y-100)<72),bounds=drawingBounds([inner]);
 const accuracy=drawingAccuracy(strokes,molotovReferenceStrokes()),diamondAccuracy=drawingAccuracy(strokes,luminousNovaReferenceStrokes());
 const valid=Boolean(bounds&&bounds.right-bounds.left>=40&&bounds.bottom-bounds.top>=65&&accuracy>=.7&&accuracy>diamondAccuracy+.025);
 return {valid,skillId:'molotov-ex',label:'ARSON!',score:accuracy,accuracy,matchAccuracy:accuracy,damageMultiplier:1,reason:valid?undefined:'Draw a circle with a fire symbol inside.'};
}

/** Diagonal L-shaped outline matching the supplied casting-symbol reference. */
export function skilledThrowReferenceStrokes(){return [[[95,18],[144,58],[103,110],[151,151],[112,194],[10,119],[95,18]].map(([x,y])=>({x,y}))];}
export function recognizeSkilledThrowPattern(strokes,isCurrent=()=>true){
 if(!isCurrent())return {valid:false,cancelled:true};
 const accuracy=drawingAccuracy(strokes,skilledThrowReferenceStrokes());
 const valid=accuracy>=.72;
 return {valid,skillId:'skilled-throw',label:'Skilled Throw',score:accuracy,accuracy,matchAccuracy:accuracy,damageMultiplier:1,reason:valid?undefined:'Draw the diagonal L-shaped outline.'};
}

/** Circle enclosing an upright plus sign. */
export function strictRulesReferenceStrokes(){return [Array.from({length:97},(_,i)=>({x:100+90*Math.cos(i/96*Math.PI*2),y:100+90*Math.sin(i/96*Math.PI*2)})),[{x:55,y:100},{x:145,y:100}],[{x:100,y:55},{x:100,y:145}]];}
export function recognizeStrictRulesPattern(strokes,isCurrent=()=>true){
 if(!isCurrent())return {valid:false,cancelled:true};
 const normalized=normalizeSkillStrokes(strokes),points=normalized.flat(),accuracy=drawingAccuracy(strokes,strictRulesReferenceStrokes());
 const sectors=new Set(points.filter(p=>Math.hypot(p.x-100,p.y-100)>82).map(p=>Math.floor((Math.atan2(p.y-100,p.x-100)+Math.PI)/(Math.PI/4))%8));
 let horizontal=false,vertical=false;
 for(const original of normalized){const stride=Math.max(1,Math.ceil(original.length/64)),stroke=original.filter((_,i)=>i%stride===0||i===original.length-1);for(let i=0;i<stroke.length;i++){
  const a=stroke[i];if(Math.hypot(a.x-100,a.y-100)>80)continue;
  for(let j=i+1;j<stroke.length;j++){const b=stroke[j],dx=b.x-a.x,dy=b.y-a.y,length2=dx*dx+dy*dy;if(length2<900)continue;if(Math.hypot(b.x-100,b.y-100)>80)continue;
   let straight=true;for(let k=i+1;k<j;k++)if(Math.abs((stroke[k].x-a.x)*dy-(stroke[k].y-a.y)*dx)/Math.sqrt(length2)>10){straight=false;break;}if(!straight)continue;
   const t=Math.max(0,Math.min(1,((100-a.x)*dx+(100-a.y)*dy)/length2));if(Math.hypot(a.x+dx*t-100,a.y+dy*t-100)>35)continue;
   if(Math.abs(dx)>Math.abs(dy)*1.3)horizontal=true;if(Math.abs(dy)>Math.abs(dx)*1.3)vertical=true;
  }
 }
 }
 const valid=Boolean(sectors.size>=7&&horizontal&&vertical&&accuracy>=.6);
 return {valid,skillId:'strict-rules',label:'Strict Rules',score:accuracy,accuracy,matchAccuracy:accuracy,damageMultiplier:1,reason:valid?undefined:'Draw a circle with a + sign inside.'};
}

/** Upward arrow above a water droplet. */
export function splashReferenceStrokes(){return [[{x:100,y:68},{x:100,y:18}],[{x:75,y:43},{x:100,y:18},{x:125,y:43}],[[100,88],[123,117],[140,144],[143,160],[137,178],[122,190],[100,194],[78,190],[63,178],[57,160],[60,144],[77,117],[100,88]].map(([x,y])=>({x,y}))];}
export function recognizeSplashPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const normalized=normalizeSkillStrokes(strokes),upper=normalized.map(s=>s.filter(p=>p.y<65)).filter(s=>s.length),lower=normalized.map(s=>s.filter(p=>p.y>72)).filter(s=>s.length),top=drawingBounds(upper),drop=drawingBounds(lower),accuracy=drawingAccuracy(strokes,splashReferenceStrokes());const valid=Boolean(top&&drop&&top.bottom-top.top>=40&&top.right-top.left>=35&&drop.bottom-drop.top>=80&&accuracy>=.72);return {valid,skillId:'splash-ex',label:'Water Fight!',score:accuracy,accuracy,matchAccuracy:accuracy,damageMultiplier:1,reason:valid?undefined:'Draw a water droplet with an upward arrow above it.'};}

/** Saturn: a round planet overlaid with a wider, shallow closed ring. */
export function orbitalCompassReferenceStrokes(){return [Array.from({length:65},(_,i)=>({x:100+55*Math.cos(i*Math.PI/32),y:100+55*Math.sin(i*Math.PI/32)})),Array.from({length:65},(_,i)=>({x:100+94*Math.cos(i*Math.PI/32),y:100+25*Math.sin(i*Math.PI/32)}))];}
export function recognizeOrbitalCompassPattern(strokes,isCurrent=()=>true){
 if(!isCurrent())return {valid:false,cancelled:true};
 const shapes=strokes.filter(s=>s.length>=8).map(s=>{const b=drawingBounds([s]),w=b.right-b.left,h=b.bottom-b.top;return {w,h,x:(b.left+b.right)/2,y:(b.top+b.bottom)/2,closed:Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)<Math.max(w,h)*.3&&s.reduce((sum,p)=>sum+Math.abs(Math.hypot((p.x-(b.left+b.right)/2)/(w/2||1),(p.y-(b.top+b.bottom)/2)/(h/2||1))-1),0)/s.length<.12};});
 const valid=shapes.some(p=>p.closed&&p.w/p.h>.65&&p.w/p.h<1.45&&shapes.some(r=>r!==p&&r.closed&&r.w>p.w*1.3&&((r.h<p.h*.8&&r.h>p.h*.15)||(r.h>p.h*1.3&&r.w/r.h>.65&&r.w/r.h<1.45))&&Math.hypot(r.x-p.x,r.y-p.y)<p.w*.35));
 const accuracy=drawingAccuracy(strokes,orbitalCompassReferenceStrokes());
 return {valid,skillId:'orbital-compass-ex',label:'This Direction?',score:accuracy,accuracy,matchAccuracy:accuracy,damageMultiplier:1,reason:valid?undefined:'Draw a circle with an oval ring like Saturn.'};
}

export function bayonetChargeReferenceStrokes(){return [[100,20],[45,110],[155,110]].flatMap(([x,y])=>[[{x,y:y+60},{x,y}],[{x:x-22,y:y+22},{x,y},{x:x+22,y:y+22}]]);}
/** Validate each arrow locally so varying shaft lengths do not spoil whole-image similarity. */
export function recognizeBayonetChargePattern(strokes,isCurrent=()=>true){
 if(!isCurrent())return {valid:false,cancelled:true};
 const normalized=normalizeSkillStrokes(strokes),groups=[[],[],[]];
 for(const stroke of normalized){const b=drawingBounds([stroke]);if(!b)continue;const cx=(b.left+b.right)/2;groups[cx<65?1:cx>135?2:0].push(stroke);}
 function arrow(group){
  const b=drawingBounds(group);if(!b)return null;const w=b.right-b.left,h=b.bottom-b.top;if(w<18||h<35||h<w*.85)return null;
  const points=[];for(const stroke of group){for(let i=1;i<stroke.length;i++){const a=stroke[i-1],z=stroke[i],n=Math.max(1,Math.ceil(Math.hypot(z.x-a.x,z.y-a.y)/3));for(let j=0;j<=n;j++)points.push({x:a.x+(z.x-a.x)*j/n,y:a.y+(z.y-a.y)*j/n});}}
  const cx=(b.left+b.right)/2,tip=points.filter(p=>p.y<=b.top+h*.08&&Math.abs(p.x-cx)<w*.3).sort((a,b)=>a.y-b.y)[0];
  if(!tip)return null;
  const wing=p=>p.y>b.top+h*.08&&p.y<b.top+h*.52;
  const left=points.some(p=>wing(p)&&p.x<tip.x-w*.25),right=points.some(p=>wing(p)&&p.x>tip.x+w*.25);
  const shaft=points.some(p=>p.y>b.top+h*.85&&Math.abs(p.x-tip.x)<w*.4);
  return left&&right&&shaft?{x:tip.x,y:tip.y}:null;
 }
 const [top,left,right]=groups.map(arrow),geometry=Boolean(top&&left&&right&&top.y+20<Math.min(left.y,right.y)&&left.x+25<top.x&&top.x+25<right.x&&Math.abs(left.y-right.y)<65);
 const accuracy=drawingAccuracy(strokes,bayonetChargeReferenceStrokes()),valid=geometry;
 return {valid,skillId:'bayonet-charge',label:'Charge!',score:accuracy,accuracy,matchAccuracy:geometry?Math.max(.8,accuracy):accuracy,damageMultiplier:1,reason:valid?undefined:'Draw 3 upward arrows in a triangle.'};
}

/** Mouse-drawing safety: bounded jitter tolerance, component coverage and global rivals.
 * Always compare against every symbol, including unavailable/cooling-down skills.
 * AI predictions cannot override this decision or pick a substitute skill.
 */
let bufferedSkillCatalog;
function skillDrawingCatalog(){
 if(bufferedSkillCatalog)return bufferedSkillCatalog;
 const ultimate=()=>typeof decagrammatonReferenceStrokes==='function'?decagrammatonReferenceStrokes():[[[40,40],[160,40],[160,160],[40,160],[40,40]],[[100,15],[185,100],[100,185],[15,100],[100,15]]].map(s=>s.map(([x,y])=>({x,y})));
 const definitions=[
  [['plana-umbrella'],'plana-umbrella-launch','Plana: Umbrella Launch',planaReferenceStrokes,strokes=>segmentPlanaPattern(strokes).valid,true],
  [['aris-laser'],'supernova-beam','Supernova',supernovaReferenceStrokes,null,true],
  [['luminous-nova'],'luminous-nova-aura','Luminous Nova',luminousNovaReferenceStrokes],
  [['princess-key','decagrammaton'],'princess-key-ex','The Princess and the Key',princessKeyReferenceStrokes,linkedFrameEvidence,true],
  [['decagrammaton-ultimate'],'decagrammaton-ultimate','Activate Protocol SUPERNOVA',ultimate],
  [['molotov-cocktail'],'molotov-ex','ARSON!',molotovReferenceStrokes,strokes=>recognizeMolotovPattern(strokes).valid],
  [['throwing-cards'],'skilled-throw','Skilled Throw',skilledThrowReferenceStrokes],
  [['student-handbook'],'strict-rules','Strict Rules',strictRulesReferenceStrokes,strokes=>recognizeStrictRulesPattern(strokes).valid],
  [['water-dousing'],'splash-ex','Water Fight!',splashReferenceStrokes],
  [['orbital-compass'],'orbital-compass-ex','This Direction?',orbitalCompassReferenceStrokes,strokes=>recognizeOrbitalCompassPattern(strokes).valid],
  [['time-to-surf'],'riding-waves','Riding Waves',ridingWavesReferenceStrokes],
  [['serve'],'return-this','Return This!',returnThisReferenceStrokes,strokes=>returnThisAxes(strokes).size===4&&recognizeStrictRulesPattern(strokes).valid],
  [['bean-bag-bomb'],'nuclear-bean-bag','Nuclear Bean Bag',nuclearBeanReferenceStrokes],
  [['saint-predator'],'holy-resonance','Holy Resonance',holyResonanceReferenceStrokes,holyMissileEvidence],
  [['cheering-balloons'],'boundy-bloons','Boundy Bloons',boundyBloonsReferenceStrokes,nestedCircleEvidence],
  [['moustache-medal'],'prst-honars','PRST Honars',prstHonarsReferenceStrokes],
  [['bad-cooking'],'bad-cooking-ex','You really are bad at cooking',badCookingReferenceStrokes,knifeEvidence],
  [['maid-force'],'squeeky-clean','Squeeky Clean',squeekyCleanReferenceStrokes],
  [['wakamo-bayonet'],'bayonet-charge','Charge!',bayonetChargeReferenceStrokes,strokes=>recognizeBayonetChargePattern(strokes).valid],
  [['mustache-wall'],'mustache-wall-ex','Mustache Wall',mustacheWallReferenceStrokes,mustacheWallEvidence],
  [['true-infinite-student-handbooks'],'follow-school-rules','Follow the School Rules!',schoolRulesReferenceStrokes,schoolRulesEvidence],
  [['red-winter-maids'],'soviet-cleanliness','Soviet Cleanliness',sovietCleanlinessReferenceStrokes,sovietCleanlinessEvidence],
  [['actually-a-bomb'],'nuclear-armageddon','Nuclear Armageddon',nuclearArmageddonReferenceStrokes,nuclearArmageddonEvidence],
  [['destroyer-of-taste'],'taste-ex','Its... something alright...',tasteReferenceStrokes,tasteSkullEvidence],
  [['seaside-chaos'],'whats-surfing','Whats Surfing',whatsSurfingReferenceStrokes,whatsSurfingEvidence],
  [['koyuki-ball'],'koyuki-ex','KOYUKI!',koyukiReferenceStrokes,koyukiSmileEvidence],
  [['one-hundred-ghost-tales'],'fox-wraith',"Fox's wraith",foxWraithReferenceStrokes,foxPetalEvidence],
  [['elite-cooking'],'taste-my-cooking','TASTE MY COOKING!',eliteCookingReferenceStrokes,eliteBucketEvidence],
  [['actually-good-cooking'],'curry-for-all','Curry for All',curryReferenceStrokes,curryEvidence],
  [['flattening-mustache'],'glory-to-mustaches','Glory to Mustaches',gloryMustachesReferenceStrokes,boxedMushroomEvidence],
  [['winter-season'],'cascade-of-winter','Cascade of Winter',cascadeWinterReferenceStrokes,cascadeWinterEvidence],
  [['sea-shells'],'sea-shells-ex','She sells seashells by the seashore.',seaShellsReferenceStrokes,seaShellsEvidence],
  [['shell-core'],'shell-core-ex',"The shells she sells are seashells, I'm sure.",shellCoreReferenceStrokes,shellCoreEvidence],
  [['pipe-bomb'],'pipe-bomb-ex','I mailed you a pipe bomb',pipeBombReferenceStrokes,pipeBombEvidence],
  [['broken-regulations'],'criminal-regulations','Criminal Regulations',criminalRegulationsReferenceStrokes,criminalRegulationsEvidence],
  [['armed-supernova'],'abi-eshuh-ex','Supernova for Abi-Eshuh',abiEshuhReferenceStrokes,abiEshuhEvidence],
  [['supercharged-bayonet'],'thunder-spell-ex','I cast Thunder Spell!',thunderSpellReferenceStrokes,thunderSpellEvidence],
  [['senseis-fury'],'senseis-fury-ex','It was supposed to be my win!',senseisFuryReferenceStrokes,senseisFuryEvidence],
  [['cleaning-and-clearing'],'pure-cleaniness','Pure Cleaniness',pureCleaninessReferenceStrokes,pureCleaninessEvidence],
  [['multi-launch-rocket-system'],'icbm','ICBM',icbmReferenceStrokes,icbmEvidence],
  [['snow-queen-nagusa'],'nagoos','Nagoos',nagoosReferenceStrokes,nagoosEvidence],
  [['frosted-beach'],'last-winter','Last Winter',lastWinterReferenceStrokes,lastWinterEvidence],
  [['cheerleading-practice'],'one-two-ex','One, Two! One two three four!',oneTwoReferenceStrokes,oneTwoEvidence],
  [['summer-vacation'],'hot-sunny-day','Hot sunny day',hotSunnyDayReferenceStrokes,hotSunnyDayEvidence],
  [['spiked-serve'],'critical-hit-ex','Critical Hit!',criticalHitReferenceStrokes,criticalHitEvidence],
  [['ace-of-spades'],'slight-of-hand','Slight of Hand',slightHandReferenceStrokes,slightHandEvidence]
 ];
 bufferedSkillCatalog=definitions.map(([ids,skillId,label,reference,geometry,scaled])=>{const strokes=normalizeSkillStrokes(reference());const entry={ids,skillId,label,reference,geometry,scaled,parts:strokes.map(s=>sampleBufferedInk([s],24)),points:sampleBufferedInk(strokes,160)};if(skillId==='riding-waves')entry.alternatives=[1,2,3].flatMap(cycles=>[-1,1].map(phase=>{const wave=normalizeSkillStrokes(ridingWavesReferenceStrokes(cycles,phase));return {parts:wave.map(s=>sampleBufferedInk([s],24)),points:sampleBufferedInk(wave,160)};}));return entry;});
 return bufferedSkillCatalog;
}
function sampleBufferedInk(strokes,budget=160){
 const segments=[];let total=0;
 for(const stroke of strokes)for(let i=1;i<stroke.length;i++){const a=stroke[i-1],b=stroke[i],length=Math.hypot(b.x-a.x,b.y-a.y);if(length){segments.push({a,b,length});total+=length;}}
 if(!total)return [];
 const points=[];let segment=0,offset=0;
 for(let i=0;i<budget;i++){const distance=total*(i+.5)/budget;while(segment<segments.length-1&&offset+segments[segment].length<distance){offset+=segments[segment++].length;}const {a,b,length}=segments[segment],t=(distance-offset)/length;points.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});}return points;
}
function bufferedNearest(point,cloud){let best=Infinity;for(const other of cloud){const d=(point.x-other.x)**2+(point.y-other.y)**2;if(d<best)best=d;}return Math.sqrt(best);}
function bufferedInkMetrics(actual,entry){
 const forward=actual.map(p=>bufferedNearest(p,entry.points)),back=entry.points.map(p=>bufferedNearest(p,actual));
 // Four normalized pixels of free jitter; both directions must cover the whole symbol.
 const mean=values=>values.reduce((sum,d)=>sum+Math.max(0,d-4),0)/values.length;
 const score=Math.max(0,1-(mean(forward)+mean(back))/2/24);
 const coverage=entry.parts.every(part=>part.filter(p=>bufferedNearest(p,actual)<=18).length/part.length>=.7);
 const extra=forward.filter(d=>d>20).length/forward.length;
 return {score,coverage,extra};
}
const bufferedDrawingDecisions=new Map();
export function analyzeSkillDrawing(strokes){
 const key=JSON.stringify(strokes.map(s=>s.map(p=>[Math.round(p.x*100),Math.round(p.y*100)])));
 if(bufferedDrawingDecisions.has(key))return bufferedDrawingDecisions.get(key);
 const result=evaluateSkillDrawing(strokes);bufferedDrawingDecisions.set(key,result);
 if(bufferedDrawingDecisions.size>8)bufferedDrawingDecisions.delete(bufferedDrawingDecisions.keys().next().value);
 return result;
}
function bufferedFrameSignature(strokes){
 let axis=0,diagonal=0,closed=0,openWaves=0;
 for(const stroke of strokes){const b=drawingBounds([stroke]);if(!b||stroke.length<4)continue;const w=b.right-b.left,h=b.bottom-b.top;if(w<25||h<15)continue;
  if(Math.hypot(stroke[0].x-stroke.at(-1).x,stroke[0].y-stroke.at(-1).y)>Math.hypot(w,h)*.3){
   if(w>h*.9&&Math.abs(stroke[0].x-stroke.at(-1).x)>w*.7){const points=sampleBufferedInk([stroke],24);let sign=0,turns=0;for(let i=1;i<points.length;i++){const dy=points[i].y-points[i-1].y;if(Math.abs(dy)<h*.025)continue;const next=Math.sign(dy);if(sign&&sign!==next)turns++;sign=next;}if(turns>=2)openWaves++;}continue;
  }
  if(h<25)continue;
  const points=sampleBufferedInk([stroke],24);let total=0,aligned=0;for(let i=1;i<points.length;i++){const dx=Math.abs(points[i].x-points[i-1].x),dy=Math.abs(points[i].y-points[i-1].y),length=Math.hypot(dx,dy);total+=length;if(Math.min(dx,dy)<Math.max(dx,dy)*.45)aligned+=length;}
  const ratio=aligned/Math.max(1,total);closed++;if(ratio>.7)axis++;if(ratio<.25)diagonal++;
 }return {axis,diagonal,closed,openWaves};
}
function evaluateSkillDrawing(strokes){
 const fail=reason=>({valid:false,reason});
 if(!drawingBounds(strokes))return fail('Draw a complete skill symbol.');
 const normalized=normalizeSkillStrokes(strokes),clean=normalized.filter(s=>sampleBufferedInk([s],8).length&&s.reduce((sum,p,i)=>sum+(i?Math.hypot(p.x-s[i-1].x,p.y-s[i-1].y):0),0)>5);
 if(!clean.length)return fail('Draw a complete skill symbol.');
 const base=sampleBufferedInk(clean,160),catalog=skillDrawingCatalog(),frames=bufferedFrameSignature(clean),crossAxes=returnThisAxes(clean),schoolRules=schoolRulesEvidence(clean),whatsSurfing=whatsSurfingEvidence(clean),partialSurfing=whatsSurfingEvidence(clean,2);
 const variants=[-15,-10,-5,0,5,10,15].map(degrees=>{const angle=degrees*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);return base.map(p=>({x:100+(p.x-100)*c-(p.y-100)*s,y:100+(p.x-100)*s+(p.y-100)*c}));});
 const ranked=catalog.map(entry=>{
  let best={score:0,coverage:false,extra:1},complete=null,votes=0;
  for(const actual of variants){const metric=(entry.alternatives||[entry]).map(reference=>bufferedInkMetrics(actual,reference)).sort((a,b)=>b.score-a.score)[0];if(metric.score>best.score)best=metric;if(metric.coverage&&metric.extra<=.2&&metric.score>=.7){votes++;if(!complete||metric.score>complete.score)complete=metric;}}
  best=complete||best;
  const geometry=Boolean(entry.geometry?.(clean));
  return {...entry,...best,geometry,votes,signature:entry.skillId==='senseis-fury-ex'?senseisFuryEvidence(clean):entry.skillId==='pure-cleaniness'?pureCleaninessEvidence(clean):entry.skillId==='icbm'?icbmEvidence(clean):entry.skillId==='nagoos'?nagoosEvidence(clean):entry.skillId==='last-winter'?lastWinterEvidence(clean):entry.skillId==='one-two-ex'?oneTwoEvidence(clean):entry.skillId==='hot-sunny-day'?hotSunnyDayEvidence(clean):entry.skillId==='critical-hit-ex'?criticalHitEvidence(clean):entry.skillId==='slight-of-hand'?slightHandEvidence(clean):entry.skillId==='thunder-spell-ex'?thunderSpellEvidence(clean):entry.skillId==='abi-eshuh-ex'?abiEshuhEvidence(clean):entry.skillId==='criminal-regulations'?criminalRegulationsEvidence(clean):entry.skillId==='pipe-bomb-ex'?!senseisFuryEvidence(clean)&&pipeBombEvidence(clean):entry.skillId==='shell-core-ex'?shellCoreEvidence(clean):entry.skillId==='sea-shells-ex'?seaShellsEvidence(clean):entry.skillId==='cascade-of-winter'?cascadeWinterEvidence(clean):entry.skillId==='glory-to-mustaches'?boxedMushroomEvidence(clean):entry.skillId==='curry-for-all'?curryEvidence(clean):entry.skillId==='taste-my-cooking'?eliteBucketEvidence(clean):entry.skillId==='fox-wraith'?foxPetalEvidence(clean):entry.skillId==='koyuki-ex'?koyukiSmileEvidence(clean):entry.skillId==='whats-surfing'?whatsSurfing:entry.skillId==='taste-ex'?tasteSkullEvidence(clean):entry.skillId==='nuclear-armageddon'?nuclearArmageddonEvidence(clean):entry.skillId==='soviet-cleanliness'?sovietCleanlinessEvidence(clean):entry.skillId==='follow-school-rules'?schoolRules:entry.skillId==='luminous-nova-aura'?innerDiamondEvidence(clean):entry.skillId==='strict-rules'?!icbmEvidence(clean)&&!nestedCircleEvidence(clean,2)&&!crossAxes.has(1)&&!crossAxes.has(3):entry.skillId==='return-this'?crossAxes.size===4&&!segmentPlanaPattern(clean).valid:entry.skillId==='riding-waves'?frames.closed===0&&clean.length<=2:entry.skillId==='orbital-compass-ex'?!partialSurfing&&!schoolRules&&frames.openWaves===0&&frames.closed<=2:entry.skillId==='boundy-bloons'?!whatsSurfing&&nestedCircleEvidence(clean):entry.skillId==='bayonet-charge'?frames.closed===0:entry.skillId==='princess-key-ex'?frames.diagonal===0:entry.skillId==='decagrammaton-ultimate'?frames.closed<=2:true,confidence:entry.skillId==='senseis-fury-ex'&&senseisFuryEvidence(clean)?1.22:entry.skillId==='pure-cleaniness'&&pureCleaninessEvidence(clean)?1.22:entry.skillId==='icbm'&&icbmEvidence(clean)?1.22:entry.skillId==='nagoos'&&nagoosEvidence(clean)?1.22:entry.skillId==='last-winter'&&lastWinterEvidence(clean)?1.22:entry.skillId==='one-two-ex'&&oneTwoEvidence(clean)?1.22:entry.skillId==='hot-sunny-day'&&hotSunnyDayEvidence(clean)?1.2:entry.skillId==='critical-hit-ex'&&criticalHitEvidence(clean)?1.18:entry.skillId==='slight-of-hand'&&slightHandEvidence(clean)?1.15:entry.skillId==='thunder-spell-ex'&&thunderSpellEvidence(clean)?1.13:entry.skillId==='abi-eshuh-ex'&&abiEshuhEvidence(clean)?1.15:entry.skillId==='criminal-regulations'&&criminalRegulationsEvidence(clean)?1.15:entry.skillId==='pipe-bomb-ex'&&pipeBombEvidence(clean)?1.14:entry.skillId==='shell-core-ex'&&shellCoreEvidence(clean)?1.13:entry.skillId==='sea-shells-ex'&&seaShellsEvidence(clean)?1.13:entry.skillId==='cascade-of-winter'&&cascadeWinterEvidence(clean)?1.13:entry.skillId==='glory-to-mustaches'&&boxedMushroomEvidence(clean)?1.12:entry.skillId==='whats-surfing'&&whatsSurfing?1.15:entry.skillId==='follow-school-rules'&&schoolRules?1.08:entry.skillId==='bad-cooking-ex'&&geometry?1.08:entry.skillId==='orbital-compass-ex'&&!partialSurfing&&!schoolRules&&nestedCircleEvidence(clean,2)?1.08:best.score+(geometry ? ((entry.skillId==='princess-key-ex'&&frames.diagonal===0)||(entry.skillId==='orbital-compass-ex'&&nestedCircleEvidence(clean,2)) ? .2 : .06) : 0)};
 }).sort((a,b)=>b.confidence-a.confidence);
 const winner=ranked[0],rival=ranked.find((entry,index)=>index>0&&entry.signature)||{confidence:0};
 // Independent shape evidence can rescue unusual proportions, but never a close rival.
 const qualified=winner.signature&&((winner.coverage&&winner.extra<=.2&&winner.score>=.75&&winner.votes>=2)||(winner.geometry&&winner.score>=.45));
 if(!qualified)return {...fail('The symbol is incomplete or too unclear. Please try again.'),recognitionChecks:{candidate:winner.label,score:winner.score,coverage:winner.coverage,extra:winner.extra,votes:winner.votes}};
 if(winner.confidence-rival.confidence<.07)return fail('Drawing matches more than one skill. Please try again. No cooldown applied.');
 // Refuse a rescue if another complete symbol also has independent structural evidence.
 if(ranked.some(other=>other!==winner&&other.signature&&other.geometry&&other.coverage&&other.score>=winner.score-.07))return fail('Drawing is ambiguous. Please try again. No cooldown applied.');
 const accuracy=drawingAccuracy(strokes,winner.reference());
 return {valid:true,ids:winner.ids,skillId:winner.skillId,label:winner.label,accuracy,score:winner.score,matchAccuracy:winner.confidence,damageMultiplier:winner.scaled?skillDamageMultiplier(accuracy):1,components:[],recognitionChecks:{coverage:winner.coverage,geometry:winner.geometry,votes:winner.votes,margin:winner.confidence-rival.confidence}};
}

export function ridingWavesReferenceStrokes(cycles=2,phase=1){return [Array.from({length:97},(_,i)=>({x:10+180*i/96,y:100-40*phase*Math.sin(i/96*Math.PI*2*cycles)}))];}
export function recognizeRidingWavesPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const decision=analyzeSkillDrawing(strokes);return decision.skillId==='riding-waves'?decision:{valid:false,reason:'Draw a flowing wave pattern.'};}

export function returnThisReferenceStrokes(){return [strictRulesReferenceStrokes()[0],[{x:55,y:100},{x:145,y:100}],[{x:100,y:55},{x:100,y:145}],[{x:63,y:63},{x:137,y:137}],[{x:137,y:63},{x:63,y:137}]];}
/** Straight opposing strokes through the center distinguish plus, X, and all eight spokes. */
function returnThisAxes(strokes){
 const axes=new Set();for(const original of normalizeSkillStrokes(strokes)){const points=sampleBufferedInk([original],32);for(let i=0;i<points.length;i++){const a=points[i];if(Math.hypot(a.x-100,a.y-100)>78)continue;for(let j=i+1;j<points.length;j++){const b=points[j],dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy);if(length<45||Math.hypot(b.x-100,b.y-100)>78||((a.x-100)*(b.x-100)+(a.y-100)*(b.y-100))>=0)continue;const t=((100-a.x)*dx+(100-a.y)*dy)/(length*length);if(t<.15||t>.85||Math.hypot(a.x+dx*t-100,a.y+dy*t-100)>14)continue;let straight=true;for(let k=i+1;k<j;k++)if(Math.abs((points[k].x-a.x)*dy-(points[k].y-a.y)*dx)/length>10){straight=false;break;}if(straight)axes.add((Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%4);}}}return axes;
}
export function recognizeReturnThisPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const decision=analyzeSkillDrawing(strokes);return decision.skillId==='return-this'?decision:{valid:false,reason:'Draw a circle enclosing an overlaid X and +.'};}

export function nuclearBeanReferenceStrokes(){return [[[{x:20,y:95},...Array.from({length:33},(_,i)=>({x:100-80*Math.cos(i/32*Math.PI),y:95-65*Math.sin(i/32*Math.PI)})),{x:20,y:95}]],[[{x:75,y:95},{x:75,y:175},{x:125,y:175},{x:125,y:95},{x:75,y:95}]]].flat();}
export function recognizeNuclearBeanPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const decision=analyzeSkillDrawing(strokes);return decision.skillId==='nuclear-bean-bag'?decision:{valid:false,reason:'Draw a mushroom cap and stem.'};}

export function holyResonanceReferenceStrokes(){return [[[95,12],[55,45],[60,140],[25,145],[25,185],[175,185],[175,135],[140,135],[140,50],[105,12]].map(([x,y])=>({x,y}))];}
export function recognizeHolyResonancePattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const decision=analyzeSkillDrawing(strokes);return decision.skillId==='holy-resonance'?decision:{valid:false,reason:'Draw an upward-pointing missile.'};}

function holyMissileEvidence(strokes){
 const normalized=normalizeSkillStrokes(strokes);
 if(!normalized.some(s=>{const b=drawingBounds([s]);return b&&b.bottom-b.top>150&&Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)<55;}))return false;
 const points=sampleBufferedInk(normalized,160),tip=points.filter(p=>p.y<15&&p.x>60&&p.x<140).sort((a,b)=>a.y-b.y)[0];if(!tip)return false;
 const middle=drawingBounds([points.filter(p=>p.y>55&&p.y<125)]);if(!middle||middle.right-middle.left>155||middle.right-middle.left<40)return false;
 const nose=points.filter(p=>p.y>tip.y+15&&p.y<tip.y+75),fins=points.filter(p=>p.y>145);
 return nose.some(p=>p.x<tip.x-12)&&nose.some(p=>p.x>tip.x+12)&&fins.some(p=>p.x<55)&&fins.some(p=>p.x>145);
}

export function boundyBloonsReferenceStrokes(){return [90,60,30].map(radius=>Array.from({length:65},(_,i)=>({x:100+radius*Math.cos(i*Math.PI/32),y:100+radius*Math.sin(i*Math.PI/32)})));}
function nestedCircleEvidence(strokes,count=3){const loops=normalizeSkillStrokes(strokes).filter(s=>s.length>=6).map(s=>{const b=drawingBounds([s]);if(!b)return null;const w=b.right-b.left,h=b.bottom-b.top,cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2;if(w<25||h<25||w/h<.65||w/h>1.55||Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>Math.hypot(w,h)*.3)return null;const points=sampleBufferedInk([s],48),error=points.reduce((sum,p)=>sum+Math.abs(Math.hypot((p.x-cx)/(w/2),(p.y-cy)/(h/2))-1),0)/points.length;return error<.14?{...b,w,h,cx,cy}:null;}).filter(Boolean).sort((a,b)=>b.w*b.h-a.w*a.h);if(loops.length!==count)return false;return loops.every((loop,i)=>!i||(loop.w<loops[i-1].w*.88&&loop.h<loops[i-1].h*.88&&loop.left>loops[i-1].left-5&&loop.right<loops[i-1].right+5&&loop.top>loops[i-1].top-5&&loop.bottom<loops[i-1].bottom+5));}
export function recognizeBoundyBloonsPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const decision=analyzeSkillDrawing(strokes);return decision.skillId==='boundy-bloons'?decision:{valid:false,reason:'Draw 3 circles nested inside each other.'};}

function innerDiamondEvidence(strokes){const points=sampleBufferedInk(normalizeSkillStrokes(strokes),200).filter(p=>Math.hypot(p.x-100,p.y-100)<78),b=drawingBounds([points]);if(!b||b.right-b.left<35||b.bottom-b.top<35)return false;const cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2,rx=(b.right-b.left)/2,ry=(b.bottom-b.top)/2;if(Math.abs(cx-100)>28||Math.abs(cy-100)>28)return false;const error=points.reduce((sum,p)=>sum+Math.abs(Math.abs(p.x-cx)/rx+Math.abs(p.y-cy)/ry-1),0)/points.length;return error<.22;}

export function prstHonarsReferenceStrokes(){return [[[25,25],[100,10],[175,25],[170,100],[145,150],[100,190],[55,150],[30,100],[25,25]].map(([x,y])=>({x,y}))];}
export function recognizePrstHonarsPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const decision=analyzeSkillDrawing(strokes);return decision.skillId==='prst-honars'?decision:{valid:false,reason:'Draw a shield outline.'};}

export function badCookingReferenceStrokes(){return [[[80,30],[190,30],[190,150],[80,150],[80,30]],[[80,30],[10,15],[10,70],[80,70],[80,30]]].map(s=>s.map(([x,y])=>({x,y})));}
export function recognizeBadCookingPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const decision=analyzeSkillDrawing(strokes);return decision.skillId==='bad-cooking-ex'?decision:{valid:false,reason:'Draw a rectangular cleaver blade with a small handle to its left.'};}

function knifeEvidence(strokes){const clean=normalizeSkillStrokes(strokes);if(clean.length!==2)return false;const boxes=clean.map(stroke=>{const b=drawingBounds([stroke]);if(!b||Math.hypot(stroke[0].x-stroke.at(-1).x,stroke[0].y-stroke.at(-1).y)>55)return null;return {...b,w:b.right-b.left,h:b.bottom-b.top};});if(boxes.some(b=>!b))return false;boxes.sort((a,b)=>b.w*b.h-a.w*a.h);const [blade,handle]=boxes;return blade.h>100&&blade.w>75&&handle.w>35&&handle.h>25&&handle.h<blade.h*.7&&handle.left<blade.left-25&&Math.abs(handle.right-blade.left)<35&&handle.top<blade.top+35&&handle.bottom<blade.bottom-35;}

export function squeekyCleanReferenceStrokes(){return [Array.from({length:6},(_,i)=>{const a=-Math.PI/2+i*4*Math.PI/5;return {x:100+90*Math.cos(a),y:100+90*Math.sin(a)};})];}
export function recognizeSqueekyCleanPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const decision=analyzeSkillDrawing(strokes);return decision.skillId==='squeeky-clean'?decision:{valid:false,reason:'Draw a five-pointed star.'};}

export function mustacheWallReferenceStrokes(){return [[ [10,20],[25,48],[52,65],[75,60],[90,40],[100,10],[115,40],[130,60],[155,65],[185,48],[200,10],[196,70],[180,125],[160,163],[135,175],[118,162],[110,145],[105,105],[95,145],[75,173],[48,185],[25,177],[14,140],[10,85],[10,20] ].map(([x,y])=>({x,y}))];}
function mustacheWallEvidence(strokes){const p=normalizeSkillStrokes(strokes).flat();return p.some(v=>v.x<85&&v.y>150)&&p.some(v=>v.x>115&&v.y>150)&&p.some(v=>v.x>85&&v.x<120&&v.y>70&&v.y<145)&&drawingAccuracy(strokes,mustacheWallReferenceStrokes())>.5;}
export function recognizeMustacheWallPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='mustache-wall-ex'?result:{valid:false,reason:'Draw a mustache outline with two lobes.'};}

export function schoolRulesReferenceStrokes(){return [[{x:45,y:10},{x:155,y:10},{x:155,y:190},{x:45,y:190},{x:45,y:10}],Array.from({length:65},(_,i)=>({x:100+35*Math.cos(i*Math.PI/32),y:100+35*Math.sin(i*Math.PI/32)}))];}
export function recognizeSchoolRulesPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='follow-school-rules'?result:{valid:false,reason:'Draw a vertical rectangle with a circle in the middle.'};}

function schoolRulesEvidence(strokes){
 if(strokes.length!==2)return false;
 const raw=normalizeSkillStrokes(strokes);let best=raw,bestError=Infinity;for(let deg=-20;deg<=20;deg+=2){const a=deg*Math.PI/180,c=Math.cos(a),t=Math.sin(a),candidate=normalizeSkillStrokes(raw.map(s=>s.map(p=>({x:(p.x-100)*c+(p.y-100)*t,y:-(p.x-100)*t+(p.y-100)*c}))));for(const line of candidate){const b=drawingBounds([line]);if(b.right-b.left<170||b.bottom-b.top<170)continue;const pts=sampleBufferedInk([line],64),error=pts.reduce((n,p)=>n+Math.min(Math.abs(p.x-b.left),Math.abs(p.x-b.right),Math.abs(p.y-b.top),Math.abs(p.y-b.bottom)),0)/pts.length;if(error<bestError){bestError=error;best=candidate;}}}const loops=best.filter(s=>s.length>=4).map(s=>({stroke:s,bounds:drawingBounds([s])}));if(loops.length!==2)return false;
 const outer=loops.find(({stroke:s,bounds:b})=>{const w=b.right-b.left,h=b.bottom-b.top;if(w<170||h<170||Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>65)return false;const points=sampleBufferedInk([s],64),edge=points.reduce((sum,p)=>sum+Math.min(Math.abs(p.x-b.left),Math.abs(p.x-b.right),Math.abs(p.y-b.top),Math.abs(p.y-b.bottom)),0)/points.length;return edge<16&&[[b.left,b.top],[b.right,b.top],[b.right,b.bottom],[b.left,b.bottom]].every(([x,y])=>points.some(p=>Math.hypot(p.x-x,p.y-y)<40));});
 if(!outer)return false;const inner=loops.find(l=>l!==outer),b=inner.bounds,s=inner.stroke,w=b.right-b.left,h=b.bottom-b.top,cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2;if(w<50||h<35||w>165||h>165||Math.hypot(cx-100,cy-100)>35||Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>Math.hypot(w,h)*.3)return false;
 const points=sampleBufferedInk([s],48);if(points.filter(p=>Math.hypot((p.x-cx)/(w/2),(p.y-cy)/(h/2))>1.25).length>3)return false;return points.reduce((sum,p)=>sum+Math.abs(Math.hypot((p.x-cx)/(w/2),(p.y-cy)/(h/2))-1),0)/points.length<.2;
}

export function sovietCleanlinessReferenceStrokes(){const circle=Array.from({length:65},(_,i)=>({x:100+95*Math.cos(i*Math.PI/32),y:100+95*Math.sin(i*Math.PI/32)}));return [circle,[{x:100,y:24},{x:166,y:138},{x:34,y:138},{x:100,y:24}],[{x:100,y:176},{x:34,y:62},{x:166,y:62},{x:100,y:176}]];}
function sovietCleanlinessEvidence(strokes){const normalized=normalizeSkillStrokes(strokes);if(normalized.length!==3)return false;const refs=sovietCleanlinessReferenceStrokes().map(s=>sampleBufferedInk(normalizeSkillStrokes([s]),96));const costs=normalized.map(s=>{const b=drawingBounds([s]);if(!b||Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>Math.hypot(b.right-b.left,b.bottom-b.top)*.3)return [1,1,1];const actual=sampleBufferedInk(normalizeSkillStrokes([s]),96);return refs.map(ref=>{let best=Infinity;for(let deg=-15;deg<=15;deg+=5){const a=deg*Math.PI/180,c=Math.cos(a),t=Math.sin(a),points=actual.map(p=>({x:100+(p.x-100)*c-(p.y-100)*t,y:100+(p.x-100)*t+(p.y-100)*c}));const metric=bufferedInkMetrics(points,{points:ref,parts:[ref]});best=Math.min(best,1-metric.score);}return best;});});return [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].some(order=>order.every((ref,i)=>costs[i][ref]<.34));}
export function recognizeSovietCleanlinessPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='soviet-cleanliness'?result:{valid:false,reason:'Draw a circle around two overlapping triangles forming a six-pointed star.'};}

export function nuclearArmageddonReferenceStrokes(){const circle=Array.from({length:33},(_,i)=>({x:100+14*Math.cos(i*Math.PI/16),y:100+14*Math.sin(i*Math.PI/16)}));return [circle,...Array.from({length:3},(_,i)=>{const mid=-Math.PI/2+i*Math.PI*2/3,start=mid-Math.PI/6,end=mid+Math.PI/6,arc=(r,a)=>({x:100+r*Math.cos(a),y:100+r*Math.sin(a)});return [...Array.from({length:13},(_,j)=>arc(85,start+(end-start)*j/12)),...Array.from({length:9},(_,j)=>arc(30,end-(end-start)*j/8)),arc(85,start)];})];}
function nuclearArmageddonEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==4)return false;const loops=lines.map(s=>{const b=drawingBounds([s]);return {s,b,area:(b.right-b.left)*(b.bottom-b.top)};}).sort((a,b)=>a.area-b.area),center=loops[0],cb=center.b,cx=(cb.left+cb.right)/2,cy=(cb.top+cb.bottom)/2;if(cb.right-cb.left>55||cb.bottom-cb.top>55||Math.hypot(cx-100,cy-100)>25||cb.right-cb.left<12||cb.bottom-cb.top<12)return false;const angles=[];for(const {s,b,area} of loops.slice(1)){if(area<center.area*2||Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>Math.hypot(b.right-b.left,b.bottom-b.top)*.4)return false;const pts=sampleBufferedInk([s],48),mx=pts.reduce((n,p)=>n+p.x,0)/pts.length,my=pts.reduce((n,p)=>n+p.y,0)/pts.length;if(Math.hypot(mx-cx,my-cy)<32)return false;angles.push((Math.atan2(my-cy,mx-cx)+Math.PI*2)%(Math.PI*2));}angles.sort((a,b)=>a-b);return angles.every((a,i)=>{const gap=((angles[(i+1)%3]-a)+Math.PI*2)%(Math.PI*2);return gap>1.35&&gap<2.85;});}
export function recognizeNuclearArmageddonPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='nuclear-armageddon'?result:{valid:false,reason:'Draw the nuclear radiation symbol: a small center circle and three surrounding lobes.'};}

export function tasteReferenceStrokes(){const eye=(cx,cy)=>Array.from({length:33},(_,i)=>({x:cx+16*Math.cos(i*Math.PI/16),y:cy+19*Math.sin(i*Math.PI/16)}));return [[{x:54,y:115},{x:31,y:113},{x:20,y:99},{x:16,y:78},{x:18,y:50},{x:30,y:34},{x:65,y:21},{x:112,y:12},{x:159,y:10},{x:175,y:20},{x:182,y:46},{x:181,y:75},{x:170,y:98},{x:158,y:107},{x:137,y:109},{x:135,y:186},{x:65,y:190},{x:54,y:115}],eye(65,63),eye(124,62)];}
function tasteSkullEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==3)return false;const loops=lines.map(s=>{const b=drawingBounds([s]);return {s,b,area:(b.right-b.left)*(b.bottom-b.top)};}).sort((a,b)=>b.area-a.area),outer=loops[0],b=outer.b;if(b.right-b.left<170||b.bottom-b.top<170)return false;const eyes=loops.slice(1).map(({s,b})=>({s,b,cx:(b.left+b.right)/2,cy:(b.top+b.bottom)/2,w:b.right-b.left,h:b.bottom-b.top}));if(!eyes.every(e=>e.w>=15&&e.w<=65&&e.h>=15&&e.h<=70&&e.cy<105&&Math.hypot(e.s[0].x-e.s.at(-1).x,e.s[0].y-e.s.at(-1).y)<Math.hypot(e.w,e.h)*.4))return false;if(Math.abs(eyes[0].cx-eyes[1].cx)<30||Math.abs(eyes[0].cy-eyes[1].cy)>30)return false;const lower=sampleBufferedInk([outer.s],96).filter(p=>p.y>145),jaw=drawingBounds([lower]);return jaw&&jaw.right-jaw.left>35&&jaw.right-jaw.left<145&&Math.hypot(outer.s[0].x-outer.s.at(-1).x,outer.s[0].y-outer.s.at(-1).y)<65;}
export function recognizeTastePattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='taste-ex'?result:{valid:false,reason:'Draw a simple skull outline with two eyes.'};}

export function whatsSurfingReferenceStrokes(){return [...boundyBloonsReferenceStrokes(),[{x:100,y:5},{x:100,y:195}]];}
function whatsSurfingEvidence(strokes,count=3){if(strokes.length!==count+1)return false;const normalized=normalizeSkillStrokes(strokes);return normalized.some((line,i)=>{const b=drawingBounds([line]);if(!b||b.bottom-b.top<155||b.right-b.left>45||Math.abs((b.left+b.right)/2-100)>22||Math.abs(line[0].y-line.at(-1).y)<150)return false;const points=sampleBufferedInk([line],32);if(points.some(p=>Math.abs(p.x-100)>25))return false;return nestedCircleEvidence(normalized.filter((_,j)=>i!==j),count);});}
export function recognizeWhatsSurfingPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='whats-surfing'?result:{valid:false,reason:'Draw three nested circles crossed by a vertical line.'};}

export function koyukiReferenceStrokes(){const circle=(x,y,r)=>Array.from({length:49},(_,i)=>({x:x+r*Math.cos(i*Math.PI/24),y:y+r*Math.sin(i*Math.PI/24)}));return [circle(100,100,90),[{x:65,y:64},{x:65,y:86}],[{x:135,y:64},{x:135,y:86}],Array.from({length:33},(_,i)=>({x:55+90*i/32,y:118+34*Math.sin(i*Math.PI/32)}))];}
function koyukiSmileEvidence(strokes){if(strokes.length!==4)return false;const normalized=normalizeSkillStrokes(strokes),parts=normalized.map(s=>({s,b:drawingBounds([s])})),outer=parts.find(p=>p.b.right-p.b.left>175&&p.b.bottom-p.b.top>175&&Math.hypot(p.s[0].x-p.s.at(-1).x,p.s[0].y-p.s.at(-1).y)<65);if(!outer)return false;const eyes=parts.filter(p=>p!==outer&&p.b.right-p.b.left<45&&p.b.bottom-p.b.top<45&&p.b.bottom<115);if(eyes.length!==2)return false;const cx=p=>(p.b.left+p.b.right)/2,cy=p=>(p.b.top+p.b.bottom)/2;if(Math.abs(cx(eyes[0])-cx(eyes[1]))<35||Math.abs(cy(eyes[0])-cy(eyes[1]))>25)return false;const mouth=parts.find(p=>p!==outer&&!eyes.includes(p));if(!mouth||mouth.b.right-mouth.b.left<60||mouth.b.top<100||mouth.b.bottom-mouth.b.top<15)return false;const pts=sampleBufferedInk([mouth.s],48),mid=pts.filter(p=>p.x>85&&p.x<115),ends=[mouth.s[0],mouth.s.at(-1)];return mid.length&&mid.reduce((n,p)=>n+p.y,0)/mid.length>Math.max(...ends.map(p=>p.y))+8;}
export function recognizeKoyukiPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='koyuki-ex'?result:{valid:false,reason:'Draw a happy face: a circle, two line eyes and a smile.'};}

export function foxWraithReferenceStrokes(){const petal=(tip,a,b)=>{const start={x:100,y:185},q=(p,c,end,t)=>({x:(1-t)**2*p.x+2*(1-t)*t*c.x+t*t*end.x,y:(1-t)**2*p.y+2*(1-t)*t*c.y+t*t*end.y});return [...Array.from({length:25},(_,i)=>q(start,a,tip,i/24)),...Array.from({length:25},(_,i)=>q(tip,b,start,i/24))];};return [petal({x:24,y:45},{x:18,y:160},{x:86,y:35}),petal({x:103,y:12},{x:65,y:65},{x:150,y:50}),petal({x:184,y:75},{x:120,y:95},{x:190,y:150})];}
function foxPetalEvidence(strokes){let lines=normalizeSkillStrokes(strokes);if(lines.length===1){const points=sampleBufferedInk(lines,180),bottom=points.filter(p=>p.y>185);if(!bottom.length)return false;const hub={x:bottom.reduce((n,p)=>n+p.x,0)/bottom.length,y:200},start=points.reduce((best,p,i)=>Math.hypot(p.x-hub.x,p.y-hub.y)<Math.hypot(points[best].x-hub.x,points[best].y-hub.y)?i:best,0),ordered=[...points.slice(start),...points.slice(0,start),points[start]];lines=[];let part=[],away=false;for(const p of ordered){part.push(p);if(Math.hypot(p.x-hub.x,p.y-hub.y)>50)away=true;if(away&&Math.hypot(p.x-hub.x,p.y-hub.y)<22){lines.push(part);part=[p];away=false;}}}if(lines.length!==3)return false;const parts=lines.map(s=>({s,b:drawingBounds([s]),points:sampleBufferedInk([s],64)}));if(!parts.every(p=>p.b.bottom-p.b.top>65&&p.b.right-p.b.left>24&&p.b.right-p.b.left<155&&Math.hypot(p.s[0].x-p.s.at(-1).x,p.s[0].y-p.s.at(-1).y)<65))return false;const shared=parts[0].points.some(p=>p.y>145&&parts.slice(1).every(part=>part.points.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<26)));if(!shared)return false;const centers=parts.map(p=>p.points.reduce((n,q)=>n+q.x,0)/p.points.length);return Math.max(...centers)-Math.min(...centers)>50&&parts.some(p=>p.b.top<25);}
export function recognizeFoxWraithPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='fox-wraith'?result:{valid:false,reason:'Draw three pointed petals joined at the bottom.'};}

export function eliteCookingReferenceStrokes(){return [[{x:30,y:30},{x:170,y:30},{x:148,y:180},{x:52,y:180},{x:30,y:30}],[{x:100,y:65},{x:100,y:145}],[{x:65,y:105},{x:135,y:105}]];}
function eliteBucketEvidenceRaw(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length<2||lines.length>3)return false;const outer=lines.find(s=>{const b=drawingBounds([s]);return b.right-b.left>175&&b.bottom-b.top>175&&Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)<65;});if(!outer)return false;const points=sampleBufferedInk([outer],80),upper=drawingBounds([points.filter(p=>p.y<25)]),lower=drawingBounds([points.filter(p=>p.y>175)]);if(!upper||!lower||upper.right-upper.left<160||lower.right-lower.left>175||lower.right-lower.left<80)return false;const inner=lines.filter(s=>s!==outer),axes=returnThisAxes(inner);if(axes.size===2&&axes.has(0)&&axes.has(2))return true;const bounds=inner.map(s=>drawingBounds([s])),h=bounds.find(b=>b.right-b.left>55&&b.bottom-b.top<40),v=bounds.find(b=>b.bottom-b.top>65&&b.right-b.left<45);if(!h||!v||h===v)return false;const x=(v.left+v.right)/2,y=(h.top+h.bottom)/2;return x>h.left+10&&x<h.right-10&&y>v.top+10&&y<v.bottom-10&&Math.hypot(x-100,y-100)<35;}
export function recognizeEliteCookingPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='taste-my-cooking'?result:{valid:false,reason:'Draw a bucket outline with a cross inside.'};}

function eliteBucketEvidence(strokes){const lines=normalizeSkillStrokes(strokes);return [-15,-10,-5,0,5,10,15].some(deg=>{const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return eliteBucketEvidenceRaw(lines.map(line=>line.map(p=>({x:100+(p.x-100)*c-(p.y-100)*s,y:100+(p.x-100)*s+(p.y-100)*c}))));});}

export function curryReferenceStrokes(){return [Array.from({length:65},(_,i)=>({x:100+90*Math.cos(i*Math.PI/32),y:100+90*Math.sin(i*Math.PI/32)})),Array.from({length:65},(_,i)=>({x:10+180*i/64,y:100-30*Math.sin(i*Math.PI/32)}))];}
function curryEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==2)return false;const outer=lines.find(s=>{const b=drawingBounds([s]);if(b.right-b.left<175||b.bottom-b.top<175||Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>55)return false;const pts=sampleBufferedInk([s],64);return pts.reduce((n,p)=>n+Math.abs(Math.hypot((p.x-100)/100,(p.y-100)/100)-1),0)/pts.length<.18;});if(!outer)return false;const wave=lines.find(s=>s!==outer),b=drawingBounds([wave]);if(b.right-b.left<165||b.bottom-b.top<30||b.bottom-b.top>130||Math.abs(wave[0].x-wave.at(-1).x)<160)return false;if([wave[0],wave.at(-1)].some(p=>Math.abs(Math.hypot(p.x-100,p.y-100)-100)>25))return false;const pts=sampleBufferedInk([wave],64);let sign=0,turns=0;for(let i=1;i<pts.length;i++){const dy=pts[i].y-pts[i-1].y;if(Math.abs(dy)<1)continue;const next=Math.sign(dy);if(sign&&sign!==next)turns++;sign=next;}return turns>=2;}
export function recognizeCurryPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='curry-for-all'?result:{valid:false,reason:'Draw a circle with a squiggly line touching both sides.'};}

export function gloryMustachesReferenceStrokes(){return [[{x:5,y:5},{x:195,y:5},{x:195,y:195},{x:5,y:195},{x:5,y:5}],...nuclearBeanReferenceStrokes().map(s=>s.map(p=>({x:30+p.x*.7,y:30+p.y*.7})))];}
function boxedMushroomEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==3)return false;const outer=lines.find(s=>{const b=drawingBounds([s]);if(b.right-b.left<175||b.bottom-b.top<175||Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>65)return false;const pts=sampleBufferedInk([s],64),error=pts.reduce((n,p)=>n+Math.min(Math.abs(p.x-b.left),Math.abs(p.x-b.right),Math.abs(p.y-b.top),Math.abs(p.y-b.bottom)),0)/pts.length;return error<17;});if(!outer)return false;const inner=lines.filter(s=>s!==outer).map(s=>({s,b:drawingBounds([s])}));if(inner.some(p=>Math.hypot(p.s[0].x-p.s.at(-1).x,p.s[0].y-p.s.at(-1).y)>55))return false;const cap=inner.find(p=>p.b.right-p.b.left>80&&p.b.right-p.b.left<165&&p.b.bottom-p.b.top>25&&p.b.bottom-p.b.top<100),stem=inner.find(p=>p!==cap&&p.b.right-p.b.left>20&&p.b.right-p.b.left<90&&p.b.bottom-p.b.top>40&&p.b.bottom-p.b.top<115);return Boolean(cap&&stem&&Math.abs((cap.b.left+cap.b.right-stem.b.left-stem.b.right)/2)<30&&Math.abs(cap.b.bottom-stem.b.top)<35);}
export function recognizeGloryMustachesPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='glory-to-mustaches'?result:{valid:false,reason:'Draw a mushroom enclosed in a rectangle.'};}

export function cascadeWinterReferenceStrokes(){return [[[10,10],[100,10],[100,155],[10,155],[10,10]],[[80,45],[170,45],[170,190],[80,190],[80,45]]].map(s=>s.map(([x,y])=>({x,y})));}
function cascadeWinterEvidence(strokes){const raw=normalizeSkillStrokes(strokes);if(raw.length!==2)return false;for(let deg=-15;deg<=15;deg+=3){const a=deg*Math.PI/180,c=Math.cos(a),t=Math.sin(a),lines=normalizeSkillStrokes(raw.map(s=>s.map(p=>({x:p.x*c+p.y*t,y:-p.x*t+p.y*c}))));const boxes=lines.map(s=>{const b=drawingBounds([s]),w=b.right-b.left,h=b.bottom-b.top;if(w<65||w>125||h<125||h>185||w/h>.78||Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>55)return null;const pts=sampleBufferedInk([s],64),error=pts.reduce((n,p)=>n+Math.min(Math.abs(p.x-b.left),Math.abs(p.x-b.right),Math.abs(p.y-b.top),Math.abs(p.y-b.bottom)),0)/pts.length;return error<12?{...b,w,h,cx:(b.left+b.right)/2,cy:(b.top+b.bottom)/2}:null;});if(boxes.some(b=>!b))continue;boxes.sort((a,b)=>a.cx-b.cx);const [l,r]=boxes,dx=r.cx-l.cx,dy=r.cy-l.cy;if(dx>35&&dx<110&&dy>20&&dy<100&&l.right>r.left-5&&l.bottom>r.top+15)return true;}return false;}
export function recognizeCascadeWinterPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='cascade-of-winter'?result:{valid:false,reason:'Draw two diagonally overlapping rectangles.'};}

export function seaShellsReferenceStrokes(){return [[[100,10],[100,85]],[[65,50],[100,85],[135,50]],[[100,190],[100,115]],[[65,150],[100,115],[135,150]]].map(s=>s.map(([x,y])=>({x,y})));}
function seaShellsEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==2&&lines.length!==4)return false;const boxes=lines.map(line=>drawingBounds([line]));if(boxes.some(b=>b.top<95&&b.bottom>105)||boxes.filter(b=>b.bottom<105).length!==lines.length/2||boxes.filter(b=>b.top>95).length!==lines.length/2)return false;if(lines.length===2){const ref=normalizeSkillStrokes(seaShellsReferenceStrokes());return [true,false].every(top=>{const actual=lines.flatMap(line=>sampleBufferedInk([line],96)).filter(p=>top?p.y<100:p.y>100),expected=ref.filter((_,i)=>top?i<2:i>=2).flatMap(line=>sampleBufferedInk([line],48));if(actual.length<10)return false;let best=0;for(let deg=-12;deg<=12;deg+=4){const a=deg*Math.PI/180,c=Math.cos(a),t=Math.sin(a),points=actual.map(p=>({x:100+(p.x-100)*c-(p.y-100)*t,y:100+(p.x-100)*t+(p.y-100)*c}));const m=bufferedInkMetrics(points,{points:expected,parts:[expected]});if(m.coverage&&m.extra<=.2)best=Math.max(best,m.score);}return best>.78;});}if(lines.length!==4)return false;const refs=normalizeSkillStrokes(seaShellsReferenceStrokes()).map(s=>sampleBufferedInk(s.length?[s]:[],48));const costs=lines.map(s=>{const points=sampleBufferedInk([s],48);return refs.map(ref=>{let best=0;for(let deg=-12;deg<=12;deg+=4){const a=deg*Math.PI/180,c=Math.cos(a),t=Math.sin(a),rot=points.map(p=>({x:100+(p.x-100)*c-(p.y-100)*t,y:100+(p.x-100)*t+(p.y-100)*c}));best=Math.max(best,bufferedInkMetrics(rot,{points:ref,parts:[ref]}).score);}return best;});});function assign(i,used){if(i===4)return true;for(let j=0;j<4;j++)if(!(used&(1<<j))&&costs[i][j]>.60&&assign(i+1,used|(1<<j)))return true;return false;}return assign(0,0);}
export function recognizeSeaShellsPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='sea-shells-ex'?result:{valid:false,reason:'Draw two vertical arrows pointing toward each other.'};}

export function shellCoreReferenceStrokes(){return seaShellsReferenceStrokes().map(s=>s.map(p=>({x:p.y,y:p.x})));}
function shellCoreEvidence(strokes){return seaShellsEvidence(strokes.map(s=>s.map(p=>({x:p.y,y:p.x}))));}
export function recognizeShellCorePattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='shell-core-ex'?result:{valid:false,reason:'Draw two horizontal arrows pointing toward each other.'};}

export function pipeBombReferenceStrokes(){return [[[5,5],[195,5],[195,195],[5,195],[5,5]],[[25,65],[70,65]],[[47.5,65],[47.5,135]],[[85,135],[85,65],[115,135],[115,65]],[[130,65],[175,65]],[[152.5,65],[152.5,135]]].map(s=>s.map(([x,y])=>({x,y})));}
function pipeBombEvidence(strokes){const raw=normalizeSkillStrokes(strokes);if(raw.length<4||raw.length>6)return false;let best=null,error=Infinity;for(let deg=-15;deg<=15;deg+=3){const a=deg*Math.PI/180,c=Math.cos(a),t=Math.sin(a),lines=normalizeSkillStrokes(raw.map(s=>s.map(p=>({x:p.x*c+p.y*t,y:-p.x*t+p.y*c}))));for(const outer of lines){const b=drawingBounds([outer]);if(b.right-b.left<175||b.bottom-b.top<175||Math.hypot(outer[0].x-outer.at(-1).x,outer[0].y-outer.at(-1).y)>65)continue;const points=sampleBufferedInk([outer],64),e=points.reduce((n,p)=>n+Math.min(Math.abs(p.x-b.left),Math.abs(p.x-b.right),Math.abs(p.y-b.top),Math.abs(p.y-b.bottom)),0)/points.length;if(e<error){error=e;best=lines.filter(s=>s!==outer);}}}if(!best||error>15)return false;const points=sampleBufferedInk(best,150);if(points.some(p=>p.x<10||p.x>190||p.y<35||p.y>165))return false;const reference=normalizeSkillStrokes(pipeBombReferenceStrokes()).slice(1),parts=[reference.slice(0,2),reference.slice(2,3),reference.slice(3,5)].map(group=>sampleBufferedInk(group,50)),expected=parts.flat();const m=bufferedInkMetrics(points,{points:expected,parts});return m.coverage&&m.extra<=.15&&m.score>.77;}
export function recognizePipeBombPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='pipe-bomb-ex'?result:{valid:false,reason:'Draw a square with TNT inside.'};}

export function criminalRegulationsReferenceStrokes(){return [[[85,10],[140,55],[137,130],[100,130],[85,10]],[[30,130],[165,130],[175,150],[25,150],[30,130]],[[85,150],[115,150],[115,190],[85,190],[85,150]]].map(s=>s.map(([x,y])=>({x,y})));}
function criminalRegulationsEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==3)return false;const boxes=lines.map(s=>drawingBounds([s])),guard=boxes.find(b=>b.right-b.left>165&&b.bottom-b.top<55&&b.top>105&&b.bottom<170);if(!guard)return false;const blade=boxes.find(b=>b!==guard&&b.top<20&&b.bottom-b.top>110&&b.right-b.left<115),handle=boxes.find(b=>b!==guard&&b!==blade&&b.bottom>180&&b.top>140&&b.right-b.left<90);return Boolean(blade&&handle&&Math.abs((handle.left+handle.right-blade.left-blade.right)/2)<50&&Math.abs(blade.bottom-guard.top)<40&&Math.abs(handle.top-guard.bottom)<35);}
export function recognizeCriminalRegulationsPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='criminal-regulations'?result:{valid:false,reason:'Draw a sword with a long blade, wide crossguard and short handle.'};}

export function abiEshuhReferenceStrokes(){return [[{x:65,y:10},{x:135,y:10},{x:190,y:65},{x:190,y:135},{x:135,y:190},{x:65,y:190},{x:10,y:135},{x:10,y:65},{x:65,y:10}]];}
function abiEshuhEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==1)return false;const s=lines[0];if(Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>55)return false;const points=sampleBufferedInk(lines,160);let best=Infinity;for(let deg=-20;deg<=20;deg+=2){const a=deg*Math.PI/180,c=Math.cos(a),t=Math.sin(a),rot=normalizeSkillStrokes([points.map(p=>({x:(p.x-100)*c-(p.y-100)*t,y:(p.x-100)*t+(p.y-100)*c}))])[0];let error=0;const zones=new Set();for(const p of rot){const x=Math.abs(p.x-100),y=Math.abs(p.y-100);error+=Math.min(Math.abs(x-100),Math.abs(y-100),Math.abs(x+y-139)/Math.SQRT2);if(Math.abs(y-100)<10&&x<30)zones.add(p.y<100?'top':'bottom');if(Math.abs(x-100)<10&&y<30)zones.add(p.x<100?'left':'right');if(x>45&&y>45&&Math.abs(x+y-139)<12)zones.add((p.x<100?'l':'r')+(p.y<100?'t':'b'));}const corner=[],edge=[];for(const p of rot){const angle=(Math.atan2(p.y-100,p.x-100)+Math.PI*4)%(Math.PI/4),radius=Math.hypot(p.x-100,p.y-100);if(Math.abs(angle-Math.PI/8)<.10)corner.push(radius);if(Math.min(angle,Math.PI/4-angle)<.10)edge.push(radius);}const avg=a=>a.reduce((n,v)=>n+v,0)/a.length;if(zones.size===8&&corner.length>=12&&edge.length>=12&&avg(corner)>avg(edge)*1.04)best=Math.min(best,error/rot.length);}return best<5.8;}
export function recognizeAbiEshuhPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='abi-eshuh-ex'?result:{valid:false,reason:'Draw an octagon with eight distinct sides.'};}

export function thunderSpellReferenceStrokes(){return [[{x:140,y:10},{x:55,y:85},{x:130,y:105},{x:60,y:190}]];}
function thunderSpellEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==1)return false;const p=sampleBufferedInk(lines,18);if(Math.abs(p.at(-1).y-p[0].y)<150)return false;let vertical=0,turns=0,last=0;for(let i=1;i<p.length;i++){vertical+=Math.abs(p[i].y-p[i-1].y);const dx=p[i].x-p[i-1].x;if(Math.abs(dx)>7){const sign=Math.sign(dx);if(last&&sign!==last)turns++;last=sign;}}return Math.abs(p.at(-1).y-p[0].y)/vertical>.8&&turns>=2&&turns<=4;}
export function recognizeThunderSpellPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='thunder-spell-ex'?result:{valid:false,reason:'Draw a single-line lightning zigzag.'};}

export function slightHandReferenceStrokes(){return [[{x:100,y:10},{x:65,y:45},{x:25,y:85},{x:15,y:110},{x:20,y:135},{x:40,y:150},{x:65,y:150},{x:90,y:135},{x:95,y:120},{x:90,y:165},{x:70,y:190},{x:130,y:190},{x:110,y:165},{x:105,y:120},{x:110,y:135},{x:135,y:150},{x:160,y:150},{x:180,y:135},{x:185,y:110},{x:175,y:85},{x:135,y:45},{x:100,y:10}]];}
function slightHandEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==1)return false;const s=lines[0];if(Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>60)return false;const p=sampleBufferedInk(lines,160),top=p.filter(q=>q.y<20),stem=p.filter(q=>q.y>175),left=p.filter(q=>q.x<45&&q.y>75&&q.y<165),right=p.filter(q=>q.x>155&&q.y>75&&q.y<165);if(!top.length||!stem.length||!left.length||!right.length||top.some(q=>Math.abs(q.x-100)>35))return false;const mean=a=>a.reduce((n,q)=>n+q.x,0)/a.length;if(Math.abs(mean(top)-100)>35||Math.abs(mean(stem)-100)>35)return false;return p.some(q=>q.x>60&&q.x<102&&q.y>120&&q.y<155)&&p.some(q=>q.x>98&&q.x<140&&q.y>120&&q.y<155)&&p.filter(q=>q.y>175).every(q=>q.x>50&&q.x<150);}
export function recognizeSlightHandPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='slight-of-hand'?result:{valid:false,reason:'Draw a spade with two lobes and a short stem.'};}

export function criticalHitReferenceStrokes(){const circle=Array.from({length:65},(_,i)=>({x:100+90*Math.cos(i*Math.PI/32),y:100+90*Math.sin(i*Math.PI/32)}));return [circle,...[-.5,0,.5].map(x=>{const h=90*Math.sqrt(1-x*x);return [{x:100+90*x,y:100-h},{x:100+90*x,y:100+h}];})];}
function criticalHitEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==4)return false;const vertical=lines.filter(s=>{const b=drawingBounds([s]);return b.bottom-b.top>120&&b.right-b.left<30;});if(vertical.length!==3)return false;const outer=lines.find(s=>!vertical.includes(s));if(!outer)return false;const b=drawingBounds([outer]),w=b.right-b.left,h=b.bottom-b.top;if(w<150||h<150||w/h<.7||w/h>1.4||Math.hypot(outer[0].x-outer.at(-1).x,outer[0].y-outer.at(-1).y)>45)return false;const xs=vertical.map(s=>s.reduce((v,p)=>v+p.x,0)/s.length).sort((a,b)=>a-b);return xs[1]-xs[0]>25&&xs[2]-xs[1]>25&&xs[0]>b.left+15&&xs[2]<b.right-15&&vertical.every(s=>{const q=drawingBounds([s]);return q.top<b.top+45&&q.bottom>b.bottom-45;});}
export function recognizeCriticalHitPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='critical-hit-ex'?result:{valid:false,reason:'Draw a closed circle with three full vertical lines inside.'};}

export function hotSunnyDayReferenceStrokes(){return [Array.from({length:65},(_,i)=>({x:100+48*Math.cos(i*Math.PI/32),y:100+48*Math.sin(i*Math.PI/32)})),...Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return [48,95].map(r=>({x:100+r*Math.cos(a),y:100+r*Math.sin(a)}));})];}
function hotSunnyDayEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==9)return false;const closed=lines.filter(s=>{const b=drawingBounds([s]);return b.right-b.left>60&&b.bottom-b.top>60&&Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)<25;});if(closed.length!==1)return false;const circle=closed[0],b=drawingBounds([circle]),cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2,r=((b.right-b.left)+(b.bottom-b.top))/4;if(r<30||r>75)return false;const rays=lines.filter(s=>s!==circle),angles=[];for(const s of rays){const a=s[0],z=s.at(-1),d1=Math.hypot(a.x-cx,a.y-cy),d2=Math.hypot(z.x-cx,z.y-cy),near=d1<d2?a:z,far=d1<d2?z:a;if(Math.min(d1,d2)<r*.65||Math.min(d1,d2)>r*1.4||Math.max(d1,d2)<r*1.4)return false;const angle=Math.atan2(far.y-cy,far.x-cx);if(Math.abs((near.x-cx)*(far.y-cy)-(near.y-cy)*(far.x-cx))>r*r*.55)return false;angles.push(angle);}angles.sort((a,b)=>a-b);return angles.every((a,i)=>{const gap=(angles[(i+1)%8]-a+Math.PI*2)%(Math.PI*2);return gap>Math.PI/8&&gap<Math.PI*3/8;});}
export function recognizeHotSunnyDayPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='hot-sunny-day'?result:{valid:false,reason:'Draw a sun: closed circle with eight outward rays.'};}

export function oneTwoReferenceStrokes(){return [[100,62],[65,125],[135,125]].map(([x,y])=>Array.from({length:65},(_,i)=>({x:x+58*Math.cos(i*Math.PI/32),y:y+58*Math.sin(i*Math.PI/32)})));}
function oneTwoEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==3)return false;const circles=[];for(const s of lines){const b=drawingBounds([s]),w=b.right-b.left,h=b.bottom-b.top;if(w<65||h<65||w/h<.65||w/h>1.5||Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>35)return false;const cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2,rx=w/2,ry=h/2;if(sampleBufferedInk([s],64).some(p=>Math.abs(Math.hypot((p.x-cx)/rx,(p.y-cy)/ry)-1)>.23))return false;circles.push({x:cx,y:cy,r:(rx+ry)/2});}for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const a=circles[i],b=circles[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<Math.max(a.r,b.r)*.65||d>(a.r+b.r)*.92)return false;}const [a,b,c]=circles;return Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))>1500;}
export function recognizeOneTwoPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='one-two-ex'?result:{valid:false,reason:'Draw three overlapping circles arranged in a triangle.'};}

export function lastWinterReferenceStrokes(){return Array.from({length:3},(_,i)=>{const a=i*Math.PI/3;return [-90,90].map(r=>({x:100+r*Math.cos(a),y:100+r*Math.sin(a)}));});}
function lastWinterEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==3)return false;const angles=[];for(const s of lines){const a=s[0],b=s.at(-1),dx=b.x-a.x,dy=b.y-a.y,n=Math.hypot(dx,dy);if(n<140)return false;if(Math.abs(dx*(100-a.y)-dy*(100-a.x))/n>18)return false;const t=((100-a.x)*dx+(100-a.y)*dy)/(n*n);if(t<.3||t>.7)return false;if(sampleBufferedInk([s],32).some(p=>Math.abs(dx*(p.y-a.y)-dy*(p.x-a.x))/n>14))return false;angles.push((Math.atan2(dy,dx)+Math.PI)%Math.PI);}angles.sort((a,b)=>a-b);return angles.every((a,i)=>{const gap=(angles[(i+1)%3]-a+Math.PI)%Math.PI;return gap>Math.PI/5&&gap<Math.PI*.46;});}
export function recognizeLastWinterPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='last-winter'?result:{valid:false,reason:'Draw three straight lines crossing at the center, about 60 degrees apart.'};}

export function nagoosReferenceStrokes(){return Array.from({length:5},(_,i)=>{const a=i*Math.PI/5;return [-90,90].map(r=>({x:100+r*Math.cos(a),y:100+r*Math.sin(a)}));});}
function nagoosEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==5)return false;const angles=[];for(const s of lines){const a=s[0],b=s.at(-1),dx=b.x-a.x,dy=b.y-a.y,n=Math.hypot(dx,dy);if(n<140)return false;if(Math.abs(dx*(100-a.y)-dy*(100-a.x))/n>18)return false;const t=((100-a.x)*dx+(100-a.y)*dy)/(n*n);if(t<.3||t>.7)return false;if(sampleBufferedInk([s],32).some(p=>Math.abs(dx*(p.y-a.y)-dy*(p.x-a.x))/n>14))return false;angles.push((Math.atan2(dy,dx)+Math.PI)%Math.PI);}angles.sort((a,b)=>a-b);return angles.every((a,i)=>{const gap=(angles[(i+1)%5]-a+Math.PI)%Math.PI;return gap>Math.PI/9&&gap<Math.PI*.31;});}
export function recognizeNagoosPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='nagoos'?result:{valid:false,reason:'Draw five full straight lines crossing at the center, making ten outward rays.'};}

export function icbmReferenceStrokes(){return [Array.from({length:65},(_,i)=>({x:100+55*Math.cos(i*Math.PI/32),y:100+55*Math.sin(i*Math.PI/32)})),[{x:5,y:100},{x:195,y:100}],[{x:100,y:5},{x:100,y:195}]];}
function icbmEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==3)return false;const circles=lines.filter(s=>{const b=drawingBounds([s]);return b.right-b.left>60&&b.bottom-b.top>60&&Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)<30;});if(circles.length!==1)return false;const c=circles[0],b=drawingBounds([c]),cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2,rx=(b.right-b.left)/2,ry=(b.bottom-b.top)/2,r=(rx+ry)/2;if(r<35||r>75||sampleBufferedInk([c],64).some(p=>Math.abs(Math.hypot((p.x-cx)/rx,(p.y-cy)/ry)-1)>.25))return false;const directions=[];for(const s of lines.filter(s=>s!==c)){const a=s[0],z=s.at(-1),dx=z.x-a.x,dy=z.y-a.y,n=Math.hypot(dx,dy);if(n<150||Math.hypot(a.x-cx,a.y-cy)<r*1.4||Math.hypot(z.x-cx,z.y-cy)<r*1.4||Math.abs(dx*(cy-a.y)-dy*(cx-a.x))/n>16)return false;if(sampleBufferedInk([s],32).some(p=>Math.abs(dx*(p.y-a.y)-dy*(p.x-a.x))/n>14))return false;const t=((cx-a.x)*dx+(cy-a.y)*dy)/(n*n);if(t<.3||t>.7)return false;directions.push({x:dx/n,y:dy/n});}return Math.abs(directions[0].x*directions[1].x+directions[0].y*directions[1].y)<.4;}
export function recognizeICBMPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='icbm'?result:{valid:false,reason:'Draw a crosshair: a circle crossed by horizontal and vertical lines extending outside it.'};}

export function pureCleaninessReferenceStrokes(){return [[[100,10],[122,78],[190,100],[122,122],[100,190],[78,122],[10,100],[78,78],[100,10]].map(([x,y])=>({x,y}))];}
function pureCleaninessEvidence(strokes){const lines=normalizeSkillStrokes(strokes);if(lines.length!==1)return false;const s=lines[0];if(Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)>40)return false;const points=sampleBufferedInk(lines,160);if(points.some(p=>Math.hypot(p.x-100,p.y-100)<20))return false;for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){if(!points.some(p=>(p.x-100)*dx+(p.y-100)*dy>82&&Math.abs((p.x-100)*dy-(p.y-100)*dx)<22))return false;}for(const sx of [-1,1])for(const sy of [-1,1])if(!points.some(p=>{const x=(p.x-100)*sx,y=(p.y-100)*sy;return x>12&&y>12&&Math.abs(x-y)<18&&Math.hypot(x,y)<55;}))return false;return true;}
export function recognizePureCleaninessPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='pure-cleaniness'?result:{valid:false,reason:'Draw one four-point sparkle outline with inward-curving corners.'};}

export function senseisFuryReferenceStrokes(){return [...schoolRulesReferenceStrokes(),[{x:76,y:76},{x:124,y:124}],[{x:124,y:76},{x:76,y:124}]];}
function senseisFuryEvidence(strokes){if(strokes.length!==4)return false;const lines=normalizeSkillStrokes(strokes),loops=lines.filter(s=>Math.hypot(s[0].x-s.at(-1).x,s[0].y-s.at(-1).y)<45),axes=lines.filter(s=>!loops.includes(s));if(loops.length!==2||axes.length!==2||!schoolRulesEvidence(loops))return false;const inner=loops.map(s=>drawingBounds([s])).sort((a,b)=>(a.right-a.left)*(a.bottom-a.top)-(b.right-b.left)*(b.bottom-b.top))[0],cx=(inner.left+inner.right)/2,cy=(inner.top+inner.bottom)/2;let signs=new Set();for(const s of axes){const a=s[0],b=s.at(-1),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);if(len<35||Math.abs(dx)<20||Math.abs(dy)<20||Math.abs((cx-a.x)*dy-(cy-a.y)*dx)/len>14)return false;const t=((cx-a.x)*dx+(cy-a.y)*dy)/(len*len);if(t<.2||t>.8||sampleBufferedInk([s],32).some(p=>Math.abs((p.x-a.x)*dy-(p.y-a.y)*dx)/len>12))return false;signs.add(Math.sign(dx*dy));}return signs.size===2;}
export function recognizeSenseisFuryPattern(strokes,isCurrent=()=>true){if(!isCurrent())return {valid:false,cancelled:true};const result=analyzeSkillDrawing(strokes);return result.skillId==='senseis-fury-ex'?result:{valid:false,reason:'Draw a rectangle enclosing a circle with an X inside.'};}
