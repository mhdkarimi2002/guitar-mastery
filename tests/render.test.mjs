import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { firstSessionSteps } from '../docs/start.js';
import { exercises, lessonKey, openReferenceStrings, pitchName, routine, tuning } from '../docs/bass.js';
import { emptyState, writeRecord } from '../docs/state.js';
import { stages, studyLessons, studyRoutine, studyTracks } from '../docs/study.js';
import { readingBars, readingTimeline, staff } from '../docs/reading.js';
import { songSets } from '../docs/songs.js';
import { playerPhotos, previewUrl, songCover } from '../docs/media.js';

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

test('study tracks span the year and use distinct persistent keys', () => {
  assert.deepEqual(studyTracks.map(track => track.id), ['theory', 'ear', 'fretboard', 'literacy', 'rhythm']);
  assert.equal(studyLessons.length, 30);
  assert.equal(studyRoutine.reduce((sum, block) => sum + block.minutes, 0), 15);
  assert.equal(new Set([...exercises.map(lessonKey), ...studyLessons.map(lesson => lesson.key)]).size, exercises.length + 30);
  for (const track of studyTracks) {
    assert.equal(track.lessons.length, stages.length);
    assert.deepEqual(track.lessons.map(lesson => lesson.stage), [0, 1, 2, 3, 4, 5]);
    assert.ok(track.lessons.every(lesson => lesson.steps.length === 3 && lesson.pass && lesson.recall && lesson.answer));
  }
});

test('reading examples fill the meter and ties play as one attack', () => {
  for (const bar of readingBars) {
    assert.equal(bar.events.reduce((sum, event) => sum + event.length, 0), 4);
    assert.doesNotMatch(staff(bar.events, { counts: true }), /undefined|NaN/);
  }
  assert.deepEqual(readingTimeline(readingBars[2].events), [
    { beat: 0, midi: 45, length: 1 },
    { beat: 1.5, midi: 47, length: 1.5 },
    { beat: 3, midi: 50, length: 1 }
  ]);
  assert.doesNotMatch(staff([{ note: 'E2', length: 1 }], { quiz: true }), /E2/);
});

