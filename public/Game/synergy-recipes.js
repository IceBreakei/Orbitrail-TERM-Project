/** Implemented MAX-level weapon pairs offered by the Golden Crafter. */
export const synergyRecipes = [{
  id:'princess-key',ingredients:['aris-laser','luminous-nova'],
  result:{id:'princess-key',attackType:'Multishot',ranged:true,name:'The Princess and the Key',level:1,maxLevel:1,isSynergy:true,exSkill:true,
    icon:'../sprites/attacks/Weapon_Icon_Arisu.png'},
  description:'An aimable rapid-fire plasma spread. Each bullet can critically hit and lightly knock enemies back. Unaffected by Haste.'
},{
 id:'mustache-wall',ingredients:['moustache-medal','cheering-balloons'],
 result:{id:'mustache-wall',name:'Mustache Wall',exSkill:true,skillName:'Mustache Wall',attackType:'Melee',ranged:false,level:1,maxLevel:1,isSynergy:true,consumedWeaponIds:['moustache-medal','cheering-balloons'],icon:'../sprites/attacks/mustache wall.png',iconFit:true},
 description:'A Synnergy of Mustache Medal and Cheering Balloons. Summon four permanent inflatable mustache walls. Aim to rotate them. Flat characters gain 20% size and damage. Walls have a 10% chance to erase non-boss projectiles.'
},{
 id:'full-house',ingredients:['student-handbook','throwing-cards'],
 result:{id:'full-house',name:'Full House',attackType:'Melee',ranged:false,level:1,maxLevel:1,isSynergy:true,exSkill:false,usesCards:true,weaponTags:['card'],consumedWeaponIds:['student-handbook','throwing-cards'],icon:'../sprites/attacks/Shop Card.png',iconFit:true},
 description:'A Synnergy of Student Handbook and Throwing Cards. Full Deck, Student Council Too! One permanent ring of six handbooks, with two cards orbiting farther out. Unaffected by Haste.'
},{
 id:'red-winter-maids',ingredients:['moustache-medal','maid-force'],
 result:{id:'red-winter-maids',name:'Red Winter Maids',attackType:'Multishot',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Soviet Cleanliness',consumedWeaponIds:['moustache-medal','maid-force'],icon:'../sprites/attacks/Red_Winter_Icon.png',iconFit:true},
 description:"A Synnergy of Mustache Medal and Maid Force. Don't underestimate the soviet maids. Fire wide slashes forward and plasma volleys backward."
},{
 id:'actually-a-bomb',ingredients:['luminous-nova','bean-bag-bomb'],
 result:{id:'actually-a-bomb',name:'Its actually a bomb!',attackType:'Multishot',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Nuclear Armageddon',consumedWeaponIds:['luminous-nova','bean-bag-bomb'],icon:'../sprites/attacks/Event 06 - Buff 6.png',iconFit:true},
 description:'A Synnergy of Luminous Nova and Bean Bag Bomb. Its an Improvised Explosive Device!!! Throw five staggered bombs around you, creating large explosions on impact.'
},{
 id:'destroyer-of-taste',ingredients:['bad-cooking','saint-predator'],
 result:{id:'destroyer-of-taste',name:'Destroyer of Taste',attackType:'Multishot',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Its... something alright...',consumedWeaponIds:['bad-cooking','saint-predator'],icon:'../sprites/attacks/Rocket Firework.png',iconFit:true},
 description:'A Synnergy of Bad Cooking and Saint Predator. The food tastes like crap and there is no hope. Bubble Shield also slows targets by 30%. Rain missiles across the screen.'
},{
 id:'seaside-chaos',ingredients:['throwing-cards','time-to-surf'],
 result:{id:'seaside-chaos',name:'Seaside Chaos',attackType:'Melee',ranged:false,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Whats Surfing',consumedWeaponIds:['throwing-cards','time-to-surf'],icon:'../sprites/attacks/Event 58 - Seashell.png',iconFit:true},
 description:'A large Surfboard that deals high critical damage, and summons falling shells. A Synnergy of Throwing Cards and Time to Surf.'
},{
 id:'koyuki-ball',ingredients:['maid-force','cheering-balloons'],
 result:{id:'koyuki-ball',name:'Koyuki Ball',attackType:'Ranged',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'KOYUKI!',consumedWeaponIds:['maid-force','cheering-balloons'],icon:'../sprites/attacks/Koyuki Ball.png',iconFit:true,iconCrop:{x:123,y:50,width:384,height:384}},
 description:'Play ball! The more you play, the longer it stays. Kick balls to extend their lives and release expanding Maid Force pulses.'
},{
 id:'one-hundred-ghost-tales',ingredients:['maid-force','bad-cooking'],
 result:{id:'one-hundred-ghost-tales',name:'One Hundred Ghost Tales',attackType:'Ranged',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:"Fox's wraith",consumedWeaponIds:['maid-force','bad-cooking'],icon:'../sprites/attacks/Kurokage_Trophy_C1.png',iconFit:true},
 description:'Summons Myouki Kurokage. Vortices continuously damage and slow targets by 30%. Targets defeated inside have a 30% chance to heal up to 5% Max HP.'
},{
 id:'elite-cooking',ingredients:['molotov-cocktail','bad-cooking'],
 result:{id:'elite-cooking',name:'Elite Cooking',attackType:'Ranged',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'TASTE MY COOKING!',consumedWeaponIds:['molotov-cocktail','bad-cooking'],icon:'../sprites/attacks/Event 52 - Garlic Oil Ramen.png',iconFit:true},
 description:'A Synnergy of Molotov Cocktail and Bad Cooking. May have severe unknown side effects if consumed. Throw food that creates large overlapping miasma pools.'
},{
 id:'flattening-mustache',ingredients:['moustache-medal','bean-bag-bomb'],
 result:{id:'flattening-mustache',name:'Flattening Mustache',attackType:'Multishot',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Glory to Mustaches',consumedWeaponIds:['moustache-medal','bean-bag-bomb'],icon:'../sprites/attacks/Moustache Medal.png',iconFit:true,iconCrop:{x:62,y:27,width:206,height:201}},
 description:'A Synnergy of Mustache Medal and Bean Bag Bomb. Feel the wrath of Mustache Medals...!? Drop massive medals that squash targets. Flat characters gain 20% size and damage.'
},{
 id:'winter-season',ingredients:['student-handbook','water-dousing'],
 result:{id:'winter-season',name:'Winter Season',attackType:'Multishot',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Cascade of Winter',consumedWeaponIds:['student-handbook','water-dousing'],icon:'../sprites/attacks/Winter Season.png',iconFit:true},
 description:'A Synnergy of Student Handbook and Splash!. Endless waves of ice that slow targets. Five permanent books fire rapid piercing icicles. Unaffected by Haste.'
},{
 id:'sea-shells',ingredients:['time-to-surf','orbital-compass'],
 result:{id:'sea-shells',name:'sea shells by the sea shore',attackType:'Ranged',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'She sells seashells by the seashore.',consumedWeaponIds:['time-to-surf','orbital-compass'],icon:'../sprites/attacks/Shell.png',iconFit:true,iconCrop:{x:52,y:40,width:201,height:162}},
 description:'A Synnergy of Time to Surf and Orbital Compass. Throw seashells in all directions that explode into waves!'
},{
 id:'pipe-bomb',ingredients:['serve','bean-bag-bomb'],
 result:{id:'pipe-bomb',name:'Pipe Bomb',attackType:'Ranged',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'I mailed you a pipe bomb',consumedWeaponIds:['serve','bean-bag-bomb'],icon:'../sprites/attacks/Dimensional Machine Parts.png',iconFit:true,iconCrop:{x:24,y:32,width:262,height:183}},
 description:'A Synnergy of Serve! and Bean Bag Bomb. Throw a Bomb that attaches to a target. When target is defeated, the bomb explodes.'
},{
 id:'broken-regulations',ingredients:['student-handbook','wakamo-bayonet'],
 result:{id:'broken-regulations',name:'Broken Regulations',attackType:'Melee',ranged:false,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Criminal Regulations',consumedWeaponIds:['student-handbook','wakamo-bayonet'],icon:'../sprites/attacks/wakamo-bayonet.png',iconFit:true},
 description:'A continuously spinning longsword. Spins faster as you move. A Synnergy of Student Handbook and Wakamo’s Bayonet.'
},{
 id:'armed-supernova',ingredients:['orbital-compass','aris-laser'],
 result:{id:'armed-supernova',name:'Armed Supernova',attackType:'Multishot',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Supernova for Abi-Eshuh',consumedWeaponIds:['orbital-compass','aris-laser'],icon:'../sprites/attacks/Alice_Armed_UE.png',iconFit:true,iconRotation:-45,iconCrop:{x:132,y:2,width:710,height:241}},
 description:'A Synnergy of Orbital Compass and Supernova. Throw Armed Supernovas that discharge into targeted beams with powerful shockwaves!'
},{
 id:'supercharged-bayonet',ingredients:['wakamo-bayonet','luminous-nova'],
 result:{id:'supercharged-bayonet',name:'Supercharged Bayonet',attackType:'Multishot',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'I cast Thunder Spell!',consumedWeaponIds:['wakamo-bayonet','luminous-nova'],icon:'../sprites/attacks/wakamo-bayonet.png',iconFit:true,iconRotation:-45},
 description:'Shoots lightning charged bayonets that home into targets, and summons lightning to strike down when hit.'
},{
 id:'ace-of-spades',ingredients:['molotov-cocktail','throwing-cards'],
 result:{id:'ace-of-spades',name:'Ace of Spades',attackType:'Ranged',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Slight of Hand',usesCards:true,weaponTags:['card'],consumedWeaponIds:['molotov-cocktail','throwing-cards'],icon:'../sprites/attacks/Card Set.png',iconFit:true},
 description:'A Synnergy of Molotov Cocktail and Throwing Cards. Real Straight Royal Flush. Throw ace cards that leave damaging lava pools.'
},{id:'spiked-serve',ingredients:['serve','molotov-cocktail'],result:{id:'spiked-serve',name:'Spiked Serve',attackType:'Multishot',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Critical Hit!',consumedWeaponIds:['serve','molotov-cocktail'],icon:'../sprites/attacks/Beach Ball.png',iconFit:true},description:'Flaming volleyballs fall, and targets hit leave flaming pools as they move. Critical Hit! doubles napalm damage, size and lifetime, and halves its intervals for 10 seconds.'},
{id:'summer-vacation',ingredients:['serve','time-to-surf'],result:{id:'summer-vacation',name:'Summer Vacation',attackType:'Ranged',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Hot sunny day',consumedWeaponIds:['serve','time-to-surf'],icon:'../sprites/attacks/Azusa_Swimsuit_Portrait.png',iconFit:true},description:'Lets settle in for a nice summer vacation. Bouncing volleyballs make targets take 20% more damage until defeated.'},
{id:'cheerleading-practice',ingredients:['cheering-balloons','saint-predator'],result:{id:'cheerleading-practice',name:'Cheerleading Practice',attackType:'Multishot',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'One, Two! One two three four!',consumedWeaponIds:['cheering-balloons','saint-predator'],icon:'../sprites/attacks/Kotori_Cheerleader_Portrait.png',iconFit:true},description:'Continuously throw a ring of Cheering Balloons. Hope nobody walks in.'},
{id:'frosted-beach',ingredients:['water-dousing','orbital-compass'],result:{id:'frosted-beach',name:'Frosted Beach',attackType:'Multishot',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Last Winter',consumedWeaponIds:['water-dousing','orbital-compass'],icon:'../sprites/attacks/Equipment_Icon_Necklace_Tier2.png',iconFit:true},description:'Throw a shell that shatters into a Snowflake. Has a 30% chance to cause Frozen.'},
{id:'multi-launch-rocket-system',ingredients:['aris-laser','saint-predator'],result:{id:'multi-launch-rocket-system',name:'Multi Launch Rocket System',attackType:'Ranged',ranged:true,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'ICBM',consumedWeaponIds:['aris-laser','saint-predator'],icon:'../sprites/attacks/MP_Firearm.png',iconFit:true},description:'Nothing can stop the stream of missiles. Two permanent opposing missile streams rotate counterclockwise.'},
{id:'cleaning-and-clearing',ingredients:['maid-force','sensei-umbrella'],result:{id:'cleaning-and-clearing',name:'Cleaning and Clearing',attackType:'Melee',ranged:false,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'Pure Cleaniness',consumedWeaponIds:['maid-force','sensei-umbrella'],icon:'../sprites/attacks/C_26C_Icon.png',iconFit:true},description:'A historically lack of dust and nothing but pure cleanliness that continuously spreads to nearby targets. Blue gas spreads blue bursts with a 65% chance; 1% chance to instantly defeat eligible non-boss targets.'},
{id:'senseis-fury',ingredients:['throwing-cards','sensei-umbrella'],result:{id:'senseis-fury',name:"Sensei's Fury",attackType:'Melee',ranged:false,level:1,maxLevel:1,isSynergy:true,exSkill:true,skillName:'It was supposed to be my win!',usesCards:true,weaponTags:['card'],consumedWeaponIds:['throwing-cards','sensei-umbrella'],icon:'../sprites/attacks/Senseis Fury.png',iconFit:true},description:'A sensei that got salty about losing a game of cards. A continuous flurry of teal and light-cyan slashes.'}
];
