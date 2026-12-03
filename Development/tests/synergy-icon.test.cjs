const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const draws=[],glows=[],angles=[];
const c=vm.createContext({Image:class{decode(){return Promise.resolve()}}});
vm.runInContext(fs.readFileSync('Development/synergy-icon.js','utf8').replace(/^import .*;\r?\n/gm,'').replaceAll('export ',''),c);
const context={clearRect(){},save(){},restore(){},translate(){},rotate(angle){angles.push(angle)},drawImage(image){draws.push(image.src);glows.push(this.shadowColor)}};
c.canvas={width:128,height:128,getContext:()=>context};
(async()=>{
 for(const [top,name] of [['aris-laser','Arisu'],['luminous-nova','Kei']]) {
  draws.length=0;glows.length=0;angles.length=0;c.item={id:'princess-key',synergyTopWeaponId:top};
  vm.runInContext('drawSynergyIcon(canvas,item)',c);await new Promise(resolve=>setImmediate(resolve));
  assert(draws.at(-1).includes(name));assert(glows.includes('#65cfff'));assert(glows.includes('#ff71d5'));assert.equal(draws.length,6);assert.equal(angles.length,2);assert(angles.every(angle=>Math.sin(angle)<0),"Both native right-facing barrels point upward");
 }
 let clips=0;context.beginPath=()=>{};context.arc=()=>{};context.clip=()=>{clips++;};draws.length=0;c.item={id:'koyuki-ball'};assert(vm.runInContext('drawSynergyIcon(canvas,item)',c));await new Promise(resolve=>setImmediate(resolve));assert.equal(clips,1);assert(draws[0].endsWith('Koyuki Ball.png'));console.log('PASS Koyuki Ball icon circle clips the white sprite corners');
 const order=[];context.createRadialGradient=()=>({addColorStop(){}});for(const name of ['moveTo','lineTo','closePath','stroke'])context[name]=()=>{};context.fill=()=>order.push('explosion');const previousDraw=context.drawImage;context.drawImage=function(image){order.push('medal');previousDraw.call(this,image);};c.item={id:'flattening-mustache'};assert(vm.runInContext('drawSynergyIcon(canvas,item)',c));await new Promise(resolve=>setImmediate(resolve));assert.deepEqual(order,['explosion','medal']);assert(draws.at(-1).endsWith('Moustache Medal.png'));console.log('PASS medal icon over small procedural explosion');
 console.log('PASS: both colored glow passes render and first-MAX weapon is drawn last.');
})().catch(error=>{console.error(error);process.exitCode=1});
