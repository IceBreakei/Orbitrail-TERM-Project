/** First successful cast per run; extend this registry as more cutscenes are supplied. */
export const skillCutsceneCatalog={
 'supernova-beam':{src:'../sprites/cutscenes/supernovaEX.gif',durationMs:3880,label:'Supernova EX'}
};
/** Wall-clock playback pauses simulation through active, without stopping browser animation. */
export function createSkillCutscenes({canvas,releaseControls=()=>{},isEnabled=()=>true,catalog=skillCutsceneCatalog,loadAsset,makeUrl=blob=>URL.createObjectURL(blob),revokeUrl=url=>URL.revokeObjectURL(url),clock={setTimeout:(fn,ms)=>setTimeout(fn,ms),clearTimeout:id=>clearTimeout(id)},doc=document}={}){
 const seen=new Set(),assets=new Map();let active=false,generation=0,overlay=null,image=null,url=null,timer=null,watchdog=null,pending=null;
 const loader=loadAsset||(async src=>{const controller=new AbortController(),timeout=clock.setTimeout(()=>controller.abort(),8000);try{const response=await fetch(new URL(src,import.meta.url).href,{signal:controller.signal});if(!response.ok)throw new Error('Cutscene unavailable');return await response.blob();}finally{clock.clearTimeout(timeout);}});
 for(const entry of Object.values(catalog))if(!assets.has(entry.src))assets.set(entry.src,Promise.resolve().then(()=>loader(entry.src)).catch(()=>null));
 const ready=Promise.all(assets.values());
 function cleanup(){clock.clearTimeout(timer);clock.clearTimeout(watchdog);timer=watchdog=null;if(image){image.onload=image.onerror=null;image.removeAttribute('src');}overlay?.remove();overlay=image=null;if(url)revokeUrl(url);url=null;}
 function cancel(){generation++;pending=null;active=false;cleanup();releaseControls();}
 function play(detail,effect){const entry=catalog[detail.skillId];if(!isEnabled()||!entry||seen.has(detail.skillId)){effect();return false;}if(active)return false;const token=++generation;active=true;pending=effect;releaseControls();
  const finish=()=>{if(token!==generation)return;const callback=pending;pending=null;active=false;cleanup();releaseControls();canvas.focus?.({preventScroll:true});callback?.();};
  overlay=doc.createElement('div');overlay.className='skill-cutscene-overlay';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-label',entry.label);canvas.parentElement.append(overlay);
  // A failed asset never strands a successful cast or consumes the first-play marker.
  watchdog=clock.setTimeout(finish,10000);
  assets.get(entry.src).then(blob=>{if(token!==generation||!active)return;if(!blob){finish();return;}url=makeUrl(blob);image=doc.createElement('img');image.alt=entry.label;image.draggable=false;image.onload=()=>{if(token!==generation)return;seen.add(detail.skillId);clock.clearTimeout(watchdog);timer=clock.setTimeout(finish,entry.durationMs);};image.onerror=finish;overlay.append(image);image.src=url;}).catch(finish);return true;
 }
 return {ready,play,cancel,reset(){cancel();seen.clear();},get active(){return active;},hasSeen:id=>seen.has(id)};
}
