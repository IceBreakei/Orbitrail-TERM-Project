import {createEliteCookingAttack} from './elite-cooking.js';
export function createActuallyGoodCookingAttack(options={}){return createEliteCookingAttack({...options,good:true});}
