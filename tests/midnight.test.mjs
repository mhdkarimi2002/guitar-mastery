import {readFileSync} from "node:fs";
import {skillLinks,starterLinks,studyLinks} from '../docs/links.js';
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
   assert.ok(lessonKey(l).startsWith('foundation-'));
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
   localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},setInterval:()=>0,setTimeout:()=>0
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
 for(const path of ['today','roadmap','roadmap/0','songs','study','guide','guide/readiness','journal','settings','reviews','chordbook/all',
   ...['practice','ear','reading','fretboard','record'].map(p=>'tools/'+p),
   ...firstSessionSteps.map(s=>'start/'+s.id),...studyLessons.map(s=>s.path),
   ...chordLevels.map((_,i)=>'chordbook/'+i),...exercises.map(e=>'roadmap/'+e.id),
   ...songSets.flatMap(set=>set.songs.map(s=>'songs/'+set.level+'/'+s.id))])go(path);
 for(const e of exercises.slice(0,4)) assert.doesNotMatch(go('roadmap/'+e.id),/12-bar blues|jazz solo/i);
 const covers = [...go('songs').matchAll(/class="song-cover" src="(covers\/[a-z-]+\.webp)"/g)].map(m=>m[1]);
 assert.equal(new Set(covers).size,songSets.flatMap(s=>s.songs).length);
 for(const cover of covers){
   const file=readFileSync(new URL('../docs/'+cover,import.meta.url));
   assert.equal(file.toString('ascii',8,12),'WEBP');
 }
 const assertResources=(html,urls)=>{
   const anchors=[...html.matchAll(/<a class="resource-link" href="([^"]+)" target="_blank" rel="noopener noreferrer">/g)];
   assert.deepEqual(anchors.map(m=>m[1]),urls);
   assert.ok(urls.every(url=>url && new URL(url).protocol==='https:'));
   assert.doesNotMatch(html,/skill-tutorial|starter-instructions|How to start|Practice steps/);
 };
 for(const [i,units] of modules.entries()){
   const html=go('roadmap/'+(exercises[i-1]?.id||0));
   assertResources(html,units.map(m=>skillLinks[m.id]));
   assert.equal((html.match(/data-module=/g)||[]).length,units.length);
 }
 assertResources(go('start'),firstSessionSteps.map(step=>starterLinks[step.id]));
 for(const track of new Set(studyLessons.map(l=>l.track))){
   const lessons=studyLessons.filter(l=>l.track===track);
   assertResources(go('study/'+track),lessons.map(l=>studyLinks[l.path]));
 }
 await events.change({target:{dataset:{module:'s0-0'},checked:true}});
 assert.match(go('roadmap/0'),/data-module="s0-0" checked/);
 await events.change({target:{dataset:{studyCheck:studyLessons[0].key},checked:true}});
 assert.match(go('study/theory'),/data-study-check="[^"]+" checked/);

 assert.match(go('guide/readiness'),/0\/11 skills · 0\/10 complete tunes/);
 const tunes=songSets.slice(0,4).flatMap(set=>set.songs);
 assert.equal(tunes.length,10);
 const markSong=(id,value)=>events.change({target:{dataset:{songStatus:id},value}});
 await markSong(tunes[0].id,'learned');
 assert.match(go('guide/readiness'),/0\/10 complete tunes/);
 for(const song of tunes) await markSong(song.id,'full-song');
 for(let i=0;i<11;i++)await events.change({target:{dataset:{ready:String(i)},checked:true}});
 assert.match(go('guide/readiness'),/11\/11 skills · 10\/10 complete tunes/);
 assert.match(go('guide'),/Ready for blues rhythm and lead/);
 assert.match(go('roadmap'),/0 of 9 passed/);
 assert.equal((go('roadmap').match(/data-lesson-check=/g)||[]).length,9);
 assert.match(go('start'),/Finish Level 0/);
 const toggle=async (lessonCheck,checked)=>events.change({target:{dataset:{lessonCheck},checked}});
 await toggle('0',true);
 assert.match(find('#main').innerHTML,/Level 0 complete!/);
 assert.match(find('#toast').textContent,/Level 0 complete!/);
 assert.match(go('roadmap'),/data-lesson-check="0"[^>]* checked/);
 await toggle('0',false);
 assert.match(find('#main').innerHTML,/0 of 9 passed/);
 assert.match(go('start'),/Finish Level 0/);
 await toggle('stage',true);
 assert.doesNotMatch(go('roadmap/stage'),/All 9 levels complete/);
 await toggle('stage',false);
 go('roadmap/0');
 for(const lessonCheck of ['0',...exercises.map(e=>e.id)]){
   await events.change({target:{dataset:{lessonCheck},checked:true}});
   go('today');
 }
 assert.match(go('roadmap'),/9 of 9 passed/);
 assert.match(find('#toast').textContent,/finished all 9/);
 assert.match(go('roadmap/stage'),/All 9 levels complete/);
 assert.match(go('roadmap/integration'),/Level 4 complete!/);
 await toggle('pulse',false);
 assert.match(go('roadmap'),/8 of 9 passed/);
 assert.match(go('roadmap/stage'),/Continue to Level 1/);
 assert.match(go('reviews/all'),/Where does the IV chord/);
});
