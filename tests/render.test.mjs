import {grades, modules, firstPass} from '../docs/course.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { firstSessionSteps } from '../docs/start.js';
import { exercises, lessonKey, openReferenceStrings, pitchName, routine, tuning } from '../docs/fingerstyle.js';
import { emptyState, writeRecord } from '../docs/state.js';
import { stages, studyLessons, studyRoutine, studyTracks } from '../docs/study.js';
import { readingBars, readingTimeline, staff, writtenNotes } from '../docs/reading.js';
import { songSets } from '../docs/songs.js';
import { chordLevels, shapes } from '../docs/chordbook.js';
import { levelSkills } from '../docs/skills.js';
import { resources, studyResources } from '../docs/resources.js';

test('fingerstyle content, full tuning and resources are consistent', () => {
  assert.equal(exercises.length,8);
  assert.deepEqual(tuning.nylon.strings.map(pitchName),['E','A','D','G','B','E']);
  assert.deepEqual(openReferenceStrings().map(n=>n.label),['E2','A2','D3','G3','B3','E4']);
  assert.equal(routine.reduce((s,x)=>s+x.minutes,0),15);
  assert.equal(studyRoutine.reduce((s,x)=>s+x.minutes,0),15);
  assert.equal(studyLessons.length,30);
  assert.equal(new Set([...exercises.map(lessonKey),...studyLessons.map(x=>x.key)]).size,38);
  assert.deepEqual(songSets.map(s=>s.level),exercises.map(l=>l.id));
  assert.equal(new Set(songSets.flatMap(s=>s.songs.map(x=>x.id))).size,23);
  for(const l of exercises){
    assert.ok(l.stage && l.checkpoint && l.recall && l.answer && l.entry && l.expression && l.arrange);
    assert.equal(l.steps.length,3);
  }
  for(const t of studyTracks){
    assert.equal(t.lessons.length,stages.length);
    for(const l of t.lessons) assert.ok(l.pass && l.recall && l.answer && studyResources[t.id][l.id]);
  }
  for(const s of songSets) {
    assert.equal(s.songs.length,s.level==="performance"?2:3); assert.ok(URL.canParse(s.player.credit));
    for(const x of s.songs) assert.ok(URL.canParse(x.recording)&&x.listen&&x.play&&x.check);
  }
});
test('guitar reading lab uses written treble pitch and lower sounding pitch',()=>{
  assert.equal(writtenNotes.find(([n])=>n==='E5')[1],64);
  for(const b of readingBars){
    assert.equal(b.events.reduce((s,e)=>s+e.length,0),4);
    assert.doesNotMatch(staff(b.events,{counts:true}),/NaN|undefined/);
  }
  assert.deepEqual(readingTimeline(readingBars[2].events),[{beat:0,midi:45,length:1},{beat:1.5,midi:47,length:1.5},{beat:3,midi:50,length:1}]);
  assert.match(staff([{note:'E5',length:1}],{quiz:true}),/treble clef/);
  assert.doesNotMatch(staff([{note:'E5',length:1}],{quiz:true}),/E5/);
});
test('skills cover every assigned study and song with a working lesson target', () => {
  const skills = Object.values(levelSkills).flat();
  assert.equal(new Set(skills.map(s => s.title)).size, skills.length);
  for (const [id, list] of Object.entries(levelSkills)) {
    const songs = songSets.find(set => set.level === id)?.songs || [];
    const studies = exercises.find(l => l.id === id)?.study || [];
    for (const path of studies) assert.ok(list.some(s => s.lesson === path), path);
    for (const song of songs) assert.ok(list.some(s => s.song === song.id), song.id);
    for (const s of list) {
      assert.ok(s.title && s.start && s.apply && s.check, s.title);
      assert.ok(!s.song || songs.some(song => song.id === s.song), s.title);
      const ref = resources[s.lesson];
      assert.ok(ref ? new URL(ref.href).protocol === 'https:' :
        studyLessons.some(l => l.path === 'study/' + s.lesson), s.lesson);
    }
  }
});

