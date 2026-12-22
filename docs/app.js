import { icon } from './icons.js?v=bass11';
import { exercises, lessonKey, openReferenceStrings, patterns, pitchName, pitchNames, routine, tuning } from './bass.js?v=bass11';
import { playerPhotos, songCover, previewUrl } from './media.js?v=bass11';
import { songSets } from './songs.js?v=bass11';
import { firstSessionSteps } from './start.js?v=bass11';
import { resources, starterResources, levelResources, nylonPreviewResources, studyResources } from './resources.js?v=bass11';
import { stages, studyLessons, studyRoutine, studyTracks } from './study.js?v=bass11';
import { readingBars, readingTimeline, staff, writtenNotes } from './reading.js?v=bass11';
import { prepareAudio, clickAt, note, stringAt, Metronome, GroovePlayer, micRecorder } from './audio.js?v=bass11';
import {
  STORAGE_KEY, emptyState, validateState, mergeStates, writeRecord, getRecord, localDate,
  scheduleReview, encryptState, decryptState, syncWithGitHub
} from './state.js?v=bass11';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const dateLabel = value => new Date(value + 'T12:00:00').toLocaleDateString(undefined, {
  month: 'short', day: 'numeric', year: 'numeric'
});
const today = () => localDate();
const minutes = value => value < 60 ? value + ' min' : Math.floor(value / 60) + 'h ' + (value % 60) + 'm';

let state = emptyState();
let loadError = '';
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) state = validateState(JSON.parse(saved));
} catch {
  loadError = 'Local progress could not be read. You can merge a backup in Settings.';
}

const routes = {
  today: 'Today', roadmap: 'Roadmap', songs: 'Songs & bassists', repertoire: 'Groove library', tools: 'Practice tools',
  study: 'Study tracks', guide: 'Bass essentials', reviews: 'Review queue', journal: 'Practice journal', settings: 'Settings'
};
const toolTabs = { practice: 'Timer & metronome', fretboard: 'Fretboard', ear: 'Ear trainer', reading: 'Reading lab', record: 'Tuning & recording' };
const recordKey = lesson => lesson.key ?? lessonKey(lesson);
const lessonPath = lesson => lesson.path ?? 'roadmap/' + lesson.id;
const lessonByKey = new Map([...exercises, ...studyLessons].map(lesson => [recordKey(lesson), lesson]));
const songSetsByLevel = new Map(songSets.map(set => [set.level, set]));
const songsById = new Map(songSets.flatMap(set => set.songs.map(song => [song.id, song])));
const previewsById = new Map(songsById);
for (const { player } of songSets) {
  if (player.extra) previewsById.set(player.extra.id, player.extra);
}
const songStates = {
  'not-started': 'Not started', practicing: 'Practicing', learned: 'Section learned', 'full-song': 'Full song learned'
};
const songKey = id => 'bass-song-' + id;
const songStatus = song => value('songs', songKey(song.id), 'not-started');
const songSectionLearned = song => ['learned', 'full-song'].includes(songStatus(song));
const value = (collection, key, fallback) => getRecord(state, collection, key, fallback);
const mode = () => value('settings', 'bass-instrument', 'nylon') === 'bass' ? 'bass' : 'nylon';
const strings = () => tuning[mode()].strings;
const done = lesson => value('checks', recordKey(lesson), false) === true;
const available = lesson => !lesson.bassOnly || mode() === 'bass';
const current = () => exercises.find(lesson => available(lesson) && !done(lesson)) || exercises.filter(available).at(-1);
const FIRST_SESSION_KEY = 'bass-first-session';
const FIRST_STEP_KEY = 'bass-first-step';
const firstSessionComplete = () => value('checks', FIRST_SESSION_KEY, false) === true;
const needsFirstSession = () => !firstSessionComplete() && !done(exercises[0]);
const firstSessionReady = () => firstSessionComplete() && (!startRoute || startRoute === 'ready');
const firstSessionStep = () => firstSessionSteps.find(step => step.id === startRoute)
  || firstSessionSteps.find(step => step.id === value('settings', FIRST_STEP_KEY, null)) || firstSessionSteps[0];
const firstSessionLabel = () => value('settings', FIRST_STEP_KEY, 'hold') === 'hold' ? 'Start from zero' : 'Continue first session';
const stepText = lesson => lesson.bassOnly && !available(lesson)
  ? [lesson.preview, 'Recall the same four open note names and review your last technique checkpoint.', 'Play along with the preview, then make a note of what you want to test on bass.']
  : lesson.steps;

let page = 'today';
const LEVEL_ZERO_PATH = 'roadmap/0';
let inLevelZero = false;
let startRoute;
let selectedLesson = null;
let selectedSongSet = null;
let currentPreview = null;
let previewTrigger = null;
let selectedTrack = null;
let selectedStudy = null;
let toolTab = 'practice';
let activeGroove = exercises[0];
let revealGrid = true;
let grooveBpm = activeGroove.bpm;
let groovePlaying = '';
let reviewAll = false;
let creds = null;
let syncing = false;
let syncTimeout;
let syncLabel = 'Saved on device';
let syncError = false;
let toastTimer;
let timer;

const reviewEntries = () => Object.entries(state.reviews)
  .filter(([id, record]) => lessonByKey.has(id) && typeof record.value?.due === 'string')
  .map(([id, record]) => ({ id, ...record.value }))
  .sort((a, b) => a.due.localeCompare(b.due));
const dueReviews = () => reviewEntries().filter(review => review.due <= today());
const sessions = () => Object.entries(state.sessions)
  .filter(([, record]) => typeof record.value?.date === 'string' && Number.isFinite(record.value.minutes))
  .map(([id, record]) => ({ ...record.value, id }))
  .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));

function toast(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 3500);
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    loadError = '';
  } catch {
    loadError = 'Progress could not be saved on this device. Export a backup in Settings.';
    toast(loadError);
  }
  updateSync();
}

function save(collection, key, data) {
  writeRecord(state, collection, key, data);
  persist();
  scheduleSync();
}

function updateSync() {
  $('#syncStatus').className = 'sync-status' + (loadError || syncError ? ' error' : '');
  $('#syncStatus').innerHTML = '<i></i>' + esc(loadError || syncLabel);
  if ($('#syncFeedback')) $('#syncFeedback').textContent = syncLabel;
}

function scheduleSync() {
  if (!creds) return;
  clearTimeout(syncTimeout);
  syncTimeout = setTimeout(runSync, 3500);
  syncLabel = 'Changes waiting to sync';
  syncError = false;
  updateSync();
}

async function runSync() {
  if (!creds || syncing) return;
  syncing = true;
  clearTimeout(syncTimeout);
  syncLabel = 'Syncing encrypted progress…';
  syncError = false;
  updateSync();

  const active = creds;
  const before = JSON.stringify(state);
  try {
    const remote = await syncWithGitHub({ ...active, getLocal: () => state });
    if (creds !== active) return;
    const changed = before !== JSON.stringify(state);
    state = mergeStates(state, remote.state);
    syncLabel = 'GitHub synced';
    persist();
    if (changed) scheduleSync();
    if (!$('#dialog').open && !['tools', 'repertoire', 'settings'].includes(page)) render();
  } catch (error) {
    if (creds !== active) return;
    syncLabel = error.message || 'Sync failed';
    syncError = true;
    toast('Sync failed. Your local progress is available.');
  } finally {
    syncing = false;
    updateSync();
  }
}

function button(label, action, attrs = '', kind = 'secondary', symbol = '') {
  return `<button type="button" class="btn ${kind}" data-action="${action}" ${attrs}>${symbol ? icon(symbol) : ''}${esc(label)}</button>`;
}

function link(label, path, kind = 'secondary', symbol = '') {
  return `<a class="btn ${kind}" href="#${path}">${symbol ? icon(symbol) : ''}${esc(label)}</a>`;
}

