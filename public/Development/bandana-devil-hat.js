import {unlockContent} from './item-catalog.js';
import {onEnemyDamage} from './world-state.js';

export function createBandanaDevilHatEffects({getPlayer,getCharacters=()=>[getPlayer()]}){
 const stop=onEnemyDamage(({source,damage,requestedDamage})=>{
  if(source===getPlayer()&&(requestedDamage??damage)>=1000)unlockContent('bandana-devil-hat');
 });
 return {reset(){for(const player of getCharacters())player.bandanaBuffRemaining=0;},dispose(){stop();}};
}
