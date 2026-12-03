import {isAdmin} from '../admin-access.js';
import {isSecondaryDeveloper} from '../secondary-account.js';
const accessKey='orbitrail.nora-development';
/** A local tools gate only; Firebase identities and server permissions are unchanged. */
export function hasDevelopmentAccess(user,storage=globalThis.sessionStorage){
 if(isAdmin(user))return true;
 if(!isSecondaryDeveloper(user))return false;
 try{return storage?.getItem(accessKey)===user.uid;}catch{return false;}
}
export function unlockNoraDevelopment(user,password,storage=globalThis.sessionStorage){
 if(!isSecondaryDeveloper(user)||password!=='0512')return false;
 try{storage.setItem(accessKey,user.uid);return true;}catch{return false;}
}
export function promptDevelopmentPassword(){return new Promise(resolve=>{
 const shade=document.createElement('div');shade.className='development-access-shade';
 const dialog=document.createElement('form');dialog.className='development-access-dialog';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','Development access');
 const label=document.createElement('label');label.textContent='Development password';
 const input=document.createElement('input');input.type='password';input.autocomplete='off';input.inputMode='numeric';label.append(input);
 const submit=document.createElement('button');submit.type='submit';submit.textContent='Enter';
 const cancel=document.createElement('button');cancel.type='button';cancel.textContent='Cancel';
 function finish(value){shade.remove();resolve(value);}
 dialog.append(label,submit,cancel);shade.append(dialog);document.body.append(shade);input.focus();
 dialog.addEventListener('submit',event=>{event.preventDefault();finish(input.value);});cancel.addEventListener('click',()=>finish(null));dialog.addEventListener('keydown',event=>{event.stopPropagation();if(event.key==='Escape'){event.preventDefault();finish(null);}});
 });}
