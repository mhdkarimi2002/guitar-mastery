import test from 'node:test';
import assert from 'node:assert/strict';
import { exercises, songSets, modules, levelSkills, firstSessionSteps, lessonKey } from '../docs/midnight.js';
import { studyLessons } from '../docs/study.js';
import { chordLevels, shapes } from '../docs/chordbook.js';

test('Course links and progress keys resolve',()=>{
 const topics=new Set(studyLessons.map(s=>s.path));
 assert.equal(modules.length,9);
 assert.equal(new Set(modules.flat().map(m=>m.id)).size,modules.flat().length);
 for(const skill of Object.values(levelSkills).flat()) assert.ok(topics.has('study/'+skill.lesson));
 for(const [i,l] of exercises.entries()){
   assert.equal(songSets[i].level,l.id);
   assert.ok(lessonKey(l).startsWith('midnight-'));
   for(const m of modules[i+1]) if(m.song) assert.ok(songSets[i].songs.some(s=>s.id===m.song));
 }
 for(const level of chordLevels){
   assert.ok(topics.has('study/'+level.study));
   for(const id of [...level.learn,...level.review]) assert.ok(shapes[id]);
 }
});

test('Render every level, study and assignment with isolated progress',async t=>{
 const events={},nodes=new Map(),storage=new Map();
 function find(id){
   if(!nodes.has(id))nodes.set(id,{dataset:{},classList:{remove(){},add(){}},addEventListener(){},setAttribute(){},focus(){},scrollIntoView(){},contains(){return false}});
   return nodes.get(id);
 }
 const bindings={
   location:{hash:'#today'},window:{addEventListener(k,f){events[k]=f},scrollTo(){}},
   document:{documentElement:find('html'),getElementById:find,querySelector:s=>s==='#timerValue'?null:find(s),querySelectorAll:()=>[],addEventListener(k,f){events[k]=f}},
   localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},setInterval:()=>0
 };
 for(const [key,val] of Object.entries(bindings)){
   const old=globalThis[key];globalThis[key]=val;
   t.after(()=>{if(old===undefined)delete globalThis[key];else globalThis[key]=old});
 }
 await import('../docs/app.js');
 const go=path=>{
   location.hash='#'+path;events.hashchange();
   const html=find('#main').innerHTML;
   assert.ok(html.length>100,path);
   assert.doesNotMatch(html.replace(/data:image[^"]+/g,""),/undefined|\bNaN\b|fingerstyle|Werner|classical guitar/i,path);
   return html;
 };
 for(const path of ['today','roadmap','roadmap/0','songs','study','guide','journal','settings','reviews','chordbook/all',
   ...['practice','ear','reading','fretboard','record'].map(p=>'tools/'+p),
   ...firstSessionSteps.map(s=>'start/'+s.id),...studyLessons.map(s=>s.path),
   ...chordLevels.map((_,i)=>'chordbook/'+i),...exercises.map(e=>'roadmap/'+e.id),
   ...songSets.flatMap(set=>set.songs.map(s=>'songs/'+set.level+'/'+s.id))])go(path);
 go('roadmap/0');
 for(const lessonCheck of ['0',...exercises.map(e=>e.id)]){
   await events.change({target:{dataset:{lessonCheck},checked:true}});
   go('today');
 }
 assert.match(go('roadmap'),/9 of 9 passed/);
 assert.match(go('reviews/all'),/Where does the IV chord/);
});
