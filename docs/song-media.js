import {repertoire} from './repertoire.js';
const search=(query,title,scope)=>({title,scope,url:'https://www.youtube.com/results?search_query='+encodeURIComponent(query)});
export const songMedia=Object.freeze(Object.fromEntries(Object.values(repertoire).map(s=>{
 const name=s.artist+' — '+s.title;
 const recording=search(s.artist+' '+s.title+' official audio',name+' · find official recording','Recording search');
 const tutorial=s.lesson?{id:s.lesson,title:name+' · guitar lesson',scope:'Song tutorial',url:'https://www.youtube.com/watch?v='+s.lesson}:search(s.artist+' '+s.title+' acoustic guitar lesson chords',name+' · find a guitar lesson','Tutorial search');
 return [s.id,{recording,lessons:[tutorial],guide:s.practice+' First listen to the chosen recording. Practice guitar alone, voice alone, then together. Lower the key or simplify the part whenever needed.'}];
})));
export const mediaForSong=id=>songMedia[id]||null;
