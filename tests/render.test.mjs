import test from 'node:test';
import assert from 'node:assert/strict';
import { exercises, lessonKey, pitchName, routine, tuning } from '../docs/bass.js';
import { emptyState, writeRecord } from '../docs/state.js';

test('course content fits the playable four-string groove grid', () => {
  assert.equal(exercises.length, 8);
  assert.equal(exercises.filter(lesson => lesson.bassOnly).length, 2);
  assert.equal(routine.reduce((sum, item) => sum + item.minutes, 0), 15);
  assert.equal(new Set(exercises.map(lessonKey)).size, exercises.length);
  assert.deepEqual(tuning.nylon.strings.map(pitchName), ['E', 'A', 'D', 'G']);
  assert.deepEqual(tuning.bass.strings.map((midi, i) => tuning.nylon.strings[i] - midi), [12, 12, 12, 12]);

  for (const lesson of exercises) {
    assert.equal(lesson.steps.length, routine.length);
    assert.ok(lesson.bassOnly ? lesson.preview : lesson.nylon);
    assert.ok(lesson.bass && lesson.checkpoint && lesson.recall && lesson.answer);
    for (const { hits } of lesson.bars) {
      let end = 0;
      for (const [at, string, fret, length = 1] of hits) {
        assert.ok(at >= end && Number.isInteger(at * 2), lesson.id);
        assert.ok(tuning.bass.strings[string] && Number.isInteger(fret) && fret >= 0 && fret <= 12, lesson.id);
        end = at + length;
        assert.ok(length > 0 && end <= 4 && Number.isInteger(end * 2), lesson.id);
      }
    }
  }
});

test('studio renders its routes, switches bass mode and keeps legacy journal entries', async () => {
  const elements = new Map();
  const events = {};
  const old = emptyState();
  writeRecord(old, 'sessions', 'previous', { date: '2026-01-03', minutes: 45, objective: 'Previous guitar practice', style: 'Singer-songwriter', level: 'nylon-1' });
  writeRecord(old, 'checks', 'voice-guitar-v1-1-g0-0', true);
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
    assert.match(view('today'), /Play bass before<br>you own one/);
    assert.match(view('today'), /0\/8 lessons/);
    assert.match(view('tools/fretboard'), /Nylon guitar/);
    assert.match(view('chordbook'), /Fretboard explorer/);
    assert.match(view('journal'), /Previous guitar practice/);
    assert.match(view('roadmap/1'), /Find the pulse/);
    assert.match(view('roadmap/switch'), /Nylon preview/);
    assert.doesNotMatch(view('roadmap/switch'), /data-lesson-check/);
    for (const lesson of exercises) {
      assert.ok(view('roadmap/' + lesson.id).includes(lesson.title));
      assert.ok(view('repertoire/' + lesson.id).includes(lesson.groove));
    }
    for (const path of ['roadmap', 'tools/practice', 'tools/ear', 'tools/record', 'reviews', 'guide', 'settings']) {
      assert.match(view(path), /<h1>/, path);
    }
    await events.change({ target: { id: 'instrument', value: 'bass', dataset: {} } });
    assert.match(view('roadmap/switch'), /data-lesson-check="switch"/);
    assert.match(view('tools/fretboard'), /4-string bass/);
    await events.change({ target: { id: '', checked: true, dataset: { lessonCheck: 'pulse' } } });
    assert.match(view('today'), /Clean action & muting/);
    assert.match(view('today'), /1\/8 lessons/);
    assert.equal(JSON.parse(stored).sessions.previous.value.minutes, 45);
    assert.ok(JSON.parse(stored).reviews['bass-pulse'].value.due);
  } finally {
    globalThis.setInterval = originalInterval;
  }
});