test('the course teaches each skill once, with modules for all assigned pieces', () => {
  assert.deepEqual(grades.flatMap(g=>g.levels),[0,1,2,3,4,5,6,7,8]);
  assert.equal(new Set(modules.flat().map(m=>m.id)).size,modules.flat().length);
  modules.forEach((units,i)=>{
    const skills=levelSkills[exercises[i-1]?.id||0];
    assert.deepEqual(units.flatMap(m=>m.skills).sort((a,b)=>a-b),skills.map((_,n)=>n+1));
    assert.deepEqual(units.map(m=>m.song).filter(Boolean),songSets[i-1]?.songs.map(s=>s.id)||[]);
    for (const m of units) assert.ok(m.practice && m.pass && m.skills.length);
  });
});

function checkSkillList(html, skills) {
  assert.match(html, /<ul class="skill-list">/);
  const items = html.split('<li><details class="skill-tutorial">').slice(1);
  assert.equal(items.length, skills.length);
  items.forEach((item, index) => {
    const tutorial = item.split('</details>')[0];
    assert.match(tutorial, /class="tutorial-toggle">Tutorial/);
    assert.match(tutorial, /<ol><li>.+<\/li><li>.+<\/li><\/ol>/);
    assert.match(tutorial, /Self-check/);
    const {lesson, song} = skills[index];
    const href = resources[lesson]?.href || '#study/' + lesson;
    assert.ok(tutorial.includes('href="' + href + '"'), href);
    if (song) assert.ok(tutorial.includes('/' + song + '"'), song);
  });
}

