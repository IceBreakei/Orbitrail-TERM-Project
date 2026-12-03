import {registerEXReference,equippedEXIds} from './ex-skill-reference.js';
import { createCharacterStatsPanel } from './character-stats-panel.js';
import { createBitmapText } from './bitmap-font.js';
import { ensurePlayerStats } from './player-stats.js';
import { planaSkillSettings } from './game-config.js';
import { drawSynergyIcon } from './synergy-icon.js';

/** Show live character stats while freezing gameplay, independently of preview size. */
export function createPauseMenu({ canvas, getPlayer, releaseControls, onPause = () => {}, onQuit = () => {}, isBlocked = () => false }) {
  const overlay = document.querySelector('#pause-menu');
  const resume = document.querySelector('#pause-resume');
  const pauseButton = document.querySelector('#pause-game');
  const statsPanel=createCharacterStatsPanel({root:document.querySelector('#pause-character-panel'),
    portrait:document.querySelector('#pause-portrait'),nameCanvas:document.querySelector('#pause-character-name'),
    rowsContainer:document.querySelector('#pause-stat-rows')});
  createBitmapText(document.querySelector('#pause-title'), { variant: 'font2', scale: 2 }).setText('PAUSED');
  const settings = document.querySelector('#pause-settings');
  const volume = document.querySelector('#pause-music-volume');
  const mainVolume = document.querySelector('#music-volume');
  const volumeValue = document.querySelector('#pause-volume-value');
  const volumeLabel=settings.querySelector('label');
  const labelGraphic=document.createElement('canvas'),valueGraphic=document.createElement('canvas');
  volumeLabel.replaceChildren(labelGraphic);volumeValue.replaceChildren(valueGraphic);
  createBitmapText(labelGraphic,{variant:'font2',scale:1.25,wrap:false}).setText('Music volume');
  const volumeText=createBitmapText(valueGraphic,{variant:'font2',scale:1.25,wrap:false});
  function updateVolumeText(){const text=`${volume.value}%`;volumeText.setText(text);volumeValue.setAttribute('aria-label',text);}
  updateVolumeText();
  const quitConfirmation=document.querySelector('#pause-quit-confirmation'),quitYes=document.querySelector('#pause-quit-yes'),quitNo=document.querySelector('#pause-quit-no'),exitButton=document.querySelector('#pause-exit'),pauseCard=overlay.querySelector('.pause-menu-card'),help=overlay.querySelector('.pause-help'),defaultHelp=help.textContent;let quitOpen=false,quitChoice=0;
  createBitmapText(document.querySelector('#pause-quit-title'),{variant:'font2',scale:2,wrap:false}).setText('QUIT?');
  for(const [button,label] of [[quitYes,'Yes'],[quitNo,'No']]){const graphic=document.createElement('canvas');button.replaceChildren(graphic);createBitmapText(graphic,{variant:'font2',scale:1.5,wrap:false}).setText(label);}
  function chooseQuit(index){quitChoice=index;quitYes.classList.toggle('selected',index===0);quitNo.classList.toggle('selected',index===1);}
  function cancelQuit(){help.textContent=defaultHelp;quitOpen=false;quitConfirmation.hidden=true;pauseCard.hidden=false;exitButton.focus();}
  exitButton.addEventListener('click',()=>{if(!paused)return;showSkills(false);settings.hidden=true;help.textContent='CONFIRM: ENTER / SPACE | CANCEL: SHIFT / ESC';quitOpen=true;quitConfirmation.hidden=false;pauseCard.hidden=true;chooseQuit(0);quitYes.focus();});
  [[quitYes,0],[quitNo,1]].forEach(([button,index])=>{button.addEventListener('pointerenter',()=>chooseQuit(index));button.addEventListener('focus',()=>chooseQuit(index));});
  quitYes.addEventListener('click',()=>{if(!quitOpen)return;setPaused(false);onQuit();});quitNo.addEventListener('click',cancelQuit);
  let paused = false;
  let previousInert = [];
  const skillsPanel = document.querySelector('#pause-skills-panel');
  const skillsButton = document.querySelector('#pause-skills-open');
  const weaponDividers = [...skillsPanel.querySelectorAll('.pause-weapon-divider')];
  const browser=document.createElement('div');browser.className='pause-ex-browser';
  const weaponList=document.createElement('nav');weaponList.className='pause-ex-list';weaponList.setAttribute('aria-label','Weapon EX skills');
  const skillDetail=document.createElement('div');skillDetail.className='pause-ex-detail';
  const noSkills=document.createElement('p');noSkills.hidden=true;noSkills.textContent='No equipped weapons have an EX Skill.';browser.append(noSkills);
  const weaponButtons=[],skillArticles=[];let selectedSkill=0;
  const iconSources=['../sprites/attacks/plana umbrella.png','../sprites/attacks/Weapon_Icon_Arisu.png','../sprites/attacks/Weapon_Icon_Kei.png',null,'../sprites/attacks/protocolsupernova.png','../sprites/attacks/Event 41 - Dakimakura.png','../sprites/attacks/Card Set.png','../sprites/attacks/Arius Student Handbook.png','../sprites/attacks/Event 46 - Swimming Tube.png','../sprites/attacks/Event 06 - Buff 3.png','../sprites/attacks/wakamo-bayonet.png','../sprites/attacks/Event 46 - Surfboard.png','../sprites/attacks/Beach Ball.png','../sprites/attacks/Bean Bag.png','../sprites/attacks/Misaki_UE.png','../sprites/attacks/Cheering Balloons.png','../sprites/attacks/Moustache Medal.png','../sprites/attacks/Bad Cooking.png','../sprites/attacks/Pretty Headband.png','../sprites/attacks/mustache wall.png','../sprites/attacks/Book Band.png','../sprites/attacks/Red_Winter_Icon.png','../sprites/attacks/Event 06 - Buff 6.png','../sprites/attacks/Rocket Firework.png','../sprites/attacks/Event 58 - Seashell.png','../sprites/attacks/Koyuki Ball.png','../sprites/attacks/Kurokage_Trophy_C1.png','../sprites/attacks/Event 52 - Garlic Oil Ramen.png','../sprites/attacks/Event 31 - Curry 3.png','../sprites/attacks/Moustache Medal.png','../sprites/attacks/Winter Season.png','../sprites/attacks/Shell.png','../sprites/attacks/Event 58 - Turtle Shell.png','../sprites/attacks/Dimensional Machine Parts.png','../sprites/attacks/wakamo-bayonet.png','../sprites/attacks/Alice_Armed_UE.png','../sprites/attacks/wakamo-bayonet.png','../sprites/attacks/Card Set.png'];
  function selectSkill(index){selectedSkill=index;weaponButtons.forEach((button,i)=>{button.classList.toggle('selected',i===index);button.setAttribute('aria-pressed',String(i===index));skillArticles[i].hidden=i!==index;});}
  weaponDividers.forEach((divider,index)=>{
    if(divider.dataset&&!divider.dataset.weapon)divider.dataset.weapon=['plana-umbrella','aris-laser','luminous-nova','princess-key','decagrammaton-ultimate'][index];
    const heading=divider.querySelector('h2'),name=heading.getAttribute?.('aria-label')||heading.textContent.trim(),article=divider.querySelector('article');
    registerEXReference(divider.dataset?.weapon,article);
    article.querySelector('div > p')?.remove(); // The diagram communicates the pattern without prose instructions.
    for(const title of article.querySelectorAll('h3'))if(title.textContent.trim()===name)title.remove();
    article.prepend(heading);skillArticles.push(article);skillDetail.append(article);
    const button=document.createElement('button');button.type='button';button.className='pause-ex-weapon';button.setAttribute('aria-label',name);
    const icon=document.createElement('canvas');icon.width=icon.height=96;icon.setAttribute('aria-hidden','true');
    const nameText=document.createElement('span');nameText.textContent=name;nameText.setAttribute('data-thin-text','');button.append(icon,nameText);
    if(divider.dataset?.weapon==='spiked-serve')drawSynergyIcon(icon,{id:'spiked-serve'});
    else if(divider.dataset?.weapon==='ace-of-spades')drawSynergyIcon(icon,{id:'ace-of-spades'});
    else if(divider.dataset?.weapon==='supercharged-bayonet')drawSynergyIcon(icon,{id:'supercharged-bayonet'});
    else if(divider.dataset?.weapon==='broken-regulations')drawSynergyIcon(icon,{id:'broken-regulations'});
    else if(divider.dataset?.weapon==='flattening-mustache')drawSynergyIcon(icon,{id:'flattening-mustache'});
    else if(divider.dataset?.weapon==='koyuki-ball')drawSynergyIcon(icon,{id:'koyuki-ball'});
    else if(index===3)drawSynergyIcon(icon,{id:'princess-key'});
    else {
      const image=new Image();image.onload=()=>{
        const crop=index===0?{x:100,y:228,width:68,height:304}:{x:0,y:0,width:image.naturalWidth,height:image.naturalHeight};
        const angle=(index===0?45:index===4?0:-45)*Math.PI/180,extent=(crop.width+crop.height)/Math.SQRT2,scale=86/extent;
        const context=icon.getContext('2d');context.save();context.translate(48,48);if(index===11)context.scale(-1,1);context.rotate(angle);
        context.drawImage(image,crop.x,crop.y,crop.width,crop.height,-crop.width*scale/2,-crop.height*scale/2,crop.width*scale,crop.height*scale);context.restore();
      };image.src=divider.dataset?.weapon==='senseis-fury'?'../sprites/attacks/Senseis Fury.png':divider.dataset?.weapon==='cleaning-and-clearing'?'../sprites/attacks/C_26C_Icon.png':divider.dataset?.weapon==='multi-launch-rocket-system'?'../sprites/attacks/MP_Firearm.png':divider.dataset?.weapon==='snow-queen-nagusa'?'../sprites/attacks/Nagusa_Icon_2.png':divider.dataset?.weapon==='frosted-beach'?'../sprites/attacks/Equipment_Icon_Necklace_Tier2.png':divider.dataset?.weapon==='cheerleading-practice'?'../sprites/attacks/Kotori_Cheerleader_Portrait.png':divider.dataset?.weapon==='summer-vacation'?'../sprites/attacks/Azusa_Swimsuit_Portrait.png':iconSources[index];
    }
    button.addEventListener('click',()=>selectSkill(index));
    button.addEventListener('keydown',event=>{if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();const visible=weaponButtons.map((button,i)=>button.hidden?-1:i).filter(i=>i>=0);if(!visible.length)return;const next=visible[(visible.indexOf(index)+(event.key==='ArrowDown'?1:-1)+visible.length)%visible.length];selectSkill(next);weaponButtons[next].focus();}});
    weaponButtons.push(button);weaponList.append(button);divider.remove();
  });
  skillsPanel.querySelector('.pause-skill-note')?.remove();browser.append(weaponList,skillDetail);skillsPanel.append(browser);selectSkill(0);
  const thinText = new Map();
  for (const element of skillsPanel.querySelectorAll('[data-thin-text]')) {
    const text = element.textContent;
    const graphic = document.createElement('canvas');
    element.replaceChildren(graphic);
    const renderer = createBitmapText(graphic, { variant: 'font2', scale: 1.5, outlineOverlap: 1, maxWidth: 320, wrap: element.tagName === 'P', highlightStats:element.tagName==='P' });
    renderer.setText(text);
    thinText.set(element, renderer);
    new ResizeObserver(() => renderer.setMaxWidth(Math.max(80, element.clientWidth))).observe(element);
  }
  // All pause actions share font2.png, consistent scale and a single-line baseline.
  for (const button of overlay.querySelectorAll('.pause-menu-card button, .pause-menu-card .pause-dev-link')) {
    const label = button.textContent.trim();
    const graphic = document.createElement('canvas');
    button.replaceChildren(graphic);
    button.setAttribute('aria-label', label);
    createBitmapText(graphic, { variant: 'font2', scale: 1.5, outlineOverlap: 1, wrap: false }).setText(label);
  }
  /** Update accessible bitmap copy without replacing its responsive canvas. */
  function setThinText(selector, text) {
    thinText.get(document.querySelector(selector)).setText(text);
  }

  /** Open the dedicated skill reference without resuming gameplay. */
  function showSkills(visible) {
    if(visible){const ids=equippedEXIds(getPlayer());weaponButtons.forEach((button,i)=>{button.hidden=!ids.has(weaponDividers[i].dataset?.weapon);});const first=weaponButtons.findIndex(button=>!button.hidden);selectSkill(first);skillDetail.hidden=first<0;noSkills.hidden=first>=0;}
    skillsPanel.hidden = !visible;
    document.querySelector('#pause-character-panel').hidden = visible;
    document.querySelector('.pause-menu-card').hidden = visible;
    skillsButton.setAttribute('aria-expanded', String(visible));
    (visible ? (weaponButtons[selectedSkill]||skillsButton) : skillsButton).focus({ preventScroll: true });
  }
  skillsButton.addEventListener('click', () => showSkills(true));
  document.querySelector('#pause-skills-back').addEventListener('click', () => showSkills(false));

  /** Refresh the selected weapon's reference and equipped state. */
  function refreshSkill() {
    const equipped = getPlayer().attackSlots?.some(item => item?.id === 'plana-umbrella');
    setThinText('#pause-skill-equipped', equipped ? 'Equipped' : "Available with Plana's Umbrella");
    setThinText('#pause-skill-effect',
      `Launches an open umbrella forward, knocking enemies aside and applying Flattened and stun for ${planaSkillSettings.stunSeconds} seconds.`);

  }

  // Crop the same transparent umbrella pose used by the attack-slot icon.
  const skillIcon = document.querySelector('#pause-skill-icon').getContext('2d');
  const umbrellaImage = new Image();
  umbrellaImage.onload = () => {
    skillIcon.clearRect(0, 0, 160, 160);
    skillIcon.save();
    skillIcon.translate(80, 80);
    skillIcon.rotate(Math.PI / 4);
    skillIcon.drawImage(umbrellaImage, 100, 228, 68, 304, -13.6, -60.8, 27.2, 121.6);
    skillIcon.restore();
  };
  umbrellaImage.src = new URL('../sprites/attacks/plana umbrella.png', import.meta.url).href;

  /** Refresh values and the holographic portrait for the controlled character. */
  function refresh() {
    const character = ensurePlayerStats(getPlayer());
    statsPanel.update(character);
    document.querySelector('#pause-exit-preview').hidden = !document.body.classList.contains('fullscreen-preview');
    volume.value = mainVolume.value;
    updateVolumeText();
    volume.style.setProperty('--volume-fill', `${volume.value}%`);
    refreshSkill();
  }

  /** Freeze game simulation without making the surrounding page inert. */
  function setPaused(enabled) {
    if (paused === enabled || (enabled && isBlocked())) return;
    paused = enabled;
    help.textContent=defaultHelp;quitOpen=false;quitConfirmation.hidden=true;pauseCard.hidden=false;
    releaseControls();
    overlay.hidden = !paused;
    pauseButton.setAttribute('aria-pressed', String(paused));
    if (paused) {
      onPause();
      refresh();
      showSkills(false);
      settings.hidden = true;
      document.querySelector('#pause-settings-toggle').setAttribute('aria-expanded', 'false');
      // Pause only the game surface; surrounding page/admin controls stay interactive.
      previousInert = [[canvas,canvas.inert]];
      canvas.inert = true;
      resume.focus({ preventScroll: true });
    } else {
      for (const [element, inert] of previousInert) element.inert = inert;
      previousInert = [];
      canvas.focus({ preventScroll: true });
    }
  }

  pauseButton.addEventListener('click', () => setPaused(true));
  resume.addEventListener('click', () => setPaused(false));
  /** Right-click backs out one menu level; at the pause root it resumes gameplay. */
  overlay.addEventListener('pointerdown', event => {
    if (event.button !== 2 || !paused) return;
    event.preventDefault();
    event.stopPropagation();
    if(quitOpen){cancelQuit();return;}
    if (!skillsPanel.hidden) showSkills(false);
    else if (!settings.hidden) {
      settings.hidden = true;
      document.querySelector('#pause-settings-toggle').setAttribute('aria-expanded', 'false');
      document.querySelector('#pause-settings-toggle').focus({ preventScroll: true });
    } else setPaused(false);
  });
  overlay.addEventListener('contextmenu', event => { event.preventDefault(); event.stopPropagation(); });
  document.querySelector('#pause-settings-toggle').addEventListener('click', event => {
    settings.hidden = !settings.hidden;
    event.currentTarget.setAttribute('aria-expanded', String(!settings.hidden));
  });
  volume.addEventListener('input', () => {
    mainVolume.value = volume.value;
    mainVolume.dispatchEvent(new Event('input', { bubbles: true }));
    updateVolumeText();
    volume.style.setProperty('--volume-fill', `${volume.value}%`);
  });
  document.querySelector('#pause-exit-preview').addEventListener('click', () => {
    setPaused(false);
    document.querySelector('#exit-fullscreen-preview').click();
  });
  window.addEventListener('keydown', event => {
    if(quitOpen&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.repeat){
      if(['Escape','Shift','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter',' ','Tab'].includes(event.key)){
        event.preventDefault();event.stopImmediatePropagation();
        if(event.key==='Escape'||event.key==='Shift')cancelQuit();
        else if(event.key==='Enter'||event.key===' ')(quitChoice===0?quitYes:quitNo).click();
        else{chooseQuit(1-quitChoice);(quitChoice===0?quitYes:quitNo).focus();}return;
      }
    }
    if (event.key !== 'Escape' || event.repeat || isBlocked() || event.ctrlKey || event.metaKey || event.altKey) return;
    if(event.target!==canvas&&event.target!==pauseButton&&!overlay.contains?.(event.target))return;
    event.preventDefault();
    event.stopImmediatePropagation();
    setPaused(!paused);
  }, true);
  return { get paused() { return paused; } };
}
