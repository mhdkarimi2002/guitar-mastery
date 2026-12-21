import test from 'node:test';
import assert from 'node:assert/strict';
import {chords,plans,diagram} from '../docs/chords.js';
import {levels} from '../docs/paths.js';
import {chordLesson} from '../docs/skill-resources.js';
const roots={C:0,'C♯':1,D:2,E:4,F:5,'F♯':6,G:7,A:9,'B♭':10,B:11};
const types={'5':[7],sus2:[2,7],sus4:[5,7],add9:[2,4,7],'/B':[4,7],'':[4,7],m:[3,7],6:[4,9],7:[4,10],m7:[3,10],maj7:[4,11],9:[2,4,10],13:[4,9,10],'7♯9':[3,4,10],'7♭9':[1,4,10],'7♯5':[4,8,10],'m7♭5':[3,6,10],dim7:[3,6,9]};
test('voicings contain their named chord tones and consistent fingering',()=>{
 assert.equal(new Set(chords.map(c=>c.id)).size,chords.length);
 for(const c of chords){
  const [,r,q]=c.name.match(/^([A-G][♯♭]?)(.*)$/);
  const notes=c.midi.map(v=>(v-roots[r]+12)%12);
  assert.equal(notes[0],q==='/B'?4:0,c.name);
  for(const n of types[q])assert.ok(notes.includes(n),c.name);
  assert.ok(notes.every(n=>[0,7,...types[q]].includes(n)),c.name);
  assert.equal(c.frets.length,6);assert.equal(c.fingers.length,6);
  c.frets.forEach((f,i)=>{
   assert.equal(Boolean(f),c.fingers[i]!=='0',c.name);
   if(f)assert.equal(c.frets[c.fingers.indexOf(c.fingers[i])],f,c.name);
  });
  assert.match(diagram(c),/role="img"/);
 }
});
test('all levels have new chords, a lesson and only previously learned review shapes',()=>{
 assert.equal(plans.length,levels.length);
 for(const l of levels){
  const [review,loop,how,ref]=plans[l.id-1];
  assert.ok(chordLesson(ref)?.url&&loop&&how);
  assert.ok(chords.some(c=>c.level===l.id));
  for(const name of review.split(' ').filter(Boolean))assert.ok(chords.some(c=>c.name===name&&c.level<l.id),name);
 }
});

