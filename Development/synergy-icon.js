import {drawAceCard} from './ace-card-art.js';
const imageCache=new Map();
/** Load the original PNGs once; compose crossed icons directly instead of embedding SVG images. */
export function drawSynergyIcon(canvas,item,isCurrent=()=>true) {
  if(item?.id==='spiked-serve'){
    const source='../sprites/attacks/Beach Ball.png';if(!imageCache.has(source)){const image=new Image();image.src=source;imageCache.set(source,image.decode().then(()=>image));}imageCache.get(source).then(image=>{if(!isCurrent())return;const ctx=canvas.getContext('2d'),d=Math.min(canvas.width,canvas.height);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.translate(canvas.width/2,canvas.height/2);ctx.fillStyle='#ff6800';ctx.beginPath();ctx.moveTo(-d*.4,d*.3);ctx.lineTo(-d*.45,-d*.2);ctx.lineTo(-d*.2,-d*.1);ctx.lineTo(-d*.1,-d*.49);ctx.lineTo(d*.08,-d*.22);ctx.lineTo(d*.32,-d*.46);ctx.lineTo(d*.45,d*.25);ctx.closePath();ctx.fill();ctx.shadowColor='#ffbb36';ctx.shadowBlur=d*.08;ctx.drawImage(image,-d*.32,-d*.22,d*.64,d*.64);ctx.restore();}).catch(()=>{});return true;
  }
  if(item?.id==='ace-of-spades'){
    const source='../sprites/attacks/Card Set.png';if(!imageCache.has(source)){const image=new Image();image.src=source;imageCache.set(source,image.decode().then(()=>image));}imageCache.get(source).then(image=>{if(!isCurrent())return;const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,d=Math.min(w,h);ctx.clearRect(0,0,w,h);['J','Q','K','A'].forEach((rank,i)=>{ctx.save();ctx.translate(w*.5+(i-1.5)*d*.1,h*.55);ctx.rotate((i-1.5)*.22);drawAceCard(ctx,image,d*.43,d*.57,rank,'spade');ctx.restore();});}).catch(()=>{});return true;
  }
  if(item?.id==='supercharged-bayonet'){
    const source='../sprites/attacks/wakamo-bayonet.png';if(!imageCache.has(source)){const image=new Image();image.src=source;imageCache.set(source,image.decode().then(()=>image));}imageCache.get(source).then(image=>{if(!isCurrent())return;const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,d=Math.min(w,h);ctx.clearRect(0,0,w,h);ctx.save();const arcs=[[[.13,.35],[.06,.23],[.22,.26],[.18,.09],[.36,.16]],[[.43,.10],[.55,.04],[.58,.18],[.73,.11],[.69,.27]],[[.82,.25],[.95,.33],[.83,.41],[.96,.48],[.84,.57]],[[.88,.65],[.95,.79],[.79,.74],[.82,.93],[.65,.85]],[[.55,.89],[.43,.97],[.42,.81],[.26,.89],[.31,.73]],[[.18,.72],[.05,.65],[.17,.56],[.04,.47],[.18,.44]]];ctx.shadowColor='#269fff';ctx.shadowBlur=d*.07;for(const [color,width]of [['#299fff',d*.05],['#b9f1ff',d*.018]]){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin='miter';ctx.lineCap='round';for(const arc of arcs){ctx.beginPath();arc.forEach(([x,y],i)=>i?ctx.lineTo(w*x,h*y):ctx.moveTo(w*x,h*y));ctx.stroke();}}ctx.shadowBlur=0;ctx.translate(w/2,h/2);ctx.rotate(-Math.PI/4-Math.PI*.75);const size=d*.78;ctx.drawImage(image,8,8,370,392,-size/2,-size*392/370/2,size,size*392/370);ctx.restore();}).catch(()=>{});return true;
  }
  if(item?.id==='broken-regulations'){
    const sources=['../sprites/attacks/Arius Student Handbook.png','../sprites/attacks/wakamo-bayonet.png'];
    Promise.all(sources.map(source=>{if(!imageCache.has(source)){const image=new Image();image.src=source;imageCache.set(source,image.decode().then(()=>image));}return imageCache.get(source);})).then(([book,blade])=>{if(!isCurrent())return;const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,d=Math.min(w,h);ctx.clearRect(0,0,w,h);for(const side of [-1,1]){ctx.save();ctx.translate(w/2+side*d*.055,h/2);ctx.rotate(side*.12);ctx.beginPath();ctx.rect(side<0?-d/2:0,-d/2,d/2,d);ctx.clip();ctx.drawImage(book,48,12,200,228,-d*.36,-d*.41,d*.72,d*.82);ctx.restore();}ctx.save();ctx.translate(w/2,h/2);ctx.rotate(-Math.PI/4);ctx.strokeStyle='#d4f7ff';ctx.lineWidth=d*.09;ctx.beginPath();ctx.arc(0,0,d*.37,-2.5,.4);ctx.stroke();ctx.rotate(-Math.PI*.75);const scale=d*.95/470;ctx.drawImage(blade,8,8,370,392,-329*scale,-43*scale,370*scale,392*scale);ctx.restore();}).catch(()=>{});return true;
  }
  if(item?.id==='flattening-mustache'){
    const source='../sprites/attacks/Moustache Medal.png';if(!imageCache.has(source)){const image=new Image();image.src=source;imageCache.set(source,image.decode().then(()=>image));}
    imageCache.get(source).then(image=>{if(!isCurrent())return;const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(w*.38,h*.62);const radius=Math.min(w,h)*.32,glow=ctx.createRadialGradient(0,0,0,0,0,radius);glow.addColorStop(0,'#fff7ad');glow.addColorStop(.5,'#ffbd4a');glow.addColorStop(1,'#f4772c');ctx.fillStyle=glow;ctx.strokeStyle='#de5d28';ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<20;i++){const a=i*Math.PI/10,r=radius*(i%2?.56:1);if(i)ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);else ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();const size=Math.min(w,h)*.72;ctx.drawImage(image,62,27,206,201,w*.53-size/2,h*.45-size*201/206/2,size,size*201/206);}).catch(()=>{});return true;
  }
  if(item?.id==='koyuki-ball'){
    const source='../sprites/attacks/Koyuki Ball.png';
    if(!imageCache.has(source)){const image=new Image();image.src=source;imageCache.set(source,image.decode().then(()=>image));}
    imageCache.get(source).then(image=>{if(!isCurrent())return;const ctx=canvas.getContext('2d'),radius=Math.min(canvas.width,canvas.height)*.43;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.translate(canvas.width/2,canvas.height/2);ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.clip();ctx.drawImage(image,123,50,384,384,-radius,-radius,radius*2,radius*2);ctx.restore();}).catch(()=>{});return true;
  }
  if(item?.id!=='princess-key')return false;
  const layers=[
    {id:'aris-laser',name:'Arisu',angle:-Math.PI/4,color:'#65cfff',crop:[138,12,678,217]},
    {id:'luminous-nova',name:'Kei',angle:-3*Math.PI/4,color:'#ff71d5',crop:[130,2,716,226]}
  ];
  layers.sort((a,b)=>Number(a.id===item.synergyTopWeaponId)-Number(b.id===item.synergyTopWeaponId));
  Promise.all(layers.map(layer=>{
    const source=`../sprites/attacks/Weapon_Icon_${layer.name}.png`;
    if(!imageCache.has(source)) {
      const image=new Image();image.src=source;
      imageCache.set(source,image.decode().then(()=>image));
    }
    return imageCache.get(source);
  })).then(images=>{
    if(!isCurrent())return;
    const context=canvas.getContext('2d');context.clearRect(0,0,canvas.width,canvas.height);
    layers.forEach((layer,index)=>{
      const [x,y,width,height]=layer.crop;
      const bound=(width+height)/Math.SQRT2,scale=canvas.width*.86/bound;
      context.save();context.translate(canvas.width/2,canvas.height/2);context.rotate(layer.angle);
      context.shadowColor=layer.color;
      // Icons are composed once: layered silhouette glows remain vivid at small HUD sizes.
      for(const blur of [.09,.045,0]) {
        context.shadowBlur=canvas.width*blur;
        context.drawImage(images[index],x,y,width,height,-width*scale/2,-height*scale/2,width*scale,height*scale);
      }
      context.restore();
    });
  }).catch(()=>{});
  return true;
}