function pageHead(title, description, action = '') {
  return `<div class="page-head"><div><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
}

function card(title, body) {
  return `<section class="card"><h2>${title}</h2>${body}</section>`;
}

function progressBar(count, total) {
  return `<progress value="${count}" max="${total}" aria-label="Lessons passed">${count} of ${total}</progress>`;
}

function navigation() {
  const groups = [
    ['Practice', ['today', 'roadmap', 'songs', 'repertoire', 'tools']],
    ['Learn', ['study', 'guide', 'reviews', 'journal', 'settings']]
  ];
  $('#nav').innerHTML = groups.map(([label, items]) =>
    `<div class="nav-group"><p>${label}</p>${items.map(id =>
      `<a class="nav-link" href="#${id}" ${page === id ? 'aria-current="page"' : ''}>${icon(id)}${routes[id]}${id === 'reviews' && dueReviews().length ? `<span class="count">${dueReviews().length}</span>` : ''}</a>`
    ).join('')}</div>`
  ).join('');
  $('#breadcrumb').textContent = 'Studio / ' + routes[page];
  $('#instrument').value = mode();
}

function nextStudyLesson() {
  if (exercises.filter(available).some(lesson => !done(lesson))) return null;
  return stages.flatMap((_, i) => studyTracks.map(track => track.lessons[i])).find(lesson => !done(lesson));
}

function renderToday() {
  const showStarter = needsFirstSession();
  const courseLesson = current();
  const basicsComplete = exercises.filter(available).every(done);
  const study = nextStudyLesson();
  const lesson = study || courseLesson;
  const index = exercises.indexOf(courseLesson);
  const completed = exercises.filter(done).length + Number(firstSessionComplete());
  const isFirstNylonSession = index === 0 && !basicsComplete && mode() === 'nylon';
  const studyTrack = study && studyTracks.find(track => track.id === study.track);
  const practiced = sessions().filter(entry => entry.style === 'Bass' && entry.date === today())
    .reduce((total, entry) => total + entry.minutes, 0);
  const date = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  const blocks = showStarter ? [
    { title: 'Find open A', icon: 'hand', text: 'Get comfortable, find the second-thickest string and play it gently.' },
    { title: 'Tune the string', icon: 'ear', text: 'Hear the target note and follow the tuning steps.' },
    { title: 'Count and play', icon: 'tools', text: 'Count four clicks at a time and play on beats 1 and 3.' }
  ] : (study ? studyRoutine : routine).map((step, i) => ({ ...step, text: stepText(lesson)[i] }));

  const sessionRows = blocks.map(step => `<li class="session-row">
    <span class="step-icon">${icon(step.icon)}</span>
    <div><h3>${step.title}</h3><p>${step.text}</p></div>
    ${step.minutes ? `<span class="duration">${step.minutes} min</span>` : ''}
  </li>`).join('');

  return `<div class="page-head"><div><p class="eyebrow date">${esc(date)}</p><h1>Today</h1><p>Your next step as a bass player.</p></div>${button('Log practice', 'log', '', 'secondary', 'plus')}</div>
  <section class="hero">
    <div class="hero-content">
      <div class="hero-label"><span></span>${showStarter ? 'FIRST SESSION' : study ? esc(studyTrack.title.toUpperCase()) : basicsComplete ? 'REVIEW' : 'LESSON ' + (index + 1)} <b>·</b> ${tuning[mode()].label.toUpperCase()}</div>
      <h2>${isFirstNylonSession ? 'Play bass before<br>you own one.' : lesson.title}</h2>
      <p>${showStarter ? 'Learn to hold your instrument, tune one string and play your first notes in time.' : studyTrack?.summary || lesson.summary}</p>
      <div class="row">${showStarter ? link(firstSessionLabel(), LEVEL_ZERO_PATH, 'primary', 'play') :
        study ? button('Start 15-min session', 'start-study', 'data-key="' + lesson.key + '"', 'primary', 'play') :
        button('Start 15-min session', 'start-session', 'data-id="' + lesson.id + '"', 'primary', 'play')}
      <a class="hero-link" href="#${lessonPath(lesson)}">${showStarter ? 'View Lesson 1' : 'View lesson'} ${icon('arrow')}</a></div>
    </div>
  </section>
  <div class="dashboard">
    <section class="card session-card">
      <div class="section-title"><div><h2>Today’s session</h2><p>${showStarter ? 'Your first notes' : lesson.title}</p></div><span class="pill">${icon('time')}${showStarter ? '10–15 min' : '15 min'}</span></div>
      <ol class="session-list">${sessionRows}</ol>
      <div class="card-foot row spread">${showStarter ? link(firstSessionLabel(), LEVEL_ZERO_PATH) :
        study ? practiceButton(study.toolLabel, study.tool.startsWith('repertoire/') ? 'practice-groove' :
          study.tool === 'tools/practice' ? 'practice-timer' : 'practice-tool') : playLessonGrooveButton('Play the practice groove')}
        ${showStarter ? '' : practiceButton('Songs for this level', 'practice-songs', 'secondary', 'songs')}</div>
    </section>
    <div class="stack">
      <section class="card transfer">
        <span class="step-icon">${icon('fretboard')}</span>
        <h2>${mode() === 'nylon' ? 'From nylon to bass' : 'Practice on bass'}</h2>
        <div class="string-chips" aria-label="Strings from low to high">${['E', 'A', 'D', 'G'].map(name => `<span>${name}</span>`).join('')}</div>
        <p>${mode() === 'nylon' ? 'Same notes and frets on the four low strings. A bass sounds one octave lower.' : courseLesson.bass}</p>
        ${practiceButton('Explore the fretboard', study?.tool === 'tools/fretboard' ? 'practice-tool' : 'practice-fretboard', 'secondary', 'fretboard')}
      </section>
      <section class="card progress-card"><div class="section-title"><h2>Your progress</h2><span>${completed}/${exercises.length + 1} levels</span></div>
        ${progressBar(completed, exercises.length + 1)}
        <div class="small-stats"><span>${icon('time')}${minutes(practiced)} today</span><a href="#reviews">${icon('reviews')}${dueReviews().length} due</a></div>
      </section>
    </div>
  </div>
  <div class="stack section practice-panels">
    ${showStarter ? '' : lessonTimerPanel(lesson)}
    ${showStarter ? '' : study ? studyToolPanel(lesson) : lessonGroovePanel()}
    ${study?.tool === 'tools/fretboard' ? '' : practicePanel('practice-fretboard', 'Fretboard explorer', renderFretboard())}
    ${showStarter ? '' : lessonSongPanel(songSetsByLevel.get(courseLesson.id))}
  </div>
  <section class="section today-study">
    <div class="section-title"><div><h2>Study without a bass</h2><p>Build musicianship alongside your playing. All five tracks work on nylon or with the browser tools.</p></div>
    ${link('View study plan', 'study', 'secondary', 'arrow')}</div>
    <div class="study-shortcuts">${studyTracks.map(track => `<a href="#study/${track.id}">${icon(track.icon)}<span>${track.title}</span></a>`).join('')}</div>
  </section>`;
}

function learningLinks(entries) {
  return `<ul class="learning-links" aria-label="Learning resources">${entries.map(([id, tip]) => {
    const { title, provider, format, href } = resources[id];
    return `<li><span class="learning-source">${esc(format)} · ${esc(provider)}</span>
      <a href="${esc(href)}">${esc(title)}</a>
      <small>${esc(tip)}</small></li>`;
  }).join('')}</ul>`;
}

function renderFirstSession() {
  const title = roadmapLessonNav() + pageHead('Level 0 · Start here', 'Your first 10–15 minutes, from holding the instrument to playing one note in time.', `
    <label class="field starter-instrument">Practice instrument
      <select id="starterInstrument">${Object.entries(tuning).map(([id, instrument]) => `<option value="${id}" ${mode() === id ? 'selected' : ''}>${instrument.label}</option>`).join('')}</select>
    </label>`);
  if (firstSessionReady()) {
    return title + `<section class="card starter-ready">
      <span class="step-icon">${icon('check')}</span>
      <h2>First session complete</h2>
      <p>Keep using open A. In Lesson 1, you’ll take the same steady count into a short bass groove and practice deciding exactly when each note stops.</p>
      <div class="row">${link('Continue to Lesson 1', 'roadmap/pulse', 'primary', 'arrow')}${link('Repeat the first session', LEVEL_ZERO_PATH + '/hold')}</div>
    </section>`;
  }

  const step = firstSessionStep();
  const index = firstSessionSteps.indexOf(step);
  const previous = firstSessionSteps[index - 1];
  const next = firstSessionSteps[index + 1];
  const tutorials = starterResources[step.id];
  const practice = {
    hold: () => '',
    strings: renderStarterStrings,
    tune: renderStarterPitch,
    count: () => renderStarterBeat(false),
    play: () => renderStarterBeat(true)
  }[step.id]();

  return title + `<div class="starter-layout">
    <section class="card starter-main">
      <header class="section-title"><div><p class="eyebrow">Step ${index + 1} of ${firstSessionSteps.length}</p><h2>${step.title}</h2><p>${step.intro}</p></div></header>
      ${practice}
      <ol class="starter-instructions">${step.tasks.map(task => `<li>${task}</li>`).join('')}</ol>
      ${learningLinks(tutorials[mode()] ?? tutorials)}
      <div class="starter-check"><span class="step-icon">${icon('check')}</span><div><h3>Try it yourself</h3><p>${step.check}</p></div></div>
      <div class="row spread starter-actions">
        ${previous ? link('Back', LEVEL_ZERO_PATH + '/' + previous.id) : link('Back to roadmap', 'roadmap')}
        ${next ? link('Next · ' + next.label, LEVEL_ZERO_PATH + '/' + next.id, 'primary', 'arrow')
          : button('Finish first session', 'finish-first-session', '', 'primary', 'check')}
      </div>
    </section>
    <nav class="card starter-nav" aria-label="First session steps">
      <h2>First session</h2>
      <ol>${firstSessionSteps.map((item, i) => `<li><a href="#${LEVEL_ZERO_PATH}/${item.id}" ${item === step ? 'aria-current="step"' : ''}>
        <span class="starter-number">${i + 1}</span>${item.label}</a></li>`).join('')}</ol>
    </nav>
  </div>`;
}

function renderStarterStrings() {
  const notes = openReferenceStrings(mode());
  return `<figure class="starter-string-map">
    <figcaption>Strings from thickest to thinnest. Tap a note to hear it.</figcaption>
    <ol>${notes.map(({ midi, number, name }, i) => `<li class="starter-string" ${i === 1 ? 'data-target' : ''}>
      <span class="starter-string-number">String ${number}</span><span class="starter-wire" style="--wire: ${notes.length * .62 - i * .48 + 1}px"></span>
      ${button(name, 'tone', 'data-midi="' + midi + '" aria-label="Hear open ' + name + ', string ' + number + '"', 'secondary')}
    </li>`).join('')}</ol>
  </figure>`;
}

function renderStarterPitch() {
  const reference = openReferenceStrings(mode())[1];
  return `<div class="starter-tool starter-pitch">
    <div><h3>Open A · string ${reference.number}</h3><p>Look for ${reference.label} if your tuner shows octave numbers.</p></div>
    ${button('Hear open A', 'tone', 'data-midi="' + reference.midi + '"', 'secondary', 'play')}
  </div>
  <p class="hint">This button plays a reference sound. Use a tuner to see what pitch your instrument is making.</p>`;
}

function renderStarterBeat(playing) {
  return `<div class="starter-tool starter-beat-tool">
    <div class="section-title"><div><h3>60 beats per minute</h3><p>Say one number per click.</p></div>
      ${button(firstSessionMetro.running ? 'Stop clicks' : 'Start clicks', 'first-session-click',
        'id="starterClick"', 'secondary', firstSessionMetro.running ? 'stop' : 'play')}</div>
    <ol class="starter-beats" aria-label="Four beat pattern">${[1, 2, 3, 4].map(beat =>
      `<li data-first-beat><span>${beat}</span>${playing ? `<small>${beat % 2 ? 'Play A' : 'Rest'}</small>` : ''}</li>`
    ).join('')}</ol>
  </div>`;
}

function roadmapImage(lesson, eager = false) {
  return `<img class="roadmap-art" src="media/roadmap/${lesson.id}.webp" width="438" height="438" alt=""
    ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}

function renderRoadmap() {
  if (inLevelZero) return renderFirstSession();
  if (selectedLesson) return renderLesson(selectedLesson);
  const next = exercises.find(lesson => available(lesson) && !done(lesson));
  const starter = needsFirstSession();
  const passed = exercises.filter(done).length + Number(firstSessionComplete());
  return `<section class="roadmap-hero roadmap-overview-hero">
      ${roadmapImage(next || exercises.at(-1), true)}
      <div class="roadmap-hero-copy">
        <h1>Bass roadmap</h1>
        <p>Build your timing, touch and fretboard skills on nylon. Each level pairs free tutorials with drills and songs.</p>
        <div class="row roadmap-actions">
          ${starter ? link(firstSessionLabel(), LEVEL_ZERO_PATH, 'primary', 'play')
            : next ? link('Continue · ' + next.title, 'roadmap/' + next.id, 'primary', 'arrow')
              : link('Continue with study tracks', 'study', 'primary', 'arrow')}
          ${starter ? `<a class="roadmap-hero-link" href="#roadmap/pulse">Explore Level 1 ${icon('arrow')}</a>`
            : !next && mode() === 'nylon' && !done(exercises[6]) ? `<a class="roadmap-hero-link" href="#roadmap/switch">Preview Level 7 ${icon('arrow')}</a>` : ''}
        </div>
      </div>
      <div class="roadmap-total">
        <div class="row spread"><strong>Roadmap progress</strong><span>${passed} of ${exercises.length + 1} passed</span></div>
        <div class="roadmap-meter" role="progressbar" aria-label="Roadmap lessons passed" aria-valuenow="${passed}" aria-valuemax="${exercises.length + 1}">
          <span ${firstSessionComplete() ? 'data-passed' : ''}></span>
          ${exercises.map(lesson => `<span ${done(lesson) ? 'data-passed' : ''}></span>`).join('')}
        </div>
      </div>
    </section>
    <article class="card section level-zero-card">
      <div><p class="eyebrow">Level 0 ${firstSessionComplete() ? '· Passed' : starter ? '· Up next' : ''}</p>
      <h2>Start here</h2><p>Get comfortable, find and tune open A, then play your first notes in time.</p></div>
      ${link(firstSessionComplete() ? 'Review Level 0' : firstSessionLabel(), LEVEL_ZERO_PATH, starter ? 'primary' : 'secondary', 'arrow')}
    </article>
    <section class="roadmap-phase"><div class="section-title"><div><h2>Core bass skills</h2><p>Practice on nylon guitar or four-string bass</p></div></div>
      <div class="roadmap-level-grid">${exercises.filter(lesson => !lesson.bassOnly).map(lesson => roadmapLevelCard(lesson, next)).join('')}</div>
    </section>
    <section class="roadmap-phase"><div class="section-title"><div><h2>Make the switch</h2><p>Preview on nylon, then check your sound and technique on electric bass.</p></div></div>
      <div class="roadmap-level-grid switch-grid">${exercises.filter(lesson => lesson.bassOnly).map(lesson => roadmapLevelCard(lesson, next)).join('')}</div>
    </section>
    <section class="card section roadmap-study-link">
      <div><h2>Study tracks</h2><p>Follow 30 lessons in theory, ear training, fretboard, reading and rhythm.</p></div>
      ${link('Explore study tracks', 'study', 'secondary', 'arrow')}
    </section>`;
}

function roadmapLevelCard(lesson, next) {
  const index = exercises.indexOf(lesson);
  const status = done(lesson) ? 'Passed' : lesson === next ? 'Up next' : !available(lesson) ? 'Nylon preview' : '';
  return `<a class="roadmap-level-card" href="#roadmap/${lesson.id}" ${lesson === next ? 'data-current' : ''}>
    <div class="roadmap-level-visual">${roadmapImage(lesson)}
      <span class="roadmap-level-number">Level ${index + 1}</span>
      ${status ? `<span class="roadmap-level-status">${status === 'Passed' ? icon('check') : ''}${status}</span>` : ''}
    </div>
    <div class="roadmap-level-body"><h3>${lesson.title}</h3><p>${lesson.summary}</p>
      <div class="row spread roadmap-level-footer"><span>${lesson.focus}</span>${icon('arrow')}</div></div>
  </a>`;
}

function roadmapLessonNav(lesson) {
  return `<div class="roadmap-lesson-nav">
    <a class="back-link" href="#roadmap">← Bass roadmap</a>
    <nav class="roadmap-level-tabs" aria-label="Roadmap levels">
      <a href="#${LEVEL_ZERO_PATH}" aria-label="Level 0 · Start here" ${inLevelZero ? 'aria-current="page"' : ''}>0</a>
      ${exercises.map((item, i) =>
        `<a href="#roadmap/${item.id}" aria-label="Level ${i + 1} · ${item.title}" ${lesson === item ? 'aria-current="page"' : ''}>${i + 1}</a>`
      ).join('')}
    </nav>
  </div>`;
}