test('studio renders all fingerstyle routes and preserves legacy progress', async () => {
  const elements = new Map();
  const events = {};
  const old = emptyState();
  writeRecord(old, 'sessions', 'previous', { date: '2026-01-03', minutes: 45, objective: 'Previous guitar practice', style: 'Singer-songwriter', level: 'nylon-1' });
  writeRecord(old, 'checks', 'bass-pulse', true);
  let stored = JSON.stringify(old);
  const element = () => ({
    innerHTML: '', textContent: '', dataset: {}, open: false, value: '',
    classList: { add() {}, remove() {}, toggle() {} },
    setAttribute() {}, addEventListener() {}, focus() {}
  });

  globalThis.document = {
    documentElement: element(),
    querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, element());
      return elements.get(selector);
    },
    querySelectorAll: () => [],
    addEventListener: (name, callback) => { events[name] = callback; }
  };
  globalThis.localStorage = {
    getItem: key => key === 'stillnote-v1' ? stored : null,
    setItem: (key, value) => { if (key === 'stillnote-v1') stored = value; }
  };
  globalThis.location = { hash: '#today' };
  const windowEvents = {};
  globalThis.window = {
    addEventListener: (name, callback) => { windowEvents[name] = callback; }, scrollTo() {}
  };
  const originalInterval = globalThis.setInterval;
  globalThis.setInterval = () => 0;

  try {
    await import('../docs/app.js');
    const view = path => {
      location.hash = '#' + path;
      windowEvents.hashchange();
      return elements.get('#main').innerHTML;
    };
    assert.match(view('today'), /Make your guitar/);
    assert.match(view('today'), /0\/9 levels/);
    assert.match(view('chordbook'),/No chords required/);
    assert.match(elements.get('#nav').innerHTML,/href="#chordbook" aria-current="page"/);
    for(const [index, group] of chordLevels.entries()) {
      const path = 'chordbook/' + index;
      const lesson = exercises[index-1]?.id || 0;
      assert.ok(view('roadmap/'+lesson).includes('href="#'+path+'"'));
      assert.ok(elements.get('#nav').innerHTML.includes('href="#'+path+'"'));
      const book = view(path);
      assert.ok(book.includes(group.title) && book.includes('href="#roadmap/'+lesson+'"'));
      assert.equal((book.match(/class="chord-chart"/g)||[]).length,group.learn.length+group.review.length+(group.preview?.length||0));
      assert.doesNotMatch(book,/undefined|NaN/);
    }
    const all=view('chordbook/all');
    assert.equal((all.match(/class="chord-chart"/g)||[]).length,Object.keys(shapes).length);
    await events.change({target:{checked:true,dataset:{shape:'am'}}});
    assert.match(view('chordbook/2'),/data-shape="am"[^>]* checked/);
    assert.match(view('chordbook/3'),/data-shape="am"[^>]* checked/);
    assert.match(view('today'), /0\/9 levels/);
    assert.equal(JSON.parse(stored).checks['fingerstyle-chord-am'].value,true);
    await events.change({target:{checked:false,dataset:{shape:'am'}}});
    assert.doesNotMatch(view('chordbook/all'),/data-shape="am"[^>]* checked/);
    for (const [i,g] of grades.entries()) {
      const overview=view('roadmap/grade-'+(i+1));
      assert.equal((overview.match(/class="roadmap-level-card"/g)||[]).length, g.levels.length);
      for(const level of g.levels) {
        const path='roadmap/'+(exercises[level-1]?.id||0);
        for(const m of modules[level]){
          const target=path+'/module-'+m.id;
          assert.ok(overview.includes('href="#'+target+'"'));
          const html=view(target);
          assert.ok(html.includes('id="module-'+m.id+'" open'));
          assert.match(html,/Ready to move on/);
          assert.doesNotMatch(html,/undefined|NaN/);
        }
      }
    }
    view('roadmap/0/module-setup');
    await events.change({target:{checked:true,dataset:{module:'setup'}}});
    assert.match(view('roadmap/0'),/id="module-time" open/);
    assert.match(view('today'), /0\/9 levels/);
    assert.ok(JSON.parse(stored).checks['fingerstyle-module-setup'].value);
    assert.match(view('start'),/class="learning-links"/);
    const zero = view('roadmap/0');
    checkSkillList(zero,levelSkills[0]);
    assert.equal((zero.match(/class="song-cover"/g)||[]).length,3);
    assert.doesNotMatch(zero,/starter-main|undefined|practice-panel/);
    for(const step of firstSessionSteps) assert.match(view('roadmap/0/'+step.id),/class="learning-links"/);
    await events.click({target:{closest:()=>({dataset:{action:'finish-first-session'}})}});
    assert.equal(JSON.parse(stored).checks['fingerstyle-first-session'].value,true);
    assert.ok(JSON.parse(stored).checks['bass-pulse'].value);
    assert.match(view('roadmap'),/1 of 9 passed/);
    assert.equal((view('roadmap').match(/class="roadmap-level-card"/g)||[]).length,9);
    for(const l of exercises){
      const html=view('roadmap/'+l.id);
      assert.ok(html.includes(l.title.replaceAll('&','&amp;')));
      assert.match(html,/data-lesson-check/);
      checkSkillList(html,modules[exercises.indexOf(l)+1].flatMap(m=>m.skills.map(n=>levelSkills[l.id][n-1])));
      const set=songSets.find(item=>item.level===l.id);
      const early=firstPass[exercises.indexOf(l)+1];
      assert.equal((html.match(/class="song-cover"/g)||[]).length,set.songs.length+Number(Boolean(early)));
      if(early)assert.ok(html.includes('/'+early[0]+'"'));
      assert.doesNotMatch(html,/practice-panel|practice-timer|practice-songs|Review scheduled|Recall from memory|class="learning-links"|data-song-status|Start session/);
      for(const song of songSets.find(set=>set.level===l.id).songs) {
        assert.ok(html.includes('href="#songs/'+l.id+'/'+song.id+'"'));
      }
      const art='art/level-'+(exercises.indexOf(l)+1)+'.webp';
      assert.ok(html.includes('src="'+art+'"') && view('roadmap').includes('src="'+art+'"'));
      const file=readFileSync(new URL('../docs/'+art,import.meta.url));
      assert.equal(file.toString('ascii',8,12),'WEBP');
      assert.doesNotMatch(html,/technique drill|practice-groove|undefined/i); assert.ok(view('repertoire/'+l.id).includes('Practice assignment'));
    }
    const library=view('songs');
    assert.doesNotMatch(library,/Beyond The Guitar|cinematic/i);
    assert.deepEqual(songSets.at(-1).songs.map(s=>s.id),['last-of-us','nothing-else-matters']);
    for(const [id,task] of firstPass.slice(1)){
      const level=songSets.find(s=>s.songs.some(x=>x.id===id)).level;
      const path='songs/'+level+'/'+id;
      assert.ok(library.includes('href="#'+path+'"'));
      assert.ok(view(path).includes(task));
    }
    await events.change({target:{checked:true,dataset:{take:'take-last-of-us-0'}}});
    assert.match(view('songs/performance/last-of-us'),/data-take="take-last-of-us-0" checked/);
    assert.doesNotMatch(view('songs/performance/nothing-else-matters'),/data-take="take-nothing-else-matters-0" checked/);
    assert.equal((library.match(/class="album"/g)||[]).length,23);
    assert.doesNotMatch(elements.get('#nav').innerHTML,/repertoire"|technique drills/i);
    assert.match(view('roadmap/0/tune'),/E4/);
    for(const set of songSets) for(const song of set.songs){
      const html=view('songs/'+set.level+'/'+song.id);
      assert.ok(html.includes('id="song-assignment-'+song.id+'" class="track-practice" open'));
      assert.ok(html.includes('src="'+song.cover+'"'));
      assert.match(html,/Expression/);
      assert.doesNotMatch(html,/undefined|NaN|practice-groove/);
    }
    for(const s of songSets){
      const html=view('songs/'+s.level);
      assert.equal((html.match(/data-song-status=/g)||[]).length,s.songs.length);
      assert.ok(html.includes(s.player.name.replaceAll('&','&amp;')));
    }
    await events.change({target:{id:'',value:'learned',dataset:{songStatus:'ode-joy'}}});
    assert.ok(view('today').includes('href="#songs/performance/last-of-us"'));
    assert.match(view('songs/pulse'),/1\/3 sections learned/);
    assert.equal(JSON.parse(stored).songs['fingerstyle-song-ode-joy'].value,'learned');
    for(const t of studyTracks) for(const l of t.lessons){
      const html=view(l.path); assert.ok(html.includes(l.title.replaceAll('&','&amp;'))); assert.match(html,/class="learning-links"/);
    }
    for(const path of ['roadmap','study','tools/practice','tools/ear','tools/reading','tools/record','reviews','guide','journal','settings']) assert.match(view(path),/<h1>/,path);
    assert.match(view('tools/fretboard'),/E–A–D–G–B–E/);
    assert.equal((view('tools/fretboard').match(/class="fret-row"/g)||[]).length,6);
    assert.match(view('journal'),/Previous guitar practice/);
    await events.change({target:{id:'',checked:true,dataset:{lessonCheck:'pulse'}}});
    assert.equal(JSON.parse(stored).checks['fingerstyle-v1-pulse'].value,true);
    assert.ok(JSON.parse(stored).reviews['fingerstyle-v1-pulse'].value.due);
    const study=studyTracks[0].lessons[0];
    await events.change({target:{id:'',checked:true,dataset:{studyCheck:study.key}}});
    assert.match(view(study.path),/Review scheduled/);
    assert.equal(JSON.parse(stored).sessions.previous.value.minutes,45);
  } finally {globalThis.setInterval=originalInterval;}
});

import {readFileSync} from 'node:fs';
test('Every study is paired with a level and every piece has its own local artwork',()=>{
  const paths = exercises.flatMap(l=>l.study.map(topic=>'study/'+topic)).sort();
  assert.deepEqual(paths,studyLessons.map(l=>l.path).sort());
  const pieces = songSets.flatMap(s=>s.songs);
  assert.equal(new Set(pieces.map(p=>p.cover)).size,23);
  for(const p of pieces) {
    const data=readFileSync(new URL('../docs/'+p.cover,import.meta.url));
    assert.equal(data.toString('ascii',8,12),'WEBP');
    assert.ok(p.listen.length>45 && p.play.length>70 && p.focus && p.check && p.section,p.title);
  }
  assert.ok(pieces.every(p=>!p.recording.includes('?s=')));
});