test('each roadmap level has three songs and a player study tied to a recording', () => {
  assert.deepEqual(songSets.map(set => set.level), exercises.map(lesson => lesson.id));
  const allSongs = songSets.flatMap(set => set.songs);
  assert.equal(new Set(allSongs.map(song => song.id)).size, 24);
  assert.equal(new Set(songSets.map(set => set.player.name)).size, 8);
  assert.equal(songSets[0].player.name, 'Audun Laading');
  for (const set of songSets) {
    const photo = playerPhotos[set.level];
    assert.ok(photo.alt && photo.by && URL.canParse(photo.source) && URL.canParse(photo.licenseUrl));
    assert.ok(existsSync(new URL('../docs/' + photo.image, import.meta.url)), photo.image);
    assert.equal(set.songs.length, 3);
    assert.ok(set.songs.some(song => song.id === set.player.feature));
    assert.ok(set.player.listen && set.player.copy && URL.canParse(set.player.credit));
    const recordings = set.player.extra ? [...set.songs, set.player.extra] : set.songs;
    for (const item of recordings) {
      assert.match(previewUrl(item.recording), /^https:\/\/open\.spotify\.com\/embed\/track\/[A-Za-z0-9]{22}$/);
    }
    for (const song of set.songs) {
      assert.ok(existsSync(new URL('../docs/' + songCover(song.id), import.meta.url)), song.id);
      assert.ok(song.section && song.listen && song.play && song.check);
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
    assert.match(view('today'), /0\/9 levels/);
    assert.match(view('today'), /Start from zero/);
    assert.match(view('start'), /Hold the instrument/);
    assert.match(view('start/strings'), /Hear open A, string 5/);
    assert.match(view('start/tune'), /Look for A2/);
    assert.match(view('today'), /Continue first session/);
    assert.match(view('start'), /Match the pitch/);
    assert.match(view('start/count'), /Start clicks/);
    assert.match(view('start/play'), /Finish first session/);
    for (const step of firstSessionSteps) {
      assert.match(view('roadmap/0/' + step.id), /class="learning-links"/, step.id);
    }
    assert.deepEqual(openReferenceStrings('nylon').map(note => note.label), ['E2', 'A2', 'D3', 'G3', 'B3', 'E4']);
    assert.deepEqual(openReferenceStrings('bass').map(note => note.label), ['E1', 'A1', 'D2', 'G2']);
    await events.click({ target: { closest: () => ({ dataset: { action: 'finish-first-session' } }) } });
    assert.match(view('start'), /Continue to Lesson 1/);
    assert.match(view('today'), /Start 15-min session/);
    assert.equal(JSON.parse(stored).checks['bass-first-session'].value, true);
    assert.ok(!JSON.parse(stored).checks['bass-pulse']);
    assert.match(view('tools/fretboard'), /Nylon guitar/);
    assert.match(view('chordbook'), /Fretboard explorer/);
    assert.match(view('journal'), /Previous guitar practice/);
    const roadmap = view('roadmap');
    assert.match(roadmap, /1 of 9 passed/);
    assert.equal((roadmap.match(/class="roadmap-level-card"/g) || []).length, 8);
    assert.match(roadmap, /Start from zero|Continue first session|Explore|Continue/);
    for (const lesson of exercises) {
      assert.ok(existsSync(new URL('../docs/media/roadmap/' + lesson.id + '.webp', import.meta.url)));
    }
    assert.match(view('roadmap/1'), /Find the pulse/);
    assert.match(view('roadmap/switch'), /Nylon preview/);
    assert.doesNotMatch(view('roadmap/switch'), /data-lesson-check/);
    for (const lesson of exercises) {
      const level = view('roadmap/' + lesson.id);
      assert.ok(level.includes(lesson.title));
      assert.equal((level.match(/class="learning-links"/g) || []).length, routine.length, lesson.id);
      assert.ok(view('repertoire/' + lesson.id).includes(lesson.groove));
    }
    assert.match(view('songs'), /Audun<br>Laading/);
    assert.match(view('songs'), /media\/players\/audun.webp/);
    for (const [index, set] of songSets.entries()) {
      const html = view('songs/' + (index + 1));
      assert.equal((html.match(/data-song-status=/g) || []).length, 3);
      assert.equal((html.match(/class="song-cover"/g) || []).length, 3);
      assert.doesNotMatch(html, /href="[^"]*(?:youtube|spotify)/i);
      assert.ok(html.includes(set.player.name));
      const lesson = view('roadmap/' + set.level);
      assert.match(lesson, /id="practice-timer"/);
      assert.match(lesson, /id="practice-groove"/);
      assert.match(lesson, /id="practice-songs"/);
      assert.equal((lesson.match(/data-song-status=/g) || []).length, 3);
    }
    await events.change({ target: { id: '', value: 'learned', dataset: { songStatus: 'what-once-was' } } });
    assert.match(view('songs/pulse'), /1\/3 sections learned/);
    assert.equal(JSON.parse(stored).songs['bass-song-what-once-was'].value, 'learned');
    const studyOverview = view('study');
    assert.equal((studyOverview.match(/class="milestone-lessons"/g) || []).length, stages.length);
    for (const track of studyTracks) {
      assert.ok(studyOverview.includes(track.title));
      assert.ok(view('study/' + track.id).includes(track.title));
      for (const lesson of track.lessons) {
        const html = view(lesson.path);
        assert.ok(html.includes(lesson.title));
        assert.ok(studyOverview.includes('href="#' + lesson.path + '"'), lesson.path);
        assert.match(html, /class="learning-links"/, lesson.path);
        assert.match(html, /id="practice-timer"/);
        assert.ok(html.includes(lesson.tool.startsWith('repertoire/') ? 'id="practice-groove"' :
          lesson.tool === 'tools/practice' ? 'id="practice-timer"' : 'id="practice-tool"'));
      }
    }
    for (const path of ['roadmap', 'tools/practice', 'tools/ear', 'tools/reading', 'tools/record', 'reviews', 'guide', 'settings']) {
      assert.match(view(path), /<h1>/, path);
    }
    await events.change({ target: { id: 'instrument', value: 'bass', dataset: {} } });
    assert.match(view('roadmap/switch'), /data-lesson-check="switch"/);
    assert.match(view('roadmap/switch'), /First bass lesson/);
    assert.match(view('roadmap/band'), /The role of the bass/);
    assert.match(view('roadmap/0/hold'), /Holding the bass/);
    assert.match(view('start/tune'), /Look for A1/);
    assert.match(view('tools/fretboard'), /4-string bass/);
    await events.change({ target: { id: '', checked: true, dataset: { lessonCheck: 'pulse' } } });
    assert.match(view('today'), /Clean action & muting/);
    assert.match(view('today'), /2\/9 levels/);
    assert.equal(JSON.parse(stored).sessions.previous.value.minutes, 45);
    assert.ok(JSON.parse(stored).reviews['bass-pulse'].value.due);

    const study = studyTracks[0].lessons[0];
    await events.change({ target: { id: '', checked: true, dataset: { studyCheck: study.key } } });
    assert.match(view(study.path), /Review scheduled/);
    assert.equal(JSON.parse(stored).checks[study.key].value, true);
    assert.ok(JSON.parse(stored).reviews[study.key].value.due);
    await events.change({ target: { id: 'instrument', value: 'nylon', dataset: {} } });
    for (const lesson of exercises.filter(item => !item.bassOnly)) {
      await events.change({ target: { id: '', checked: true, dataset: { lessonCheck: lesson.id } } });
    }
    assert.match(view('today'), /Higher, lower and the same/);
  } finally {
    globalThis.setInterval = originalInterval;
  }
});
