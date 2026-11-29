import { createBitmapText } from './bitmap-font.js';
import { armorySections, armoryIcon } from './armory-menu.js';
import { hasRecordedContentUnlock } from './item-catalog.js';
import { achievementCatalog } from './achievement-catalog.js';

export function createAchievementsMenu({panel,onBack}){
 const buttons=[...panel.querySelectorAll('[data-achievement-action]')];
 let selected=0,category=0,listOpen=false,rows=[],rowIndex=0;
 const categories=['General','Character Specific'];
 function text(node,value,{wrap=false,color=null}={}){
  const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');
  node.replaceChildren(canvas);node.setAttribute('aria-label',value);
  createBitmapText(canvas,{variant:'font2',scale:1,wrap,maxWidth:wrap?570:null,inkColor:color}).setText(value);
 }
 function node(tag,cls,parent){const element=document.createElement(tag);element.className=cls;parent?.append(element);return element;}
 for(const label of panel.querySelectorAll('[data-achievement-text]'))text(label,label.textContent);
 const view=node('section','achievement-list-view',panel);view.hidden=true;view.setAttribute('aria-label','Achievement list');
 text(node('h2','achievement-heading',view),'Achievements');
 const totals=node('div','achievement-totals',view);
 const selector=node('div','achievement-category',view);
 function button(label,cls,parent,action){const b=node('button',cls,parent);b.type='button';text(b,label);b.addEventListener('click',action);return b;}
 button('<','achievement-category-arrow',selector,()=>changeCategory(-1));
 const categoryLabel=node('div','achievement-category-label',selector);
 button('>','achievement-category-arrow',selector,()=>changeCategory(1));
 const scroll=node('div','achievement-scroll',view);scroll.setAttribute('role','list');
 button('Back','achievement-back',view,back);
 text(node('footer','achievement-help',view),'RIGHT CLICK / SHIFT: Back');
 function select(index){selected=index;buttons.forEach((b,i)=>b.classList.toggle('selected',i===index));}
 function selectRow(index){rowIndex=index;rows.forEach((r,i)=>r.classList.toggle('selected',i===index));}
 function render(){
  const catalog=achievementCatalog(armorySections(),hasRecordedContentUnlock),earned=catalog.filter(a=>a.complete).length;
  totals.replaceChildren();text(node('div','',totals),`Unlocked: ${earned} / ${catalog.length}`);text(node('div','',totals),`Completion: ${catalog.length?Math.floor(earned/catalog.length*100):0}%`);
  text(categoryLabel,categories[category]);scroll.replaceChildren();rows=[];
  for(const achievement of catalog.filter(a=>a.category===categories[category])){
   const row=node('article','achievement-row',scroll);row.setAttribute('role','listitem');row.tabIndex=0;
   row.setAttribute('aria-label',`${achievement.complete?achievement.title:'Locked achievement'}. ${achievement.objective} Reward: ${achievement.reward.name}. ${achievement.complete?'Completed':'Locked'}`);
   const icon=node('div','achievement-symbol',row);
   if(!achievement.complete)text(icon,'?');
   else if(achievement.character){const image=node('img','',icon);image.src=`../sprites/${achievement.character}_Portrait.png`;image.alt=achievement.character;}
   else {const trophy=node('img','',icon);trophy.alt='Achievement';trophy.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#ffe16a" stroke-width="5" stroke-linejoin="round"><path fill="#b88124" d="M18 10h28v16c0 18-28 18-28 0z"/><path d="M18 14H8v10c0 10 10 13 14 13m24-23h10v10c0 10-10 13-14 13M32 40v13m-12 3h24"/></g></svg>');}
   const body=node('div','achievement-copy',row);text(node('h3','',body),achievement.complete?achievement.title:'????',{color:'yellow'});
   text(node('div','achievement-objective',body),achievement.objective,{wrap:true});
   const reward=node('div','achievement-reward',row);reward.append(armoryIcon(achievement.reward));reward.title=achievement.reward.name;
   const status=node('span',`achievement-status ${achievement.complete?'complete':'locked'}`,reward);status.setAttribute('aria-hidden','true');status.textContent=achievement.complete?'\u2713':'\uD83D\uDD12';
   const index=rows.length;row.addEventListener('pointerenter',()=>selectRow(index));row.addEventListener('focus',()=>selectRow(index));rows.push(row);
  }
  selectRow(0);scroll.scrollTop=0;
 }
 function changeCategory(step){category=(category+step+categories.length)%categories.length;render();}
 function openList(){listOpen=true;view.hidden=false;panel.classList.add('show-achievement-list');render();rows[0]?.focus();}
 function back(){if(listOpen){listOpen=false;view.hidden=true;panel.classList.remove('show-achievement-list');buttons[0].focus();}else close();}
 function close(){listOpen=false;view.hidden=true;panel.classList.remove('show-achievement-list');panel.hidden=true;onBack();}
 buttons.forEach((b,i)=>{b.addEventListener('pointerenter',()=>select(i));b.addEventListener('focus',()=>select(i));b.addEventListener('click',()=>{select(i);if(b.dataset.achievementAction==='quit')close();else if(b.dataset.achievementAction==='achievements')openList();});});
 panel.addEventListener('contextmenu',event=>{if(panel.hidden)return;event.preventDefault();event.stopImmediatePropagation();back();});
 return {get active(){return !panel.hidden;},open(){panel.hidden=false;select(0);buttons[0].focus();},close,handleKey(event){
  if(['Escape','Shift'].includes(event.key)){event.preventDefault();event.stopImmediatePropagation();back();return;}
  if(listOpen){
   if(['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();event.stopImmediatePropagation();changeCategory(event.key==='ArrowLeft'?-1:1);rows[0]?.focus();}
   else if(['ArrowUp','ArrowDown','Home','End'].includes(event.key)){event.preventDefault();event.stopImmediatePropagation();selectRow(event.key==='Home'?0:event.key==='End'?rows.length-1:Math.max(0,Math.min(rows.length-1,rowIndex+(event.key==='ArrowUp'?-1:1))));rows[rowIndex]?.focus();rows[rowIndex]?.scrollIntoView?.({block:'nearest'});}
   return;
  }
  if(['ArrowUp','ArrowDown'].includes(event.key)){event.preventDefault();event.stopImmediatePropagation();select((selected+(event.key==='ArrowUp'?-1:1)+buttons.length)%buttons.length);buttons[selected].focus();}
  else if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopImmediatePropagation();buttons[selected].click();}
 }};
}