function renderLesson(lesson) {
  const index = exercises.indexOf(lesson);
  const ready = available(lesson);
  const review = value('reviews', lessonKey(lesson), null);
  const songSet = songSetsByLevel.get(lesson.id);
  const steps = stepText(lesson);
  const tutorials = !ready ? nylonPreviewResources[lesson.id] : levelResources[lesson.id];
  const duration = routine.reduce((sum, step) => sum + step.minutes, 0);
  return roadmapLessonNav(lesson) + `    <section class="roadmap-hero roadmap-lesson-hero">
      ${roadmapImage(lesson, true)}
      <div class="roadmap-hero-copy">
        <div class="roadmap-lesson-meta"><span>Level ${index + 1}</span><span>${duration} min</span><span>${lesson.bpm} BPM</span>
        ${done(lesson) ? '<span>Passed</span>' : !ready ? '<span>Nylon preview</span>' : ''}</div>
        <h1>${lesson.title}</h1><p>${lesson.summary}</p>
        <div class="row roadmap-actions">
          ${button(ready ? 'Start session' : 'Practice the preview', 'start-session', 'data-id="' + lesson.id + '"', 'primary', 'play')}
          ${playLessonGrooveButton('Play the groove')}
        </div>
      </div>
    </section>
    ${index === 0 && needsFirstSession() ? `<p class="roadmap-first-link"><a href="#roadmap/0">New to playing? Start here</a> for setup, tuning, and your first counted notes.</p>` : ''}
    <div class="roadmap-lesson-layout">
      <div class="stack">
        <section class="card roadmap-session">
          <div class="section-title"><h2>${ready ? 'Practice steps' : 'Nylon preview'}</h2><span class="pill">${icon('time')}${duration} min</span></div>
          <ol class="roadmap-session-list">${routine.map((step, i) => `<li>
            <span class="roadmap-step-marker" aria-hidden="true">${icon(step.icon)}</span>
            <div><h3>${step.title}</h3><p>${steps[i]}</p>${learningLinks(tutorials[i])}</div><span class="duration">${step.minutes} min</span>
          </li>`).join('')}</ol>
        </section>
        ${lessonTimerPanel(lesson)}
        ${lessonGroovePanel()}
        <section class="card roadmap-checkpoint">
          <div class="section-title"><h2>Performance checkpoint</h2><span class="step-icon">${icon('check')}</span></div>
          <p>${lesson.checkpoint}</p>
          ${ready ? `<label class="checkpoint"><input type="checkbox" data-lesson-check="${lesson.id}" ${done(lesson) ? 'checked' : ''}> I can do this consistently</label>`
            : '<p class="hint">Complete this checkpoint with a four-string bass. Switch the practice instrument when you have one.</p>'}
          ${review ? `<a href="#reviews/all">Review scheduled for ${esc(dateLabel(review.due))}</a>` : ''}
        </section>
        ${card('Recall from memory', `<p>${lesson.recall}</p><details><summary>Show answer</summary><p>${lesson.answer}</p></details>
          ${button('Add to review queue', 'add-review', 'data-id="' + lesson.id + '"', 'secondary', 'reviews')}`)}
      </div>
      <aside class="stack">
        <section class="card roadmap-songs">
          <h2>Songs for this level</h2>
          <ul>${songSet.songs.map(song => `<li>${coverImage(song, 39)}<div><strong>${esc(song.title)}</strong><small>${esc(song.artist)}</small></div></li>`).join('')}</ul>
          <p>Study ${esc(songSet.player.name)}</p>
          ${practiceButton('Open songs & bassist study', 'practice-songs', 'secondary', 'songs')}
        </section>
        <section class="card roadmap-notes">
          <h2>Why it works</h2><p>${lesson.theory}</p>
          <h3>Instrument transfer</h3>
          <p><strong>${mode() === 'bass' ? 'On bass' : 'On nylon'}</strong> · ${mode() === 'bass' ? lesson.bass : lesson.nylon || lesson.preview}</p>
          ${mode() === 'nylon' ? `<p><strong>When you get a bass</strong> · ${lesson.bass}</p>` : ''}
        </section>
      </aside>
    </div>
    <div class="section">${lessonSongPanel(songSet)}</div>
    <nav class="roadmap-lesson-footer" aria-label="Continue the roadmap">
      ${index ? link('Previous level', 'roadmap/' + exercises[index - 1].id) : link('Previous · Start here', LEVEL_ZERO_PATH)}
      ${index + 1 < exercises.length ? link('Next · ' + exercises[index + 1].title, 'roadmap/' + exercises[index + 1].id, 'secondary', 'arrow')
        : link('Continue with study tracks', 'study', 'secondary', 'arrow')}
    </nav>`;
}

function renderStudy() {
  if (selectedStudy) return renderStudyLesson(selectedStudy);
  if (selectedTrack) return renderStudyTrack(selectedTrack);

  const passed = studyLessons.filter(done).length;
  return pageHead('Study tracks', 'A year of music skills you can build on nylon guitar. Start from any track and move on when you can use the skill from memory.') +
    `<section class="study-overview card">
      <div><h2>Practice through the year</h2><p>Use the week ranges as a pace guide. Revisit material in a different key, tempo or song before moving on.</p>
      <p><strong>Three days a week</strong> · Alternate theory and ear with fretboard and literacy each week. Practice rhythm every week.</p>
      <p><strong>Five days a week</strong> · Give each track one 15-minute session. Begin each session with something you learned last week.</p></div>
      <div class="study-total"><span class="step-icon">${icon('study')}</span><strong>${passed}/${studyLessons.length}</strong><span>checkpoints passed</span>${progressBar(passed, studyLessons.length)}</div>
    </section>
    <div class="study-track-grid section">${studyTracks.map(track => {
      const completed = track.lessons.filter(done).length;
      return `<a class="card study-track-card" href="#study/${track.id}">
        <div class="row spread"><span class="step-icon">${icon(track.icon)}</span><span class="pill">${completed}/${track.lessons.length} passed</span></div>
        <h2>${track.title}</h2><p>${track.summary}</p>
        <span class="study-link">Open track ${icon('arrow')}</span>
      </a>`;
    }).join('')}</div>
    <section class="card section">
      <h2>Year milestones</h2>
      <div class="milestones">${stages.map((stage, i) => `<article><p class="eyebrow">${stage.weeks}</p><div><h3>${stage.title}</h3><p>${stage.milestone}</p>
        <details class="milestone-lessons"><summary>Lessons for this milestone</summary>
          <ul>${studyTracks.map(track => `<li><a href="#${track.lessons[i].path}">${esc(track.lessons[i].title)}</a></li>`).join('')}</ul>
        </details></div></article>`).join('')}</div>
    </section>`;
}

function renderStudyTrack(track) {
  const passed = track.lessons.filter(done).length;
  const next = track.lessons.find(lesson => !done(lesson));
  return `<a class="back-link" href="#study">← Study tracks</a>` +
    pageHead(track.title, track.summary, next ? link('Continue track', next.path, 'primary', 'arrow') : '') +
    `<section class="card study-track-detail">
      <div class="section-title"><h2>Lessons</h2><span class="pill">${passed}/${track.lessons.length} checkpoints passed</span></div>
      ${progressBar(passed, track.lessons.length)}
      <div class="study-lesson-list">${track.lessons.map(lesson => `<a href="#${lesson.path}">
        <span class="step-icon">${icon(done(lesson) ? 'check' : track.icon)}</span>
        <span><strong>${lesson.title}</strong><small>${stages[lesson.stage].weeks} · ${stages[lesson.stage].title}</small></span>
        <span class="study-next">${done(lesson) ? 'Passed' : lesson === next ? 'Up next' : ''}</span>${icon('arrow')}
      </a>`).join('')}</div>
    </section>
    <section class="card section"><h2>Make each lesson last</h2>
      <p>On day one, work the drill slowly. The next time, start from memory and apply it to a groove or song. In a later week, change one variable and test the checkpoint again. Use the exercise either on your nylon guitar or with the browser tools when indicated.</p>
      <a href="#reviews">Open review queue ${icon('arrow')}</a>
    </section>`;
}

function renderStudyLesson(lesson) {
  const track = selectedTrack;
  const stage = stages[lesson.stage];
  const review = value('reviews', lesson.key, null);
  const next = track.lessons[lesson.stage + 1];

  return `<a class="back-link" href="#study/${track.id}">← ${track.title}</a>` +
    pageHead(lesson.title, stage.weeks + ' · ' + stage.title,
      button('Start 15-min session', 'start-study', 'data-key="' + lesson.key + '"', 'primary', 'play')) +
    `<div class="grid wide">
      ${card('Practice steps', `<ol class="session-list">${studyRoutine.map((block, i) =>
        `<li class="session-row"><span class="step-icon">${icon(block.icon)}</span><div><h3>${block.title}</h3><p>${lesson.steps[i]}</p>
          ${i === 0 ? learningLinks(studyResources[track.id][lesson.id]) : ''}</div><span class="duration">${block.minutes} min</span></li>`
      ).join('')}</ol><div class="card-foot">${practiceButton(lesson.toolLabel,
        lesson.tool.startsWith('repertoire/') ? 'practice-groove' : lesson.tool === 'tools/practice' ? 'practice-timer' : 'practice-tool')}</div>`)}
      <div class="stack">
        ${card('Checkpoint', `<p>${lesson.pass}</p>
          <label class="checkpoint"><input type="checkbox" data-study-check="${lesson.key}" ${done(lesson) ? 'checked' : ''}> I can do this from memory</label>`)}
        ${card('Recall question', `<p>${lesson.recall}</p><details><summary>Show answer</summary><p>${lesson.answer}</p></details>
          ${review ? `<a href="#reviews/all">Review scheduled for ${esc(dateLabel(review.due))}</a>` :
            button('Add to review queue', 'add-study-review', 'data-key="' + lesson.key + '"', 'secondary', 'reviews')}`)}
      </div>
    </div>
    <div class="stack section practice-panels">${lessonTimerPanel(lesson)}${studyToolPanel(lesson)}</div>
    <div class="row spread section">${link('All ' + track.title.toLowerCase() + ' lessons', 'study/' + track.id)}
      ${next ? link('Next lesson · ' + next.title, next.path, 'secondary', 'arrow') : link('Back to study plan', 'study', 'secondary', 'arrow')}
    </div>`;
}

function previewButton(id, label = 'Listen here', kind = 'primary') {
  return button(label, 'song-preview', 'data-preview="' + esc(id) + '" aria-controls="songPlayer"', kind, 'play');
}

function coverImage(song, size = 160) {
  return `<img class="song-cover" src="${songCover(song.id)}" width="${size}" height="${size}" alt="" loading="lazy" decoding="async">`;
}

function photoCredits(photo) {
  return `<span class="photo-credit">${photo.context ? esc(photo.context) + ' · ' : ''}Photo by <a href="${esc(photo.source)}" target="_blank" rel="noopener noreferrer">${esc(photo.by)}</a>
    · <a href="${esc(photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(photo.license)}</a>${photo.cropped ? ' · cropped' : ''}</span>`;
}

function renderSongs() {
  if (selectedSongSet) return renderSongLevel(selectedSongSet);

  const firstSet = songSets[0];
  const photo = playerPhotos[firstSet.level];
  return pageHead('Songs &amp; bassists', 'Three songs per level, with previews and practice assignments you can use on nylon guitar.') +
    `<section class="collection-hero">
      <img class="collection-portrait" src="${photo.image}" width="1160" height="770" alt="${esc(photo.alt)}" fetchpriority="high">
      <div class="collection-hero-copy">
        <p class="eyebrow">Featured bassist · Her’s</p>
        <h2>Audun<br>Laading</h2>
        <p>Hear how his bass locks in with the drum machine on “What Once Was”.</p>
        <div class="row">
          ${previewButton(firstSet.player.feature, 'Hear “What Once Was”')}
          <a class="collection-hero-link" href="#songs/${firstSet.level}">Level 1 songs ${icon('arrow')}</a>
        </div>
      </div>
      ${photoCredits(photo)}
    </section>
    <div class="section-title section collection-level-title"><div><h2>Pick your level</h2><p>Learn a section, then connect it to the rest of the song.</p></div></div>
    <div class="song-level-grid">${songSets.map((set, index) => {
      const lesson = exercises[index];
      const learned = set.songs.filter(songSectionLearned).length;
      return `<a class="card song-level-card" href="#songs/${set.level}">
        <div class="row spread"><span class="eyebrow">Level ${index + 1}</span><span class="pill">${learned}/3 sections learned</span></div>
        <h3>${lesson.title}</h3>
        <ul>${set.songs.map(song => `<li>${coverImage(song, 40)}<span><strong>${esc(song.title)}</strong><small>${esc(song.artist)}</small></span></li>`).join('')}</ul>
        <div class="row spread song-player-meta"><span><img src="${playerPhotos[set.level].image}" width="26" height="26" alt="" loading="lazy">Study ${esc(set.player.name)}</span>${icon('arrow')}</div>
      </a>`;
    }).join('')}</div>`;
}

