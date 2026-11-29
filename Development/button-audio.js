// One delegated listener covers current and dynamically created menu buttons.
const voices=[];
const maxVoices=8;
const source=new URL('../Audio/SFX/SE_Appear_01a.ogg',import.meta.url).href;
document.addEventListener('click',event=>{
  const button=event.target?.closest?.('button, [role="button"], input[type="submit"], input[type="button"]');
  if(!event.isTrusted||!button||button.disabled||button.getAttribute('aria-disabled')==='true')return;
  const volume=Math.max(0,Math.min(1,Number(document.querySelector('#music-volume')?.value??window.accountSave?.snapshot?.preferences?.musicVolume??100)/100));
  if(!volume)return;
  let voice=voices.find(audio=>audio.paused||audio.ended);
  if(!voice){if(voices.length>=maxVoices)return;voice=new Audio(source);voice.preload='auto';voices.push(voice);}
  voice.currentTime=0;voice.volume=volume;voice.loop=false;
  voice.play().catch(()=>{});
},true);
window.addEventListener('pagehide',()=>{for(const voice of voices)voice.pause();});
