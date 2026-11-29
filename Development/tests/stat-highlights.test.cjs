const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');let output;
const c=vm.createContext({document:{createElement:()=>({getContext:()=>({drawImage(){},getImageData(){return {data:new Uint8ClampedArray([255,255,255,255,40,20,45,255])}},putImageData(data){output=data.data}})})}});
vm.runInContext(fs.readFileSync('Development/bitmap-font.js','utf8').replace(/^import .*;\r?\n/gm,'').replaceAll('export ','').replaceAll('import.meta.url',"'file:///Development/bitmap-font.js'"),c);
const text='Gain 51% damage and 22.3% critical chance for 25 seconds. Hits every 0.6 seconds; unlimited piercing.';
c.text=text;const ranges=vm.runInContext('statHighlightRanges(text)',c),marked=ranges.map(r=>text.slice(r.start,r.end).trim());
for(const expected of ['51%','22.3%','critical chance','25','seconds','0.6','unlimited piercing'])assert(marked.includes(expected));
vm.runInContext('yellowGlyph({}, {x:0,y:0,width:2,height:1},"font2","A")',c);
assert.deepEqual([...output],[255,225,90,255,40,20,45,255]);
console.log('PASS: important stats/effects highlighted and dark bitmap outlines preserved.');

for(const [color,rgb]of [['red',[255,105,115]],['green',[115,255,155]]]){c.color=color;vm.runInContext('yellowGlyph({}, {x:0,y:0,width:2,height:1},"font2","A",color)',c);assert.deepEqual([...output],[...rgb,255,40,20,45,255]);}
for(const [value,phrase,color]of [["Increase regular student spawns, and students become 5% stronger. Gain 1 Credit for every 5 targets defeated since taking this item.",'5%','red'],["Increase regular student spawns, and students become 5% stronger. Gain 1 Credit for every 5 targets defeated since taking this item.",'1','green'],["Increase regular student spawns more, and students become 15% stronger. Gain 1 Credit for every 4 targets defeated since taking this item.",'4','green'],["Are you sure about this?",'Are you sure about this?','yellow'],["Don't do it.","Don't do it.",'red']]){c.value=value;const r=vm.runInContext('statHighlightRanges(value)',c);assert(r.some(x=>x.color===color&&value.slice(x.start,x.end)===phrase));}
console.log('PASS Mastery strength/warnings red, rewards green and caution yellow without recoloring dark outlines');
