/** Swept circle against the rig's opaque row rectangles; gaps between limbs remain traversable. */
export function drumbarkaBlocks(boxes,x,y,radius=0){return boxes.some(b=>{const dx=Math.max(b.left-x,0,x-b.right),dy=Math.max(b.top-y,0,y-b.bottom);return dx*dx+dy*dy<radius*radius||(radius===0&&x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom);});}
export function resolveDrumbarkaMotion(boxes,from,to,radius){if(!boxes.length)return {...to};let x=from.x,y=from.y;const steps=Math.max(1,Math.ceil(Math.hypot(to.x-x,to.y-y)/Math.max(2,Math.min(8,radius/2)))),dx=(to.x-x)/steps,dy=(to.y-y)/steps;
 // A moving joint may overlap an actor; allow escape rather than trapping it inside.
 if(drumbarkaBlocks(boxes,x,y,radius))return {...to};
 for(let i=0;i<steps;i++){if(!drumbarkaBlocks(boxes,x+dx,y,radius))x+=dx;if(!drumbarkaBlocks(boxes,x,y+dy,radius))y+=dy;}return {x,y};}