function renderPlayerStudy(set) {
  const player = set.player;
  const photo = playerPhotos[set.level];
  const featured = songsById.get(player.feature);
  return `<section class="card player-study">
          <figure class="player-portrait">
            <img src="${photo.image}" width="760" height="550" alt="${esc(photo.alt)}">
            <figcaption class="player-portrait-label">
              <p class="eyebrow">Bassist study</p><h2>${esc(player.name)}</h2><p>${esc(player.artist)}</p>
            </figcaption>
          </figure>
          <div class="player-study-body">
            ${photoCredits(photo)}
            <p>${esc(player.listen)}</p>
            ${previewButton(player.feature, 'Hear “' + featured.title + '”')}
            <h3>Try it on your instrument</h3><p>${esc(player.copy)}</p>
            ${player.extra ? `<div>${previewButton(player.extra.id, player.extra.title, 'secondary')}</div>` : ''}
            <a class="player-credit-link" href="${esc(player.credit)}" target="_blank" rel="noopener noreferrer">Player credits ↗</a>
          </div>
        </section>`;
}

function renderSongLevel(set) {
  const index = songSets.indexOf(set);
  const lesson = exercises.find(item => item.id === set.level);
  const learned = set.songs.filter(songSectionLearned).length;
  return `<a class="back-link" href="#songs">← Songs &amp; bassists</a>` +
    pageHead('Level ' + (index + 1) + ' · ' + lesson.title,
      'Listen to the songs, practice the assigned sections, and hear how your bassist uses the same skill.',
      link('Open roadmap lesson', 'roadmap/' + lesson.id)) +
    `<nav class="tabs song-tabs" aria-label="Song levels">${songSets.map((item, i) =>
      `<a href="#songs/${item.level}" ${item === set ? 'aria-current="page"' : ''}>Level ${i + 1}</a>`
    ).join('')}</nav>
    <div class="collection-level">
      <section class="stack collection-tracks" aria-labelledby="songAssignments">
        <div class="section-title song-section-head"><h2 id="songAssignments">Songs to learn</h2><span id="songLevelProgress" class="pill">${learned}/3 sections learned</span></div>
        ${set.songs.map((song, i) => renderSongAssignment(song, i === 0)).join('')}
      </section>
      <aside class="stack collection-sidebar">
        ${renderPlayerStudy(set)}
        ${card(mode() === 'nylon' ? 'Play these on nylon' : 'Play these on bass', `<p>${
          mode() === 'nylon'
            ? 'Use the four thickest strings, E–A–D–G. If a recorded note is below your range, try it an octave up. Keep the same rhythm and the same note name.'
            : 'Start with a clean sound so you can hear note lengths and string noise. Follow the assigned section and build up to the recording’s tempo.'
        }</p>${playLessonGrooveButton('Practice this level’s groove')}`)}
        ${songSets[index + 1] ? link('Level ' + (index + 2) + ' songs', 'songs/' + songSets[index + 1].level, 'secondary', 'arrow') : ''}
      </aside>
    </div><div class="section">${lessonGroovePanel()}</div>`;
}

function renderSongAssignment(song, expanded) {
  const status = songStatus(song);
  return `<article class="card song-assignment">
    <header class="track-header">
      ${coverImage(song)}
      <div class="track-header-copy"><p class="eyebrow">${esc(song.style)}</p><h3>${esc(song.title)}</h3><p>${esc(song.artist)}</p>
      ${previewButton(song.id, 'Listen here')}</div>
    </header>
    <details id="song-assignment-${song.id}" class="track-practice" ${expanded ? 'open' : ''}>
      <summary>Practice assignment <span>${esc(song.focus)}</span></summary>
      <dl class="song-practice">
        <div><dt>Section</dt><dd>${esc(song.section)}</dd></div>
        <div><dt>Listen</dt><dd>${esc(song.listen)}</dd></div>
        <div><dt>Play</dt><dd>${esc(song.play)}</dd></div>
        <div><dt>Checkpoint</dt><dd>${esc(song.check)}</dd></div>
      </dl>
      <div class="field song-status">
        <label for="song-status-${song.id}">Progress for ${esc(song.title)}</label>
        <select id="song-status-${song.id}" data-song-status="${song.id}">${Object.entries(songStates).map(([id, label]) =>
          `<option value="${id}" ${id === status ? 'selected' : ''}>${label}</option>`
        ).join('')}</select>
      </div>
    </details>
  </article>`;
}

function openSongPreview(id, trigger) {
  const track = previewsById.get(id);
  if (!track) return;

  const panel = $('#songPlayer');
  const label = track.name || track.title;
  if (currentPreview !== id) {
    const frame = document.createElement('iframe');
    frame.title = label + ' · Spotify';
    frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    const loading = document.createElement('p');
    loading.className = 'preview-loading';
    loading.setAttribute('role', 'status');
    loading.textContent = 'Loading Spotify…';
    frame.addEventListener('load', () => loading.remove(), { once: true });
    frame.src = previewUrl(track.recording);
    $('#songPlayerEmbed').replaceChildren(frame, loading);
    $('#songPlayerTitle').textContent = label;
    currentPreview = id;
  }
  previewTrigger = trigger;
  panel.hidden = false;
  if (groovePlaying || metro.running) {
    stopGroove();
    metro.stop();
    render();
  }
  $('#songPlayerTitle').focus({ preventScroll: true });
}

function closeSongPreview(restoreFocus = false) {
  if (!currentPreview) return;
  const previous = currentPreview;
  currentPreview = null;
  $('#songPlayerEmbed').replaceChildren();
  $('#songPlayer').hidden = true;
  if (restoreFocus) {
    const trigger = previewTrigger?.isConnected ? previewTrigger : $$('#main [data-preview]').find(control => control.dataset.preview === previous);
    (trigger || $('#main')).focus({ preventScroll: true });
  }
  previewTrigger = null;
}

function selectGroove(lesson) {
  stopGroove();
  activeGroove = lesson;
  grooveBpm = lesson.bpm;
  revealGrid = lesson.id !== 'ear';
}

function renderGrooveCard(showLessonLink = true) {
  const lesson = activeGroove;
  const counts = ['1', '&', '2', '&', '3', '&', '4', '&'];
  const barGrid = revealGrid ? `<div class="groove-grid">${lesson.bars.map(({ chord, hits }, i) => `<div class="groove-bar">
    <h3>Bar ${i + 1} <span>${chord}</span></h3><div class="groove-slots">${counts.map((count, slot) => {
      const match = hits.find(([at]) => at * 2 === slot);
      const held = hits.some(([at, , , length = 1]) => at * 2 < slot && (at + length) * 2 > slot);
      const label = match ? pitchName(strings()[match[1]] + match[2]) : held ? '—' : '·';
      const position = match ? pitchName(strings()[match[1]]) + match[2] : '';
      const description = match ? label + ', ' + pitchName(strings()[match[1]]) + ' string fret ' + match[2] : held ? 'Keep holding' : 'Rest';
      return `<div class="groove-cell" data-slot="${i * 8 + slot}" ${slot % 2 ? '' : 'data-beat'}>
        <span>${count}</span><b title="${description}" aria-label="${description}">${label}</b><small>${position}</small></div>`;
    }).join('')}</div></div>`).join('')}</div>
    <p class="hint">A0 means open A. A3 means fret 3 on A. The dash holds the previous note and the dot marks silence.</p>` : '';
  return `<section class="card"><div class="section-title"><div><h2>${lesson.groove}</h2><p>${lesson.focus} · 4/4</p></div>${showLessonLink ? `<a href="#roadmap/${lesson.id}">Open lesson ${icon('arrow')}</a>` : ''}</div>
    <label class="field tempo-field">Tempo <output id="grooveTempoValue">${grooveBpm} BPM</output>
      <input id="grooveTempo" type="range" min="40" max="120" value="${grooveBpm}"></label>
    <div class="row groove-actions">${button(groovePlaying === 'demo' ? 'Stop demo' : 'Hear bass & drums', 'groove-demo', 'id="grooveDemo"', 'primary', groovePlaying === 'demo' ? 'stop' : 'play')}
      ${mode() === 'nylon' ? button(groovePlaying === 'nylon' ? 'Stop nylon demo' : 'Hear nylon & drums', 'groove-nylon', '', 'secondary', groovePlaying === 'nylon' ? 'stop' : 'play') : ''}
      ${button(groovePlaying === 'drums' ? 'Stop drums' : 'Drums only', 'groove-drums', 'id="grooveDrums"', 'secondary', groovePlaying === 'drums' ? 'stop' : 'play')}${button(revealGrid ? 'Hide note grid' : 'Reveal note grid', 'toggle-grid', 'id="grooveGridToggle" aria-expanded="' + revealGrid + '"', 'text')}</div>
    ${barGrid}</section>`;
}

function renderGrooves() {
  const lesson = activeGroove;
  return pageHead('Groove library', 'Hear a model bass line, then switch to drums only and play the part yourself.',
    practiceButton('Songs for this level', 'practice-songs', 'secondary', 'songs')) +
    `<div class="grid wide">
    ${renderGrooveCard()}
    <section class="card"><h2>Practice grooves</h2><div class="groove-list">${exercises.map(item => `<a href="#repertoire/${item.id}" ${item === lesson ? 'aria-current="true"' : ''}><span>${item.groove}</span><small>${item.bpm} BPM</small></a>`).join('')}</div></section></div><div class="section">${lessonSongPanel(songSetsByLevel.get(lesson.id))}</div>`;
}

const metroControl = { metroBeats: 'beats', metroSub: 'sub', metroGap: 'gapBars' };
const metro = new Metronome((beat, silent = false) => {
  $$('.beat-dot').forEach((el, i) => el.classList.toggle('on', i === beat));
  $('#beatDots')?.setAttribute('data-silent', String(silent));
});
const firstSessionMetro = new Metronome(beat => {
  $$('[data-first-beat]').forEach((el, i) => el.classList.toggle('on', i === beat));
});
firstSessionMetro.bpm = 60;
const groove = new GroovePlayer(step => {
  $$('.groove-cell.on').forEach(el => el.classList.remove('on'));
  if (step >= 0) $(`[data-slot="${step}"]`)?.classList.add('on');
});

function stopGroove() {
  groove.stop();
  groovePlaying = '';
}

function setTimer(lesson = current(), focusMinutes = 0) {
  const blocks = focusMinutes ? [{ title: 'Focus block', minutes: focusMinutes }] : lesson.track ? studyRoutine : routine;
  timer = { lesson, focusMinutes, blocks, index: 0, remaining: blocks[0].minutes * 60, end: 0, elapsed: 0 };
}

function pauseTimer() {
  if (!timer.end) return;
  const left = Math.max(0, Math.ceil((timer.end - Date.now()) / 1000));
  timer.elapsed += Math.max(0, timer.remaining - left);
  timer.remaining = left;
  timer.end = 0;
}

function advanceTimer() {
  pauseTimer();
  if (timer.index + 1 < timer.blocks.length) {
    timer.index++;
    timer.remaining = timer.blocks[timer.index].minutes * 60;
  } else {
    timer.remaining = 0;
  }
}

