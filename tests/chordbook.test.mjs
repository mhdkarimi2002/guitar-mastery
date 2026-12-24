import test from 'node:test';
import assert from 'node:assert/strict';
import { shapes, chordLevels, notesFor, diagram } from '../docs/chordbook.js';
import { exercises } from '../docs/fingerstyle.js';
import { songSets } from '../docs/songs.js';
import { studyLessons } from '../docs/study.js';

test('chord shapes are introduced once, before review, with matching level links', () => {
  const seen = new Set();
  assert.equal(chordLevels.length, exercises.length+1);
  chordLevels.forEach(({learn, review, preview, study, song}, index) => {
    assert.ok(studyLessons.some(s => s.path === 'study/'+study));
    if (song) assert.ok(songSets[index-1].songs.some(s=>s.id===song));
    if (index < 2) {
      assert.equal(learn.length,0);
      assert.ok(preview.every(id=>chordLevels[2].learn.includes(id)));
    } else assert.ok(learn.length);
    assert.ok(review.every(id=>seen.has(id)));
    for (const id of learn) {
      assert.ok(!seen.has(id) && shapes[id],id);
      seen.add(id);
    }
  });
  assert.deepEqual(seen, new Set(Object.keys(shapes)));
});

test('each chord has correct pitches, bass and reachable diagram positions', () => {
  const spelling = {C:0,'C♯':1,D:2,'D♯':3,E:4,F:5,'F♯':6,G:7,'G♯':8,A:9,'A♯':10,'B♭':10,B:11};
  const intervals = {'':[0,4,7],m:[0,3,7],dim:[0,3,6],7:[0,4,7,10],m7:[0,3,7,10],
    maj7:[0,4,7,11],sus2:[0,2,7],sus4:[0,5,7],add9:[0,2,4,7]};
  for (const chord of Object.values(shapes)) {
    const {name, frets, fingers} = chord;
    const [,root,quality,bass] = name.match(/^([A-G]♯?)([^/]*)(?:\/(.+))?$/);
    const notes = notesFor(chord);
    assert.match(frets,/^[0-9x]{6}$/);
    assert.match(fingers,/^[1-4-]{6}$/);
    assert.equal(notes.find(x=>x!=='×'), bass || root, name);
    const pcs = [];
    const positions = new Map();
    for (let i=0; i<6; i++) {
      const finger = fingers[i], fret = frets[i];
      assert.equal(finger==='-', '0x'.includes(fret), name);
      if(fret==='x') {assert.equal(notes[i],'×'); continue;}
      const pitch = ([40,45,50,55,59,64][i]+Number(fret))%12;
      assert.equal(spelling[notes[i]],pitch,name);
      pcs.push((pitch-spelling[root]+12)%12);
      if(finger==='-') continue;
      if(positions.has(finger)){
        assert.equal(finger,'1',name);
        assert.equal(positions.get(finger),fret,name);
        assert.ok([...frets.slice(fingers.indexOf('1'),i)].every(f=>+f>=+fret),name);
      }
      positions.set(finger,fret);
    }
    const contact = [...positions.values()].map(Number);
    assert.ok(Math.max(...contact)-Math.min(...contact)<4,name);
    assert.deepEqual(new Set(pcs), new Set(intervals[quality]), name);
    assert.doesNotMatch(diagram(chord),/undefined|NaN|Infinity/);
  }
  assert.ok(notesFor(shapes.fs7).includes('A♯'));
  assert.ok(notesFor(shapes.gm).includes('B♭'));
  assert.match(diagram(shapes.am5),/5fr/);
});
