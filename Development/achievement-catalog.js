/** Achievement rows follow the actual equipment unlock objectives, including temporary ones. */
const named={
 'corporation-pin':['Big Hoarder','big-hoarder'],
 'ninja-earrings':['Part Hunter','part-hunter'],
 'magusa-figuring':['Skill Issue','skill-issue'],
 'mooncakes':['Yum~','yum'],
 'golden-wristband':['No Touchy','no-touchy'],
 'yuuka-headband':['Pajama Party','pajama-party'],
 'summer-sunglasses':['Shades Galore','shades-galore'],
 'crafter-glass-panels':["Please Don't Fail",'please-dont-fail'],
 'mint-choco-parfait':['Very Minty','very-minty'],
 'jtf-armband':['Student Council Order!','student-council-order'],
 'thread-spool':['Unspooled','unspooled'],
 'overheated-overclocking':["It's Safe I Swear",'its-safe-i-swear'],
 'water-dousing':['Soaking!','soaking'],
 'certificate-scraps':['Too Good','too-good'],
 'prophet-core':['Power of Skills','power-of-skills'],
 'opera-glass':['Decked Out','decked-out']
};
export function achievementCatalog(sections,hasUnlock){
 return sections.filter(section=>['weapon','item'].includes(section.type)).flatMap(section=>
  section.entries.filter(item=>item.defaultUnlocked!==true).map(reward=>{
   const objective=reward.unlockObjective||(reward.id==='malkuth-hat'?'Defeat Arisu.':'Unlock this equipment.');
   const character=/\bPlana\b/i.test(objective)?'Plana':/\bArona\b/i.test(objective)?'Arona':null;
   const title=named[reward.id]?.[0]||`Unlock ${reward.name}`;
   const complete=hasUnlock(reward.id)||Boolean(named[reward.id]&&hasUnlock(`achievement:${named[reward.id][1]}`));
   return {id:reward.id,title,objective,character,category:character?'Character Specific':'General',reward,complete};
  }));
}
