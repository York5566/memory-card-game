import {TOOL_CATALOG} from './tool-catalog.js';
export const FAVORITES_KEY='toolbox-favorites-v1';
const allowed=new Set(TOOL_CATALOG.map(tool=>tool.id));
export function favoriteIDs(value) {
 return Array.isArray(value)?[...new Set(value.filter(id=>typeof id==='string'&&allowed.has(id)))]:[];
}
function parseFavorites(raw){
 try{return favoriteIDs(JSON.parse(raw||'[]'));}catch{return [];}
}
export function readFavorites(storage) {
 try{return parseFavorites(storage.getItem(FAVORITES_KEY));}catch{return [];}
}
export function toggleFavorite(storage,id) {
 if(!allowed.has(id))throw new Error('Unknown tool');
 // Abort on a failed read so a transient storage error never replaces the entire list.
 const ids=parseFavorites(storage.getItem(FAVORITES_KEY)),next=ids.includes(id)?ids.filter(value=>value!==id):[...ids,id];
 storage.setItem(FAVORITES_KEY,JSON.stringify(next));return next;
}