function updateTimer() {
  if (!timer) return;
  if (timer.end && Date.now() >= timer.end) {
    advanceTimer();
    note(72, .22).catch(() => {});
    toast(timer.remaining ? 'Ready for ' + timer.blocks[timer.index].title.toLowerCase() + '.' : 'Session complete. Log your practice when ready.');
  }
  if (!$('#timerValue')) return;
  const left = timer.end ? Math.max(0, Math.ceil((timer.end - Date.now()) / 1000)) : timer.remaining;
  const last = timer.index === timer.blocks.length - 1;
  $('#timerValue').textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
  $('#timerHeading').textContent = timer.blocks[timer.index].title;
  $('#timerStep').textContent = 'Block ' + (timer.index + 1) + ' of ' + timer.blocks.length;
  $('#timerCue').textContent = timer.focusMinutes ? 'Choose one small part to isolate. Slow down, make one change, then retry.' : stepText(timer.lesson)[timer.index];
  $('#timerToggle').textContent = timer.end ? 'Pause' : left ? 'Start' : 'Complete';
  $('#timerToggle').disabled = last && left === 0;
  $('#timerNext').disabled = last;
}

const intervalOptions = [['Perfect fourth', 5], ['Perfect fifth', 7], ['Octave', 12]];
const directionOptions = [['Down', -3], ['Same', 0], ['Up', 3]];
const qualityOptions = [['Major', [0, 4, 7]], ['Minor', [0, 3, 7]]];
const earModes = {
  direction: { title: 'Pitch direction', question: 'Did the second pitch go up, go down, or stay the same?', options: directionOptions },
  interval: { title: 'Intervals', question: 'How far apart are the notes? Listen for a fourth, a fifth or an octave.', options: intervalOptions },
  quality: { title: 'Chord quality', question: 'Listen to the three notes together. Is the chord major or minor?', options: qualityOptions }
};
let earMode = 'direction';
let earQuestion = null;
let fretRoot = 9;
let fretPattern = 'All notes';
let fretQuestion = null;
let fretQuizRange = 'natural';
let readingMode = 'pitch';
let readingPitch = null;
let readingBar = 0;
let readingCounts = false;
let readingOutput = null;
let readingPlayback = 0;
let recording = null;
let recordingPending = false;
let recordBlob = null;
let recordUrl = '';

function newEarQuestion() {
  const { options } = earModes[earMode];
  return { options, choice: options[Math.floor(Math.random() * options.length)], root: 43 + Math.floor(Math.random() * 12), heard: false, answer: '' };
}

function newFretQuestion() {
  const found = strings().flatMap((open, string) =>
    Array.from({ length: fretQuizRange === 'full' ? 13 : 6 }, (_, fret) => ({ string, fret, name: pitchName(open + fret) }))
  );
  const pool = fretQuizRange === 'natural' ? found.filter(item => item.name.length === 1) : found;
  return { ...pool[Math.floor(Math.random() * pool.length)], answer: '' };
}

function newReadingPitch() {
  const pool = writtenNotes.filter(([name]) => name !== readingPitch?.note);
  const [note, midi] = pool[Math.floor(Math.random() * pool.length)];
  return { note, midi, answer: '' };
}

const toolViews = { practice: renderRhythm, fretboard: renderFretboard, ear: renderEar, reading: renderReading, record: renderRecording };

function renderTools() {
  return pageHead('Practice tools', 'Keep time, find your notes and listen back to your playing.') +
    `<nav class="tabs" aria-label="Practice tools">${Object.entries(toolTabs).map(([id, label]) =>
      `<a href="#tools/${id}" ${toolTab === id ? 'aria-current="page"' : ''}>${label}</a>`
    ).join('')}</nav>` + toolViews[toolTab]();
}

function renderRhythm() {
  if (!timer) setTimer();
  return `<div class="grid two">${renderTimerCard()}${renderMetronomeCard()}</div>`;
}

function renderTimerCard() {
  return `<section class="card tool-card">
      <div class="section-title"><div><h2>Practice timer</h2><p>${timer.lesson.title}</p></div><span class="step-icon">${icon('time')}</span></div>
      <div class="row">${[0, 10, 25].map(n => button(n ? n + ' min focus' : '15 min guided', 'timer-preset', 'data-minutes="' + n + '" aria-pressed="' + (n === timer.focusMinutes) + '"')).join('')}</div>
      <div class="clock" id="timerValue"></div><div class="timer-detail"><h3 id="timerHeading"></h3><span id="timerStep"></span></div>
      <p id="timerCue"></p><div class="row">${button('Start', 'timer-toggle', 'id="timerToggle"', 'primary')}${button('Next block', 'timer-next', 'id="timerNext"')}${button('Reset', 'timer-reset')}</div>
      ${button('Log this session', 'timer-log', '', 'text', 'journal')}
    </section>`;
}

