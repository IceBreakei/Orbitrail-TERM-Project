import {createBitmapText} from './bitmap-font.js';

const destinationKey='orbitrail.game-over.destination';
export const warmRetryKey='orbitrail.warm-retry';
export function prepareWarmRetry(storage,canvas,now=Date.now(),action='retry'){
 let frame=''; // Never present a stale arena bitmap during a fresh-run handoff.
 try{storage.setItem(warmRetryKey,JSON.stringify({at:now,frame,action}));}catch{}
}
export function retryGameUrl(document){
 if(document.documentElement?.dataset?.runtime==='live')return '/play'+(document.documentElement.dataset.seedZero==='true'?'?seed=0':'');
 const url=new URL(document.location?.pathname?.includes('movement-optimized')?'movement-optimized.html':'movement.html',document.baseURI);url.search=document.location?.search||'';return url.href;
}

/** Home exits from Development return to the normal game shell, not another test arena. */
export function runExitUrl(document,action,run={}){return run.normalScreen||(action==='home'&&document.documentElement?.dataset?.runtime!=='live')?'/play':retryGameUrl(document);}

export function readGameOverDestination(storage){
 try{const request=JSON.parse(storage.getItem(destinationKey)||'null');storage.removeItem(destinationKey);return request&&['retry','characters','home','scores'].includes(request.action)?request:null;}catch{return null;}
}
export function writeGameOverDestination(storage,request){storage.setItem(destinationKey,JSON.stringify(request));}
/** Persist only a fresh navigation target, never a checkpoint of the abandoned run. */
export async function navigateAfterRun({storage,action,run={},save,reload,timeout=setTimeout}){
 if(!['retry','characters','home','scores'].includes(action))return false;
 try{writeGameOverDestination(storage,{action,kit:['plana','arona'].includes(run.kit)?run.kit:'plana',mode:'endless',supportItemId:typeof run.supportItemId==='string'?run.supportItemId.slice(0,60):'none'});}catch{}
 if(save)try{await Promise.race([save.flush(),new Promise(resolve=>timeout(resolve,1500))]);}catch{}
 reload();return true;
}

/** Animation runs outside simulation time; the frozen arena remains visible beneath it. */
export function createGameOverMenu({canvas,releaseControls=()=>{},onAction=()=>{}}){
 const root=document.createElement('section');root.className='game-over-screen';root.hidden=true;
 root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Game over');
 const shade=document.createElement('div');shade.className='game-over-shade';
 const content=document.createElement('div');content.className='game-over-content';
 const title=document.createElement('h1');title.className='game-over-title';
 function text(node,value,scale=1.5){node.replaceChildren();const art=document.createElement('canvas');art.setAttribute('aria-hidden','true');node.append(art);createBitmapText(art,{variant:'font2',scale,wrap:false}).setText(value);node.setAttribute('aria-label',value);}
 text(title,'GAME OVER',2.5);
 const results=document.createElement('div');results.className='game-over-results';
 const score=document.createElement('p'),credits=document.createElement('p');credits.className='game-over-credits';results.append(score,credits);
 const actions=document.createElement('nav');actions.className='game-over-actions';actions.setAttribute('aria-label','Game over actions');
 let active=false,elapsed=0,ready=false,busy=false,selected=0,request=null;
 const buttons=[['retry','Retry'],['characters','Character Select'],['home','Main Menu'],['scores','View Scores']].map(([id,label])=>{
  const button=document.createElement('button');button.type='button';text(button,label);button.disabled=true;
  button.addEventListener('pointerenter',()=>select(buttons.indexOf(button)));
  button.addEventListener('focus',()=>select(buttons.indexOf(button)));
  button.addEventListener('click',()=>{if(!active||!ready||busy)return;busy=true;for(const b of buttons)b.disabled=true;Promise.resolve(onAction(id,request)).catch(()=>{busy=false;for(const b of buttons)b.disabled=false;});});
  actions.append(button);return button;
 });
 function select(index){selected=index;buttons.forEach((button,i)=>button.classList.toggle('selected',i===index));}
 content.append(title,results,actions);root.append(shade,content);canvas.parentElement.append(root);
 window.addEventListener('keydown',event=>{
  if(!active||event.ctrlKey||event.metaKey||event.altKey)return;
  if(['Tab','ArrowUp','ArrowDown','Enter',' ','Escape','Shift'].includes(event.key)){
   event.preventDefault();event.stopImmediatePropagation();if(!ready||busy)return;
   if(event.key==='Tab'||event.key==='ArrowUp'||event.key==='ArrowDown'){select((selected+(event.key==='ArrowUp'||(event.key==='Tab'&&event.shiftKey)?-1:1)+buttons.length)%buttons.length);buttons[selected].focus();}
   else if(event.key==='Enter'||event.key===' ')buttons[selected].click();
  }
 },true);
 return {get active(){return active;},open({result,creditsGained=0,run}){
  if(active)return false;active=true;elapsed=0;ready=false;busy=false;request=run;releaseControls();
  canvas.inert=true;
  text(score,`Score: ${Math.max(0,Math.floor(result?.finalScore||0)).toLocaleString('en-US')}`);
  text(credits,`Credits Gained: ${Math.max(0,Math.floor(creditsGained)).toLocaleString('en-US')}`);
  select(0);root.hidden=false;root.classList.remove('results-ready');return true;
 },update(delta){
  if(!active||ready)return;elapsed+=Math.max(0,delta);
  if(elapsed>=1.2){ready=true;root.classList.add('results-ready');for(const b of buttons)b.disabled=false;buttons[0].focus({preventScroll:true});}
 }};
}
