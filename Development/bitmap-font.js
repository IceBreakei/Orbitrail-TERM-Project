import { font21Metrics } from './font21-metrics.js';
import { font2Metrics } from './font2-metrics.js';
import { thinFontMetrics } from './font-thin-metrics.js';
import { fontMetrics } from './font-metrics.js';
const highlightedGlyphs=new Map();

/** Important EX values/effects use yellow ink, without changing the wording or wrapping. */
export function statHighlightRanges(text) {
  const ranges=[...text.matchAll(/\d+(?:\.\d+)?\s*(?:%|×|x\b)?|\b(?:seconds?|critical chance|noncritical|stunning|knocking enemies aside|unlimited piercing|stored[- ]charge|ATK)\b/gi)]
    .map(match=>({start:match.index,end:match.index+match[0].length}));
  const custom=[];
  if(/Increase regular student spawns/.test(text)){
    for(const m of text.matchAll(/\d+%/g))custom.push({start:m.index,end:m.index+m[0].length,color:'red'});
    for(const m of text.matchAll(/1 Credit|every \d+/g)){if(text.includes(' 5% ')?m[0]!=='1 Credit':m[0]==='1 Credit')continue;const number=m[0].match(/\d+/);custom.push({start:m.index+number.index,end:m.index+number.index+number[0].length,color:'green'});}
  }
  for(const [phrase,color]of [["Don't do it.",'red'],['Are you sure about this?','yellow']]){const start=text.indexOf(phrase);if(start>=0)custom.push({start,end:start+phrase.length,color});}
  return [...custom,...ranges];
}

/** Tint bright glyph ink once and preserve the original dark outline and transparency. */
function yellowGlyph(image,glyph,variant,character,color='yellow') {
  const key=`${variant}:${character}:${color}`;if(highlightedGlyphs.has(key))return highlightedGlyphs.get(key);
  const tile=document.createElement('canvas');tile.width=glyph.width;tile.height=glyph.height;
  const context=tile.getContext('2d',{willReadFrequently:true});
  context.drawImage(image,glyph.x,glyph.y,glyph.width,glyph.height,0,0,glyph.width,glyph.height);
  const pixels=context.getImageData(0,0,tile.width,tile.height);
  for(let i=0;i<pixels.data.length;i+=4)if(pixels.data[i]>160&&pixels.data[i+1]>160&&pixels.data[i+2]>160) {
    const ink=color==='red'?[255,105,115]:color==='green'?[115,255,155]:[255,225,90];
    pixels.data[i]=ink[0];pixels.data[i+1]=ink[1];pixels.data[i+2]=ink[2];
  }
  context.putImageData(pixels,0,0);highlightedGlyphs.set(key,tile);return tile;
}

/** Return tight glyph bounds so only the dark outlines meet between letters. */
export function glyphRectangle(character) {
  return fontMetrics[character] || fontMetrics['?'];
}

/** Render crisp HUD text from the supplied font sheet, refreshing only on changes. */
export function createBitmapText(canvas, { scale = 2, outlineOverlap = 1, spaceWidth = 3, fitWidth = null, variant = 'regular', maxWidth = null, wrap = true, highlightStats = false, inkColor = null } = {}) {
  canvas.setAttribute('data-bitmap-text','');
  const image = new Image();
  let loaded = false;
  let text = '';
  const sourceScale = variant === 'font21' ? .25 : 1;
  const lineHeight = variant === 'font21' ? 24 : 20;
  const glyphFor = character => variant === 'font21' ? font21Metrics[character] || font21Metrics['?'] : variant === 'font2' ? font2Metrics[character] || font2Metrics['?'] : variant === 'thin' ? thinFontMetrics[character] || thinFontMetrics['?'] : glyphRectangle(character);

  function render() {
    // EDIT scale/outlineOverlap via options: 2x glyphs, one source outline pixel overlap.
    const lines = [''];
    const measure = value => [...value].reduce((sum, c) => sum + (c === ' ' ? spaceWidth : glyphFor(c).width * sourceScale - outlineOverlap), outlineOverlap) * scale;
    for (const word of text.split(' ')) {
      const index = lines.length - 1;
      const next = lines[index] ? `${lines[index]} ${word}` : word;
      if (wrap && maxWidth && lines[index] && measure(next) > maxWidth) lines.push(word);
      else lines[index] = next;
    }
    canvas.width = Math.max(1, ...lines.map(measure));
    canvas.height = lineHeight * scale * lines.length;
    canvas.style.width = fitWidth || `${canvas.width}px`;
    canvas.style.height = fitWidth ? 'auto' : `${canvas.height}px`;
    canvas.setAttribute('aria-label', text);
    if (!loaded) return;
    const context = canvas.getContext('2d');
    context.imageSmoothingEnabled = false;
    let lineStart=0;const highlights=statHighlightRanges(text).filter(range=>highlightStats||range.color);
    lines.forEach((line, row) => {
      let x = 0,index=lineStart;
      for (const character of line) {
        if (character !== ' ') {
          const glyph = glyphFor(character);
          const highlighted=highlights.find(range=>index>=range.start&&index<range.end)||(inkColor?{color:inkColor}:null);
          const source=highlighted?yellowGlyph(image,glyph,variant,character,highlighted.color):image;
          context.drawImage(source, highlighted?0:glyph.x, highlighted?0:glyph.y, glyph.width, glyph.height,
            x * scale, (row * lineHeight + glyph.offsetY * sourceScale) * scale, glyph.width * sourceScale * scale, glyph.height * sourceScale * scale);
        }
        x += character === ' ' ? spaceWidth : glyphFor(character).width * sourceScale - outlineOverlap;
        index+=character.length;
      }
      lineStart+=line.length+1;
    });
  }

  image.onload = () => { loaded = true; render(); };
  image.src = new URL(variant === 'font21' ? '../sprites/font2.1.png' : variant === 'font2' ? '../sprites/font2.png' : variant === 'thin' ? '../sprites/font-thin.png' : '../sprites/font.png', import.meta.url).href;
  return {
    setMaxWidth(value) { maxWidth = value; render(); },
    setScale(value) { scale = Math.max(.1, Number(value)||1); render(); },
    setText(value) {
      if (text === value) return;
      text = value;
      render();
    }
  };
}