function renderMetronomeCard() {
  return `<section class="card tool-card">
      <div class="section-title"><div><h2>Metronome</h2><p>Choose a tempo you can sustain comfortably.</p></div><span class="step-icon">${icon('tools')}</span></div>
      <div class="clock"><output id="metroBpmValue">${metro.bpm}</output><small>BPM</small></div>
      <input id="metroBpm" aria-label="Metronome tempo" type="range" min="35" max="200" value="${metro.bpm}">
      <div class="row">${[50, 60, 75, 90].map(bpm => button(String(bpm), 'metro-preset', 'data-bpm="' + bpm + '"')).join('')}</div>
      <div class="form-grid">
        <label class="field">Beats per bar<select id="metroBeats">${[2, 3, 4, 6].map(n => `<option value="${n}" ${metro.beats === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="field">Subdivision<select id="metroSub">${['Quarter notes', 'Eighth notes', 'Triplets', 'Sixteenths'].map((name, i) =>
          `<option value="${i + 1}" ${metro.sub === i + 1 ? 'selected' : ''}>${name}</option>`
        ).join('')}</select></label>
      </div>
      <label class="field">Gap practice<select id="metroGap">${[[0, 'Continuous click'], [1, '1 bar on, 1 bar silent'], [2, '2 bars on, 2 bars silent']].map(([n, text]) =>
        `<option value="${n}" ${metro.gapBars === n ? 'selected' : ''}>${text}</option>`).join('')}</select></label>
      ${metro.gapBars ? '<p class="hint">Keep counting through the silent bars and compare your beat 1 when the click comes back.</p>' : ''}
      <div id="beatDots" class="beat-dots" aria-hidden="true">${Array.from({ length: metro.beats }, () => '<i class="beat-dot"></i>').join('')}</div>
      ${button(metro.running ? 'Stop metronome' : 'Start metronome', 'metro-toggle', 'id="metroToggle"', 'primary', metro.running ? 'stop' : 'play')}</section>`;
}

function renderFretboard() {
  const quiz = fretPattern === 'Note quiz';
  if (quiz && !fretQuestion) fretQuestion = newFretQuestion();
  const pattern = patterns[fretPattern] || [];
  const board = strings().map((open, string) => `<div class="fret-row"><span>${pitchName(open)}</span>${Array.from({ length: 13 }, (_, fret) => {
    const pitch = open + fret;
    const distance = (pitch - fretRoot + 120) % 12;
    const target = quiz && fretQuestion.string === string && fretQuestion.fret === fret;
    const label = quiz ? target ? 'Identify this note' : 'Hidden note' : pitchName(pitch);
    return `<button class="fret ${target || !quiz && pattern.includes(distance) ? 'mark' : ''} ${!quiz && distance === 0 ? 'root' : ''}" type="button" data-action="tone" data-midi="${pitch}" ${quiz ? 'disabled' : ''} aria-label="${label}, ${pitchName(open)} string fret ${fret}"><span>${quiz ? target ? '?' : '·' : label}</span></button>`;
  }).join('')}</div>`).join('');
  return `<section class="card">
    <div class="section-title"><div><h2>Fretboard explorer</h2><p>${tuning[mode()].label} · E–A–D–G, shown low to high</p></div></div>
    <div class="form-grid compact">
      <label class="field">Root<select id="fretRoot" ${quiz ? 'disabled' : ''}>${pitchNames.map((name, i) => `<option value="${i}" ${fretRoot === i ? 'selected' : ''}>${name}</option>`).join('')}</select></label>
      <label class="field">Highlight<select id="fretPattern">${[...Object.keys(patterns), 'Note quiz'].map(name => `<option ${fretPattern === name ? 'selected' : ''}>${name}</option>`).join('')}</select></label>
    </div>
    ${quiz ? `<label class="field compact">Quiz range<select id="fretQuizRange">${[['natural', 'Natural notes, frets 0–5'], ['first', 'All notes, frets 0–5'], ['full', 'All notes, frets 0–12']].map(([id, text]) =>
      `<option value="${id}" ${id === fretQuizRange ? 'selected' : ''}>${text}</option>`).join('')}</select></label>` : ''}
    <div class="fret-scroll" tabindex="0" role="region" aria-label="Scrollable fretboard"><div class="fret-board">
      <div class="fret-row fret-numbers"><span>Fret</span>${Array.from({ length: 13 }, (_, i) => `<span>${i}</span>`).join('')}</div>${board}</div></div>
    ${quiz ? `<div class="row">${pitchNames.filter(name => fretQuizRange !== 'natural' || name.length === 1).map(name => button(name, 'fret-answer', 'data-note="' + name + '"' + (fretQuestion.answer ? ' disabled' : ''))).join('')}</div>
      <p class="feedback" aria-live="polite">${fretQuestion.answer || 'Name the note marked with a question mark.'}</p>${button('Next note', 'fret-new')}`
      : `<p class="hint">Tap a note to hear it. Fret 0 is an open string. The orange dots mark every ${pitchNames[fretRoot]} (the selected root). Each fret raises the pitch by one semitone.</p>
         ${fretPattern === 'All notes' ? '' : `<p>${pitchNames[fretRoot]} · ${pattern.map(n => pitchNames[(fretRoot + n) % 12]).join(' · ')}</p>`}`}
    </section>`;
}

function renderEar() {
  if (!earQuestion) earQuestion = newEarQuestion();
  const attempts = Object.entries(state.ear).filter(([id, record]) => id.startsWith('bass-' + earMode + '-') && record.value);
  const correct = attempts.filter(([, record]) => record.value.correct).length;
  return `<div class="grid wide">
    ${card('Listen and identify', `
      <div class="row">${Object.entries(earModes).map(([id, entry]) =>
        button(entry.title, 'ear-mode', 'data-mode="' + id + '" aria-pressed="' + (id === earMode) + '"')
      ).join('')}</div>
      <p>${earModes[earMode].question}</p>
      <div class="row">${button('Play the notes', 'ear-play', 'id="earPlay"', 'primary', 'play')}${button('New question', 'ear-new')}</div>
      <div class="row">${earQuestion.options.map(([name], i) => button(name, 'ear-answer', 'data-option="' + i + '"' +
        (!earQuestion.heard || earQuestion.answer ? ' disabled' : '')
      )).join('')}</div><p class="feedback" aria-live="polite">${earQuestion.answer || 'Listen once before answering.'}</p>
      <details><summary>Hear examples</summary><div class="row">${earQuestion.options.map(([name], index) =>
        button(name, 'ear-example', 'data-option="' + index + '"')
      ).join('')}</div></details>`)}
    ${card('Listening progress', `<p class="stat">${correct} <small>of ${attempts.length} correct</small></p><p>Try finding both pitches on the fretboard. Say the interval or direction before checking it.</p>${practiceButton('Open the fretboard', 'practice-fretboard', 'secondary', 'fretboard')}`)}
    </div>${page === 'today' ? '' : `<div class="section">${practicePanel('practice-fretboard', 'Fretboard explorer', renderFretboard())}</div>`}`;
}

function renderReading() {
  const quiz = readingMode === 'pitch';
  if (!readingPitch) readingPitch = newReadingPitch();
  const bar = readingBars[readingBar];
  return `<div class="grid wide">
    <section class="card reading-lab">
      <div class="section-title"><div><h2>Read bass clef</h2><p>Name a written note or count an example in 4/4.</p></div><span class="step-icon">${icon('literacy')}</span></div>
      <div class="row">${[['pitch', 'Name the note'], ['bar', 'Read a bar']].map(([id, label]) =>
        button(label, 'reading-mode', 'data-mode="' + id + '" aria-pressed="' + (readingMode === id) + '"')
      ).join('')}</div>
      ${quiz ? `<figure class="score-frame">${staff([{ note: readingPitch.note, length: 1 }], { quiz: true, reveal: Boolean(readingPitch.answer) })}</figure>
        <div class="row">${['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(name =>
          button(name, 'reading-answer', 'data-note="' + name + '"' + (readingPitch.answer ? ' disabled' : ''))
        ).join('')}</div>
        <p class="feedback" aria-live="polite">${readingPitch.answer || 'Say the note name before you choose.'}</p>
        <div class="row">${button('Next note', 'reading-next', '', 'primary')}${readingPitch.answer
          ? button('Hear the note', 'tone', 'data-midi="' + (readingPitch.midi - (mode() === 'bass' ? 12 : 0)) + '"', 'secondary', 'play') : ''}</div>` :
        `<label class="field">Example<select id="readingBar">${readingBars.map((item, i) => `<option value="${i}" ${i === readingBar ? 'selected' : ''}>${item.title}</option>`).join('')}</select></label>
        <figure class="score-frame">${staff(bar.events, { counts: readingCounts })}</figure>
        <div class="row">${button('Hear the bar at 60 BPM', 'reading-play', '', 'primary', 'play')}${button(readingCounts ? 'Hide counts' : 'Show counts', 'reading-counts', 'aria-pressed="' + readingCounts + '"')}</div>
        <p class="hint">Count a full bar out loud before playing. The demo plays a click on each beat and holds tied notes across the count.</p>`}
    </section>
    <div class="stack">
      ${card('Bass clef landmarks', `<p>The dots sit above and below the F line.</p>
        <dl class="reading-landmarks"><div><dt>Lines, bottom to top</dt><dd>G · B · D · F · A</dd></div><div><dt>Spaces, bottom to top</dt><dd>A · C · E · G</dd></div></dl>
        <p>Electric bass sounds an octave below this written notation. Written E2 on the lower ledger line maps to open E1 on bass and open E2 on nylon.</p>
        <a href="#study/literacy/clef">Open the bass clef lesson ${icon('arrow')}</a>`)}
      ${card('Count note values', `<p>In these 4/4 examples, an eighth is half a beat, a quarter is one, and a half note is two. A tie holds the pitch. A rest leaves silence in the count.</p>
        <a href="#study/literacy/durations">Practice rhythm notation ${icon('arrow')}</a>`)}
    </div>
  </div>`;
}

function renderRecording() {
  const nylon = mode() === 'nylon';
  const notes = openReferenceStrings(mode());
  return `<div class="grid two">
    ${card('Open-string tuning reference', `<p>${tuning[mode()].label} · low to high</p>
      <div class="row">${notes.map(({ midi, label }) => button(label, 'tone', 'data-midi="' + midi + '"')).join('')}</div>
      <p>Play the reference, then adjust the open string until it matches. For automatic pitch detection, use a clip-on tuner or a tuner app. ${nylon ? 'Use standard classical guitar tuning.' : 'If the lowest pitch is hard to hear, use headphones or match the octave above.'}</p>
      ${nylon ? '' : button('Hear octave above low E', 'tone', 'data-midi="40"')}`)}
    ${card('Record a practice take', `<p>Play four bars, then listen for one fix. Start with timing, even volume or clean silence.</p>
      ${button(recording ? 'Stop recording' : recordingPending ? 'Waiting for microphone…' : 'Record practice', 'record',
        'id="recordControl"' + (recordingPending ? ' disabled' : ''), 'primary', recording ? 'stop' : 'play')}
      ${recording ? '<p class="feedback" role="status">Recording in progress</p>' : ''}
      ${recordUrl ? `<audio controls src="${recordUrl}"></audio>${button('Download recording', 'record-save', '', 'secondary')}` : ''}
      <p class="hint">Recordings stay in this tab. Download the take before closing the page.</p>`)}
  </div>`;
}

function renderGuide() {
  const foundations = [
    ['Start with one note', 'Tune first. Sit or stand so the instrument rests securely and your wrists stay relaxed. Identify the thickest string, E, and the next string, A. A fret number tells you where to press. Fret 0 means pluck without pressing.'],
    ['Think like a bass player', 'Listen to the kick and hear where the chords change. Build your part around the beat and the root. Give each note a deliberate length. Listen to the whole arrangement before adding a fill.'],
    ['Use the instrument you have', 'Standard nylon guitar is E2–A2–D3–G3–B3–E4. A standard four-string bass is E1–A1–D2–G2. On guitar, practice on strings 6, 5, 4 and 3. Each fret keeps the same note name across the two instruments on those strings, one octave apart.'],
    ['Learn the next instrument', 'When you get a bass, start with the grooves you already know. Find a comfortable strap height, use a quiet clean sound, shift across wider frets and listen for strings ringing through the pickup. Compare plucking locations and rebuild a light touch.']
  ];
  const habits = [
    ['Pick one improvement', 'Choose something you can hear, such as a late beat 1 or a string ringing through a rest.'],
    ['Make the loop smaller', 'Isolate one beat or one string crossing. Count out loud and lower the tempo until you can repeat it cleanly.'],
    ['Test tomorrow', 'Try from memory before opening the lesson. When it feels stable, change the tempo slightly or play in a new position.'],
    ['Log a useful sentence', 'Write down what changed and what you will test next. “Rest on beat 2 went cleanly at 60 BPM” gives you a target for the next session.']
  ];
  const listening = [
    ['Bill Withers · Ain’t No Sunshine', 'Tap the pulse and notice how much room the bass leaves for the vocal. Where does a held note end?'],
    ['The White Stripes · Seven Nation Army', 'Clap the rhythm of the low riff, then trace whether each pitch repeats, rises or falls. The original riff uses a guitar with an octave effect and is a useful ear exercise for bass.'],
    ['Fleetwood Mac · Dreams', 'Listen to the bass and kick together through a chord change. Mark any note that lands between the main beats.'],
    ['Simple arrangement challenge', 'Find one section of a favorite track. Play only the roots with a steady pulse. Add one change in rhythm or note length and listen to what it does to the song.']
  ];
  const items = rows => rows.map(([title, body]) => `<div class="guide-item"><h3>${title}</h3><p>${body}</p></div>`).join('');
  return pageHead('Bass essentials', 'A practical starting point for your hands, ears and practice habits.') +
    `<div class="grid two">${card('Technique and transfer', items(foundations))}${card('A practice mindset', items(habits))}</div>
    <div class="section">${card('Listen for the bass', items(listening))}</div>`;
}

function renderReviews() {
  const due = dueReviews();
  const entries = reviewAll ? reviewEntries() : due;
  return pageHead('Review queue', 'Try the idea from memory before opening the lesson or reading the answer.') +
    `<div class="row review-actions">${button('Due now (' + due.length + ')', 'review-due', 'aria-pressed="' + !reviewAll + '"')}
      ${button('All scheduled', 'review-all', 'aria-pressed="' + reviewAll + '"')}</div>` +
    card('Scheduled practice', entries.length ? entries.map(review => {
      const lesson = lessonByKey.get(review.id);
      return `<article class="guide-item"><div class="section-title"><h3><a href="#${lessonPath(lesson)}">${lesson.title}</a></h3>
        <span class="pill">${review.due <= today() ? 'Due' : esc(dateLabel(review.due))}</span></div>
        <p>${lesson.recall}</p><details><summary>Show answer</summary><p>${lesson.answer}</p></details>
        ${review.due <= today() ? `<div class="row">${button('Again tomorrow', 'review-again', 'data-key="' + review.id + '"')}${button('Got it', 'review-good', 'data-key="' + review.id + '"', 'primary')}</div>` : ''}
      </article>`;
    }).join('') : '<p class="empty">Nothing is due here. Pass a checkpoint or add a recall question from the roadmap or study tracks.</p>');
}

function renderJournal() {
  const entries = sessions();
  const total = entries.reduce((sum, entry) => sum + entry.minutes, 0);
  return pageHead('Practice journal', 'Track what you heard, what improved and what you’ll test next.',
    button('Log practice', 'log', '', 'primary', 'plus')) +
    card('Sessions', `<p class="hint">${entries.length} ${entries.length === 1 ? 'session' : 'sessions'} · ${minutes(total)} total</p>` +
      (entries.length ? entries.map(entry => `<article class="journal-item">
        <div class="section-title"><div><h3>${esc(entry.objective || (entry.style || 'Instrument') + ' practice')}</h3>
        <p>${esc(dateLabel(entry.date))} · ${esc(entry.style || 'Practice')}${lessonByKey.has(String(entry.level)) ? ' · ' + lessonByKey.get(String(entry.level)).title : ''}</p></div><b class="pill">${esc(minutes(entry.minutes))}</b></div>
        ${[['', entry.activities], ['Improved', entry.improved], ['Mistakes', entry.mistakes], ['Next', entry.next], ['Recording', entry.recording]]
          .filter(([, text]) => text).map(([label, text]) => `<p class="journal-notes">${label ? `<strong>${label} </strong>` : ''}${esc(text)}</p>`).join('')}
        ${entry.tempo || entry.rating ? `<p class="hint">${[entry.tempo ? esc(entry.tempo) + ' BPM' : '', entry.rating ? 'Rating ' + esc(entry.rating) + '/5' : ''].filter(Boolean).join(' · ')}</p>` : ''}
        <div class="row">${button('Edit', 'log-edit', 'data-id="' + esc(entry.id) + '"', 'text')}${button('Remove', 'log-remove', 'data-id="' + esc(entry.id) + '"', 'danger')}</div>
      </article>`).join('') : '<p class="empty">Your first practice session will appear here.</p>'));
}

function logDialog(entry = {}) {
  const defaultLesson = lessonKey(current());
  const selection = String(entry.level || defaultLesson);
  const oldLevel = entry.level && !lessonByKey.has(selection);
  const field = (label, name, placeholder = '') => `<label class="field">${label}<textarea name="${name}" placeholder="${placeholder}">${esc(entry[name] || '')}</textarea></label>`;
  openDialog(entry.id ? 'Edit practice session' : 'Log practice', `<form id="logForm" class="stack" data-id="${esc(entry.id || '')}">
    <div class="form-grid">
      <label class="field">Date<input name="date" type="date" required value="${esc(entry.date || today())}"></label>
      <label class="field">Minutes<input name="minutes" type="number" min="1" max="720" required value="${esc(entry.minutes ?? 15)}"></label>
      <label class="field">Focus<select name="style">${[...new Set(['Bass', ...(entry.style ? [entry.style] : [])])].map(style =>
        `<option value="${esc(style)}" ${entry.style === style ? 'selected' : ''}>${esc(style)}</option>`
      ).join('')}</select></label>
      <label class="field">Lesson<select name="level">${oldLevel ? `<option value="${esc(selection)}" selected>Earlier course · ${esc(selection)}</option>` : ''}
        <optgroup label="Roadmap">${exercises.map(lesson => `<option value="${recordKey(lesson)}" ${selection === recordKey(lesson) ? 'selected' : ''}>${lesson.title}</option>`).join('')}</optgroup>
        ${studyTracks.map(track => `<optgroup label="${track.title}">${track.lessons.map(lesson => `<option value="${recordKey(lesson)}" ${selection === recordKey(lesson) ? 'selected' : ''}>${lesson.title}</option>`).join('')}</optgroup>`).join('')}</select></label>
    </div>
    <label class="field">Practice objective<input name="objective" value="${esc(entry.objective || '')}" placeholder="Land the first beat of each bar"></label>
    ${field('What did you practice?', 'activities')}
    ${field('What improved?', 'improved')}
    ${field('What went wrong?', 'mistakes')}
    ${field('What will you test next?', 'next')}
    <div class="form-grid">
      <label class="field">Comfortable tempo (BPM)<input name="tempo" type="number" min="20" max="350" value="${esc(entry.tempo || '')}"></label>
      <label class="field">Self-assessment<select name="rating"><option value="">Optional</option>${[1, 2, 3, 4, 5].map(n =>
        `<option value="${n}" ${Number(entry.rating) === n ? 'selected' : ''}>${n}/5</option>`
      ).join('')}</select></label>
    </div>
    <label class="field">Recording reference (optional)<input name="recording" value="${esc(entry.recording || '')}" placeholder="Local filename or note"></label>
    <button class="btn primary" type="submit">Save practice session</button>
    </form>`);
}

function renderSettings() {
  return pageHead('Settings', 'Manage your appearance, encrypted backups and optional GitHub sync.') +
    `<div class="grid wide">
    ${card('GitHub sync', `
      <p>Sync progress to your own repository. The app encrypts the data in your browser and uses <code>data/progress.enc.json</code> on the chosen branch.</p>
      ${creds ? `<p><strong>${esc(creds.repo)}</strong> · ${esc(creds.branch)}</p><div class="row">
        ${button('Sync now', 'sync-now', '', 'primary')}${button('Disconnect', 'disconnect')}</div>` :
        `<form id="syncForm" class="stack">
          <div class="form-grid"><label class="field">Repository<input name="repo" required value="mhdkarimi2002/guitar-mastery" autocomplete="off"></label>
          <label class="field">Branch<input name="branch" required value="main" autocomplete="off"></label></div>
          <label class="field">Fine-grained GitHub token<input name="token" type="password" required autocomplete="off"></label>
          <label class="field">Encryption passphrase (12+ characters)<input name="password" type="password" minlength="12" required autocomplete="off"></label>
          <button class="btn primary" type="submit">Connect and sync</button>
        </form>`}
      <p id="syncFeedback" class="hint" aria-live="polite">${esc(syncLabel)}</p>
      <details><summary>Set up sync</summary>
        <p>Create a fine-grained token scoped to your progress repository with Contents read/write permission. Use the same passphrase on each device. The token and passphrase stay in memory until you reload or disconnect. Local device storage is plaintext.</p>
        <a target="_blank" rel="noopener noreferrer" href="https://github.com/settings/personal-access-tokens/new">Create a GitHub token ↗</a>
      </details>`)}
    <div class="stack">
      ${card('Backup and restore', `<p>Export an encrypted backup or merge a previous backup into the current device.</p><div class="row">
        ${button('Export backup', 'backup-export')}${button('Import backup', 'backup-import')}</div>`)}
      ${card('Appearance', `<div class="row">${button('Light', 'theme-light', 'aria-pressed="' + (document.documentElement.dataset.theme === 'light') + '"')}
        ${button('Dark', 'theme-dark', 'aria-pressed="' + (document.documentElement.dataset.theme === 'dark') + '"')}</div>`)}
    </div></div>`;
}

function openDialog(title, body) {
  const dialog = $('#dialog');
  dialog.innerHTML = `<div class="section-title"><h2 id="dialogTitle">${title}</h2><button class="icon-btn" type="button" data-action="close-dialog" aria-label="Close dialog">×</button></div>${body}`;
  if (!dialog.open) dialog.showModal();
}

function backupDialog(importing) {
  openDialog(importing ? 'Import encrypted backup' : 'Export encrypted backup', `<form id="${importing ? 'importForm' : 'exportForm'}" class="stack">
    ${importing ? '<label class="field">Backup file<input name="file" type="file" accept=".json,application/json" required></label>' : ''}
    <label class="field">Encryption passphrase<input name="password" type="password" ${importing ? '' : 'minlength="12"'} required autocomplete="off"></label>
    <button class="btn primary" type="submit">${importing ? 'Merge backup' : 'Download backup'}</button>
    </form>`);
}

function download(data, filename) {
  const url = URL.createObjectURL(data);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

const views = {
  today: renderToday,
  roadmap: renderRoadmap,
  study: renderStudy,
  songs: renderSongs,
  repertoire: renderGrooves,
  tools: renderTools,
  guide: renderGuide,
  reviews: renderReviews,
  journal: renderJournal,
  settings: renderSettings
};

function practiceButton(label, panel, kind = 'secondary', symbol = '') {
  return button(label, 'open-practice-panel', 'data-panel="' + panel + '" aria-controls="' + panel + '"', kind, symbol);
}

function playLessonGrooveButton(label) {
  return button(label, 'open-lesson-groove', 'aria-controls="practice-groove"', 'secondary', 'play');
}

function practicePanel(id, title, content, expanded = false) {
  return `<details class="practice-panel" id="${id}" ${expanded ? 'open' : ''}>
    <summary id="${id}-heading">${title}</summary><div class="practice-panel-body">${content}</div>
  </details>`;
}

function lessonTimerPanel(lesson) {
  const timerControls = timer?.lesson === lesson ? renderTimerCard() : card('Practice timer', `
    <p>Start the guided blocks when you are ready.</p>
    ${button('Start timer', lesson.track ? 'start-study' : 'start-session',
      lesson.track ? 'data-key="' + lesson.key + '"' : 'data-id="' + lesson.id + '"', 'primary', 'play')}`);
  return practicePanel('practice-timer', 'Timer & metronome', `<div class="grid two">${timerControls}${renderMetronomeCard()}</div>`,
    timer?.lesson === lesson && timer.end > 0);
}

function lessonGroovePanel() {
  return practicePanel('practice-groove', activeGroove.groove, renderGrooveCard(false));
}

function lessonSongPanel(set) {
  return practicePanel('practice-songs', 'Songs & bassist study', `<div class="collection-level">
    <section class="stack" aria-label="Songs to learn">
      ${set.songs.map((song, i) => renderSongAssignment(song, i === 0)).join('')}
    </section>
    ${renderPlayerStudy(set)}
  </div>`);
}

function studyToolPanel(lesson) {
  if (lesson.tool.startsWith('repertoire/')) return lessonGroovePanel();
  const tool = lesson.tool.split('/')[1];
  return tool === 'practice' ? '' : practicePanel('practice-tool', toolTabs[tool], toolViews[tool]());
}

function revealPracticePanel(id) {
  const panel = $('#' + id);
  if (!panel) return;
  panel.open = true;
  panel.scrollIntoView({ block: 'nearest' });
  panel.querySelector('summary')?.focus({ preventScroll: true });
}

function startLessonTimer(lesson) {
  if (!lesson) return;
  if (timer?.lesson !== lesson || !timer.remaining) setTimer(lesson);
  if (lesson.bpm && !metro.running) metro.bpm = lesson.bpm;
  if (!timer.end) timer.end = Date.now() + timer.remaining * 1000;
  render();
  revealPracticePanel('practice-timer');
}

function render(preservePanels = true) {
  const panels = preservePanels ? $$('#main details[id]').map(panel => [panel.id, panel.open]) : [];
  const active = document.activeElement;
  const focusId = preservePanels && active?.id && $('#main').contains(active) ? active.id : null;
  const study = page === 'today' ? nextStudyLesson() : selectedStudy;
  const practiceGroove = study?.tool.startsWith('repertoire/') ? exercises.find(lesson => lesson.id === study.tool.split('/')[1])
    : selectedLesson || (selectedSongSet ? exercises.find(lesson => lesson.id === selectedSongSet.level) :
      page === 'today' ? current() : null);
  if (practiceGroove && activeGroove !== practiceGroove) selectGroove(practiceGroove);
  navigation();
  $('#main').innerHTML = views[page]();
  for (const [id, open] of panels) {
    const panel = $('#' + id);
    if (panel) panel.open = open;
  }
  updateSync();
  updateTimer();
  if (focusId) document.getElementById(focusId)?.focus({ preventScroll: true });
}

function closeMenu() {
  $('#sidebar').classList.remove('open');
  $('#menu').setAttribute('aria-expanded', 'false');
  $('#navBackdrop').hidden = true;
}

function route() {
  let [destination, sub, unit] = location.hash.slice(1).split('/');
  if (destination === 'start') {
    unit = sub;
    destination = 'roadmap';
    sub = '0';
    window.history?.replaceState(null, '', '#' + LEVEL_ZERO_PATH + (unit ? '/' + unit : ''));
  }
  if (destination === 'main') {
    $('#main').focus();
    return;
  }
  page = destination === 'chordbook' ? 'tools' : Object.hasOwn(routes, destination) ? destination : 'today';
  const lesson = exercises.find(item => item.id === sub) || exercises[Number(sub) - 1];
  inLevelZero = page === 'roadmap' && sub === '0';
  selectedLesson = page === 'roadmap' && !inLevelZero ? lesson : null;
  selectedSongSet = page === 'songs' ? songSetsByLevel.get(sub) || songSets[Number(sub) - 1] : null;
  selectedTrack = page === 'study' ? studyTracks.find(track => track.id === sub) : null;
  selectedStudy = selectedTrack?.lessons.find(item => item.id === unit);
  if (page === 'reviews') reviewAll = sub === 'all';
  if (inLevelZero) {
    startRoute = unit;
    if (firstSessionSteps.some(step => step.id === unit) && value('settings', FIRST_STEP_KEY, null) !== unit) {
      save('settings', FIRST_STEP_KEY, unit);
    }
  }
  if (!inLevelZero || firstSessionReady() || !['count', 'play'].includes(firstSessionStep().id)) firstSessionMetro.stop();
  toolTab = destination === 'chordbook' ? 'fretboard' : Object.hasOwn(toolTabs, sub) ? sub : 'practice';
  metro.stop();
  stopReading();
  stopGroove();
  closeSongPreview();
  if (page === 'repertoire' && activeGroove !== (lesson || exercises[0])) selectGroove(lesson || exercises[0]);
  closeMenu();
  render(false);
  window.scrollTo(0, 0);
  if (destination) $('#main').focus({ preventScroll: true });
}

function go(path) {
  if (location.hash === '#' + path) route();
  else location.hash = path;
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('#theme').innerHTML = icon('sun') + (theme === 'dark' ? 'Light appearance' : 'Dark appearance');
  try { localStorage.setItem('stillnote-bass-theme', theme); } catch {}
}

async function playEarSound(root, shape) {
  const instrument = mode();
  const audio = await prepareAudio(instrument);
  const context = audio.c;
  const start = context.currentTime + .025;
  if (Array.isArray(shape)) {
    for (const interval of shape) stringAt(audio, instrument, root + interval, start, .83, .22);
  } else {
    stringAt(audio, instrument, root, start, .48);
    stringAt(audio, instrument, root + shape, start + .57, .55);
  }
}

function stopReading() {
  readingPlayback++;
  readingOutput?.disconnect();
  readingOutput = null;
}

async function playReadingBar() {
  stopReading();
  const playback = readingPlayback;
  const instrument = mode();
  const audio = await prepareAudio(instrument, 'kit');
  const context = audio.c;
  if (playback !== readingPlayback) return;
  const output = context.createGain();
  output.connect(context.destination);
  readingOutput = output;
  const start = context.currentTime + .06;
  const octave = instrument === 'bass' ? 12 : 0;
  for (let beat = 0; beat < 4; beat++) clickAt(audio, start + beat, beat, false, output);
  for (const attack of readingTimeline(readingBars[readingBar].events)) {
    stringAt(audio, instrument, attack.midi - octave, start + attack.beat, attack.length * .91, .4, output);
  }
  setTimeout(() => { if (playback === readingPlayback) stopReading(); }, 4200);
}

function markReview(lesson, result) {
  const key = recordKey(lesson);
  const previous = value('reviews', key, null);
  if (result === 'add' && previous) {
    toast('Already scheduled for ' + dateLabel(previous.due) + '.');
    return;
  }
  save('reviews', key, scheduleReview(previous, result !== 'again'));
  render();
  toast('Review scheduled.');
}

const actions = {
  'song-preview': ({ preview }, control) => openSongPreview(preview, control),
  'close-song-preview': () => closeSongPreview(true),
  'first-session-click': async () => {
    if (firstSessionMetro.running) firstSessionMetro.stop();
    else await firstSessionMetro.start();
    if (inLevelZero) {
      render();
      $('#starterClick')?.focus({ preventScroll: true });
    }
  },
  'finish-first-session': () => {
    if (!firstSessionComplete()) save('checks', FIRST_SESSION_KEY, true);
    go(LEVEL_ZERO_PATH + '/ready');
  },
  log: () => logDialog(),
  'log-edit': ({ id }) => {
    const entry = sessions().find(item => item.id === id);
    if (entry) logDialog(entry);
  },
  'log-remove': ({ id }) => {
    if (!sessions().some(entry => entry.id === id)) return;
    openDialog('Remove this session?', `<p>This entry will be removed from your practice journal.</p><div class="row">
      ${button('Cancel', 'close-dialog')}${button('Remove session', 'log-confirm', 'data-id="' + esc(id) + '"', 'danger')}</div>`);
  },
  'log-confirm': ({ id }) => {
    save('sessions', id, null);
    $('#dialog').close();
    render();
  },
  'close-dialog': () => $('#dialog').close(),
  'open-practice-panel': ({ panel }) => revealPracticePanel(panel),
  'open-lesson-groove': async () => {
    revealPracticePanel('practice-groove');
    if (!groovePlaying) await playGroove('demo');
    $('#practice-groove summary')?.focus({ preventScroll: true });
  },
  'start-session': ({ id }) => startLessonTimer(exercises.find(item => item.id === id)),
  'start-study': ({ key }) => startLessonTimer(lessonByKey.get(key)),
  'timer-preset': ({ minutes }) => {
    setTimer(timer.lesson, Number(minutes));
    render();
  },
  'timer-toggle': () => {
    if (timer.end) pauseTimer();
    else if (timer.remaining) timer.end = Date.now() + timer.remaining * 1000;
    updateTimer();
  },
  'timer-reset': () => {
    setTimer(timer.lesson, timer.focusMinutes);
    updateTimer();
  },
  'timer-next': () => {
    advanceTimer();
    updateTimer();
  },
  'timer-log': () => {
    pauseTimer();
    updateTimer();
    logDialog({ minutes: timer.elapsed ? Math.max(1, Math.round(timer.elapsed / 60)) : '', level: recordKey(timer.lesson), objective: timer.lesson.title, tempo: metro.bpm });
  },
  'metro-toggle': async () => {
    if (metro.running) metro.stop();
    else {
      closeSongPreview();
      await metro.start();
    }
    render();
  },
  'metro-preset': ({ bpm }) => {
    metro.bpm = Number(bpm);
    render();
  },
  'toggle-grid': () => {
    revealGrid = !revealGrid;
    render();
  },
  'groove-demo': () => playGroove('demo'),
  'groove-nylon': () => playGroove('nylon'),
  'groove-drums': () => playGroove('drums'),
  tone: ({ midi }) => note(Number(midi), 2, mode()),
  'ear-mode': ({ mode }) => {
    earMode = mode;
    earQuestion = newEarQuestion();
    render();
  },
  'ear-new': () => {
    earQuestion = newEarQuestion();
    render();
  },
  'ear-play': async () => {
    const question = earQuestion;
    await playEarSound(question.root, question.choice[1]);
    if (question === earQuestion && $('#earPlay')) {
      question.heard = true;
      render();
    }
  },
  'ear-example': ({ option }) => playEarSound(48, earModes[earMode].options[Number(option)][1]),
  'ear-answer': ({ option }) => {
    if (!earQuestion.heard || earQuestion.answer) return;
    const correct = earQuestion.options[Number(option)] === earQuestion.choice;
    earQuestion.answer = (correct ? 'Correct. ' : 'Try comparing the examples. ') + 'The answer is ' + earQuestion.choice[0].toLowerCase() + '.';
    save('ear', 'bass-' + earMode + '-' + crypto.randomUUID(), { mode: earMode, correct, date: today() });
    render();
  },
  'fret-new': () => {
    fretQuestion = newFretQuestion();
    render();
  },
  'fret-answer': ({ note }) => {
    if (fretQuestion.answer) return;
    const answer = pitchName(strings()[fretQuestion.string] + fretQuestion.fret);
    fretQuestion.answer = (note === answer ? 'Correct. ' : 'Keep at it. ') + 'That note is ' + answer + '.';
    render();
  },
  'reading-mode': ({ mode }) => {
    stopReading();
    readingMode = mode;
    render();
  },
  'reading-next': () => {
    readingPitch = newReadingPitch();
    render();
  },
  'reading-answer': ({ note }) => {
    if (readingPitch.answer) return;
    readingPitch.answer = (readingPitch.note.startsWith(note) ? 'Correct. ' : 'Try the next note. ') +
      'This is written ' + readingPitch.note + '.';
    render();
  },
  'reading-play': playReadingBar,
  'reading-counts': () => {
    readingCounts = !readingCounts;
    render();
  },
  record: toggleRecording,
  'record-save': () => {
    if (!recordBlob) return;
    const ext = recordBlob.type.includes('mp4') ? 'm4a' : recordBlob.type.includes('ogg') ? 'ogg' : 'webm';
    download(recordBlob, 'stillnote-bass-' + today() + '.' + ext);
  },
  'add-review': ({ id }) => markReview(exercises.find(lesson => lesson.id === id), 'add'),
  'add-study-review': ({ key }) => markReview(lessonByKey.get(key), 'add'),
  'review-again': ({ key }) => markReview(lessonByKey.get(key), 'again'),
  'review-good': ({ key }) => markReview(lessonByKey.get(key), 'good'),
  'review-all': () => go('reviews/all'),
  'review-due': () => go('reviews'),
  'backup-export': () => backupDialog(false),
  'backup-import': () => backupDialog(true),
  'theme-light': () => { applyTheme('light'); render(); },
  'theme-dark': () => { applyTheme('dark'); render(); },
  'sync-now': runSync,
  disconnect: () => {
    creds = null;
    clearTimeout(syncTimeout);
    syncLabel = 'Saved on device';
    syncError = false;
    render();
  }
};

async function playGroove(part) {
  closeSongPreview();
  const previous = groovePlaying;
  stopGroove();
  if (previous !== part) {
    groovePlaying = part;
    try {
      const instrument = part === 'demo' ? 'bass' : part === 'nylon' ? 'nylon' : null;
      await groove.start(activeGroove, grooveBpm, tuning[instrument]?.strings, instrument);
    } catch (error) {
      stopGroove();
      render();
      throw error;
    }
  }
  if ($('#grooveDemo')) render();
}

async function toggleRecording() {
  if (recordingPending) return;
  recordingPending = true;
  try {
    if (recording) {
      const active = recording;
      recording = null;
      recordBlob = await active.stop();
      if (recordUrl) URL.revokeObjectURL(recordUrl);
      recordUrl = URL.createObjectURL(recordBlob);
    } else {
      render();
      recording = await micRecorder();
    }
  } finally {
    recordingPending = false;
    if ($('#recordControl')) render();
  }
}

document.addEventListener('click', async event => {
  const control = event.target.closest('[data-action]');
  const action = actions[control?.dataset.action];
  if (!action) return;
  try {
    await action(control.dataset, control);
  } catch (error) {
    toast(error.message || 'This action could not be completed.');
  }
});

document.addEventListener('toggle', ({ target }) => {
  if (target.id === 'practice-groove' && target.isConnected && !target.open && groovePlaying) {
    stopGroove();
    render();
  }
}, true);

document.addEventListener('input', ({ target }) => {
  if (target.id === 'metroBpm') {
    metro.bpm = Number(target.value);
    $('#metroBpmValue').textContent = metro.bpm;
  }
  if (target.id === 'grooveTempo') {
    grooveBpm = Number(target.value);
    $('#grooveTempoValue').textContent = grooveBpm + ' BPM';
  }
});

document.addEventListener('change', async ({ target }) => {
  const id = target.dataset.lessonCheck;
  const studyKey = target.dataset.studyCheck;
  const songId = target.dataset.songStatus;
  if (songsById.has(songId) && Object.hasOwn(songStates, target.value)) {
    save('songs', songKey(songId), target.value);
    const count = $('#songLevelProgress');
    if (count && selectedSongSet) {
      count.textContent = selectedSongSet.songs.filter(songSectionLearned).length + '/3 sections learned';
    }
  }
  if (id || studyKey) {
    const lesson = studyKey ? lessonByKey.get(studyKey) : exercises.find(item => item.id === id);
    if (!lesson || !available(lesson)) return;
    const key = recordKey(lesson);
    save('checks', key, target.checked);
    if (target.checked && !value('reviews', key, null)) save('reviews', key, scheduleReview(null, true));
    render();
    $(studyKey ? `[data-study-check="${studyKey}"]` : `[data-lesson-check="${id}"]`)?.focus({ preventScroll: true });
  }
  if (target.id === 'instrument' || target.id === 'starterInstrument') {
    save('settings', 'bass-instrument', target.value);
    stopGroove();
    stopReading();
    fretQuestion = null;
    closeMenu();
    render();
    if (target.id === 'starterInstrument') $('#starterInstrument')?.focus();
  }
  if (target.id === 'fretRoot') {
    fretRoot = Number(target.value);
    render();
    $('#fretRoot').focus();
  }
  if (target.id === 'fretPattern') {
    fretPattern = target.value;
    fretQuestion = null;
    render();
    $('#fretPattern').focus();
  }
  if (target.id === 'fretQuizRange') {
    fretQuizRange = target.value;
    fretQuestion = null;
    render();
    $('#fretQuizRange').focus();
  }
  if (target.id === 'readingBar') {
    stopReading();
    readingBar = Number(target.value);
    readingCounts = false;
    render();
    $('#readingBar').focus();
  }
  if (Object.hasOwn(metroControl, target.id)) {
    const restart = metro.running;
    metro.stop();
    metro[metroControl[target.id]] = Number(target.value);
    if (restart) {
      try { await metro.start(); } catch (error) { toast(error.message); }
    }
    if ($('#metroBpm')) {
      render();
      $('#' + target.id).focus();
    }
  }
  if (target.id === 'grooveTempo' && groovePlaying) {
    const part = groovePlaying;
    stopGroove();
    try { await playGroove(part); } catch (error) { toast(error.message); }
    $('#grooveTempo')?.focus();
  }
});

document.addEventListener('submit', async event => {
  const form = event.target;
  if (!['logForm', 'syncForm', 'exportForm', 'importForm'].includes(form.id)) return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  try {
    if (form.id === 'logForm') {
      const id = form.dataset.id || crypto.randomUUID();
      const entry = { ...value('sessions', id, {}), ...data, minutes: Number(data.minutes), tempo: Number(data.tempo) || null, rating: Number(data.rating) || null };
      if (!entry.date || !Number.isInteger(entry.minutes) || entry.minutes < 1 || entry.minutes > 720) throw Error('Use a valid date and duration.');
      save('sessions', id, entry);
      $('#dialog').close();
      render();
      toast('Practice logged.');
    } else if (form.id === 'syncForm') {
      if (!crypto.subtle) throw Error('Encrypted sync requires HTTPS.');
      const repo = data.repo.trim();
      const branch = data.branch.trim();
      const token = data.token.trim();
      if (!/^[\w.-]+\/[\w.-]+$/.test(repo) || !branch || !token || data.password.length < 12) {
        throw Error('Enter a repository, branch, token and passphrase of at least 12 characters.');
      }
      creds = { repo, branch, token, password: data.password };
      form.reset();
      await runSync();
      if (syncError) creds = null;
      if (page === 'settings') render();
    } else if (form.id === 'exportForm') {
      const backup = await encryptState(state, data.password);
      download(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }), 'stillnote-backup-' + today() + '.json');
      $('#dialog').close();
      toast('Encrypted backup downloaded.');
    } else {
      if (!data.file?.size || data.file.size > 5_000_000) throw Error('Select a backup under 5 MB.');
      const incoming = await decryptState(JSON.parse(await data.file.text()), data.password);
      state = mergeStates(state, incoming);
      persist();
      scheduleSync();
      $('#dialog').close();
      render();
      toast('Backup merged.');
    }
  } catch (error) {
    toast(error.message || 'Could not save your changes.');
  } finally {
    submit.disabled = false;
  }
});

$('#menu').addEventListener('click', () => {
  const open = $('#sidebar').classList.toggle('open');
  $('#menu').setAttribute('aria-expanded', String(open));
  $('#navBackdrop').hidden = !open;
  if (open) $('#nav a[aria-current]')?.focus();
});
$('#navBackdrop').addEventListener('click', () => {
  closeMenu();
  $('#menu').focus();
});
$('#theme').addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
  if (page === 'settings') render();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#sidebar').classList.contains('open')) {
    closeMenu();
    $('#menu').focus();
  } else if (event.key === 'Escape' && currentPreview) {
    closeSongPreview(true);
  }
});
window.addEventListener('hashchange', route);
window.addEventListener('online', () => { if (creds) runSync(); });
window.addEventListener('storage', event => {
  if (event.key !== STORAGE_KEY || !event.newValue) return;
  try {
    state = mergeStates(state, validateState(JSON.parse(event.newValue)));
    if (!$('#dialog').open && !['tools', 'repertoire'].includes(page)) render();
  } catch {}
});
window.addEventListener('pagehide', () => {
  closeSongPreview();
  metro.stop();
  firstSessionMetro.stop();
  stopGroove();
  stopReading();
  if (recording) recording.stop().catch(() => {});
});
let theme = 'light';
try { if (localStorage.getItem('stillnote-bass-theme') === 'dark') theme = 'dark'; } catch {}
applyTheme(theme);
setInterval(updateTimer, 200);
route();
