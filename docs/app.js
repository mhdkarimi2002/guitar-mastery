import {grades, modules, firstPass, levelSkills, exercises, lessonKey, openReferenceStrings, patterns, pitchName, pitchNames, routine, tuning, songSets, alternateScores, firstSessionSteps} from './midnight.js?v=foundation2';
import { shapes, chordLevels, diagram } from './chordbook.js?v=foundation2';
import { icon } from './icons.js?v=foundation2';
import { stages, studyLessons, studyRoutine, studyTracks } from './study.js?v=foundation2';
import { readingBars, readingTimeline, staff, writtenNotes } from './reading.js?v=foundation2';
import { prepareAudio, clickAt, note, stringAt, Metronome, micRecorder } from './audio.js?v=foundation2';
import {
  STORAGE_KEY, emptyState, validateState, mergeStates, writeRecord, getRecord, localDate,
  scheduleReview, encryptState, decryptState, syncWithGitHub
} from './state.js?v=foundation2';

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
  today: 'Today', roadmap: 'Roadmap', chordbook: 'Chordbook', songs: 'Repertoire', tools: 'Practice tools',
  study: 'Study tracks', guide: 'Practice guide', reviews: 'Review queue', journal: 'Practice journal', settings: 'Settings'
};
const toolTabs = { practice: 'Timer & metronome', fretboard: 'Fretboard', ear: 'Ear trainer', reading: 'Reading lab', record: 'Tuning & recording' };
const recordKey = lesson => lesson.key ?? lessonKey(lesson);
const lessonPath = lesson => lesson.path ?? 'roadmap/' + lesson.id;
const lessonByKey = new Map([...exercises, ...studyLessons].map(lesson => [recordKey(lesson), lesson]));
const songSetsByLevel = new Map(songSets.map(set => [set.level, set]));
const songsById = new Map(songSets.flatMap(set => set.songs.map(song => [song.id, song])));
const songStates = {
  'not-started': 'Not started', practicing: 'Practicing', learned: 'Section learned', 'full-song': 'Full song learned'
};
const songKey = id => 'midnight-song-' + id;
const songStatus = song => value('songs', songKey(song.id), 'not-started');
const songSectionLearned = song => ['learned', 'full-song'].includes(songStatus(song));
const value = (collection, key, fallback) => getRecord(state, collection, key, fallback);
const mode = () => 'nylon';
const strings = () => tuning[mode()].strings;
const done = lesson => value('checks', recordKey(lesson), false) === true;
const current = () => exercises.find(lesson => !done(lesson)) || exercises.at(-1);
const studiesByPath = new Map(studyLessons.map(item => [item.path, item]));
const linkedStudies = lesson => lesson.study.map(path => studiesByPath.get('study/' + path));
const recommendedSong = set => set.songs.find(song => songStatus(song) === 'practicing')
  || set.songs.find(song => !songSectionLearned(song)) || set.songs[0];
const FIRST_SESSION_KEY = 'foundation-first-session';
const FIRST_STEP_KEY = 'foundation-first-step';
const firstSessionComplete = () => value('checks', FIRST_SESSION_KEY, false) === true;
const needsFirstSession = () => !firstSessionComplete();
const firstSessionReady = () => firstSessionComplete() && (!startRoute || startRoute === 'ready');
const firstSessionStep = () => firstSessionSteps.find(step => step.id === startRoute)
  || firstSessionSteps.find(step => step.id === value('settings', FIRST_STEP_KEY, null)) || firstSessionSteps[0];
const firstSessionLabel = () => value('settings', FIRST_STEP_KEY, 'hold') === 'hold' ? 'Start from zero' : 'Continue first session';
const stepText = lesson => {
  if (lesson.track) return lesson.steps;
  const i=exercises.indexOf(lesson)+1;
  const unit=nextModule(i);
  if (!unit) return lesson.steps;
  const skill=levelSkills[lesson.id][unit.skills[0]-1];
  return [skill.start,skill.apply,skill.check];
};

let page = 'today';
const LEVEL_ZERO_PATH = 'start';
let guidedStart = false;
let inLevelZero = false;
let startRoute;
let selectedLesson = null;
let chordLevel = 0;
let selectedSongSet = null;
let selectedTrack = null;
let selectedStudy = null;
let toolTab = 'practice';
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
    if (!$('#dialog').open && !['tools', 'settings'].includes(page)) render();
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
  const bookTarget = selectedLesson ? exercises.indexOf(selectedLesson)+1 :
    inLevelZero ? 0 : selectedSongSet ? songSets.indexOf(selectedSongSet)+1 : null;
  const navPath = id => id === 'chordbook' && bookTarget !== null ? 'chordbook/' + bookTarget : id;
  const groups = [
    ['Practice', ['today', 'roadmap', 'songs', 'chordbook', 'tools']],
    ['Learn', ['study', 'guide', 'reviews', 'journal', 'settings']]
  ];
  $('#nav').innerHTML = groups.map(([label, items]) =>
    `<div class="nav-group"><p>${label}</p>${items.map(id =>
      `<a class="nav-link" href="#${navPath(id)}" ${page === id ? 'aria-current="page"' : ''}>${icon(id)}${routes[id]}${id === 'reviews' && dueReviews().length ? `<span class="count">${dueReviews().length}</span>` : ''}</a>`
    ).join('')}</div>`
  ).join('');
  $('#breadcrumb').textContent = 'Studio / ' + routes[page];
}

function nextStudyLesson() {
  if (exercises.some(lesson => !done(lesson))) return null;
  return stages.flatMap((_, i) => studyTracks.map(track => track.lessons[i])).find(lesson => !done(lesson));
}

function renderToday() {
  const showStarter = needsFirstSession();
  const courseLesson = current();
  const basicsComplete = exercises.every(done);
  const study = nextStudyLesson();
  const lesson = study || courseLesson;
  const index = exercises.indexOf(courseLesson);
  const completed = exercises.filter(done).length + Number(firstSessionComplete());
  
  const studyTrack = study && studyTracks.find(track => track.id === study.track);
  const parallelStudy = linkedStudies(courseLesson).find(item => !done(item)) || study;
  const courseIndex = exercises.indexOf(courseLesson)+1;
  const preview = !showStarter && firstPass[courseIndex];
  const nextSong = preview ? songsById.get(preview[0]) : recommendedSong(songSetsByLevel.get(courseLesson.id));
  const practiced = sessions().filter(entry => ['Guitar foundations','Blues & Jazz'].includes(entry.style) && entry.date === today())
    .reduce((total, entry) => total + entry.minutes, 0);
  const date = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  const blocks = showStarter ? [
    { title: 'Find open A', icon: 'hand', text: 'Get comfortable, find string 5 and play with a pick.' },
    { title: 'Tune your guitar', icon: 'ear', text: 'Match open A first, then check all six pitches.' },
    { title: 'Count and play', icon: 'tools', text: 'Count four clicks at a time and play on beats 1 and 3.' }
  ] : (study ? studyRoutine : routine).map((step, i) => ({ ...step, text: stepText(lesson)[i] }));

  const sessionRows = blocks.map(step => `<li class="session-row">
    <span class="step-icon">${icon(step.icon)}</span>
    <div><h3>${step.title}</h3><p>${step.text}</p></div>
    ${step.minutes ? `<span class="duration">${step.minutes} min</span>` : ''}
  </li>`).join('');

  return `<div class="page-head"><div><p class="eyebrow date">${esc(date)}</p><h1>Today</h1><p>Your practice plan for guitar, from the first note to the stage.</p></div>${button('Log practice', 'log', '', 'secondary', 'plus')}</div>
  <section class="hero">
    <div class="hero-content">
      <div class="hero-label"><span></span>${showStarter ? 'FIRST SESSION' : study ? esc(studyTrack.title.toUpperCase()) : basicsComplete ? 'REVIEW' : 'LESSON ' + (index + 1)} <b>·</b> ${tuning[mode()].label.toUpperCase()}</div>
      <h2>${showStarter ? 'Clean notes.<br>Steady time.' : lesson.title}</h2>
      <p>${showStarter ? 'Start with a pick on nylon. Build rhythm, a trained ear and confident hands before moving into blues and jazz in year two.' : studyTrack?.summary || lesson.summary}</p>
      <div class="row">${showStarter ? link(firstSessionLabel(), LEVEL_ZERO_PATH, 'primary', 'play') :
        study ? button('Start 15-min session', 'start-study', 'data-key="' + lesson.key + '"', 'primary', 'play') :
        button('Start 15-min session', 'start-session', 'data-id="' + lesson.id + '"', 'primary', 'play')}
      <a class="hero-link" href="#${showStarter ? 'guide' : lessonPath(lesson)}">${showStarter ? 'First eight weeks' : 'View lesson'} ${icon('arrow')}</a></div>
    </div>
  </section>
  <div class="dashboard">
    <section class="card session-card">
      <div class="section-title"><div><h2>Today’s session</h2><p>${showStarter ? 'Your first notes' : lesson.title}</p></div><span class="pill">${icon('time')}${showStarter ? '10–15 min' : '15 min'}</span></div>
      <ol class="session-list">${sessionRows}</ol>
      <div class="card-foot row spread">${showStarter ? link(firstSessionLabel(), LEVEL_ZERO_PATH) :
        study ? practiceButton(study.toolLabel, study.tool === 'tools/practice' ? 'practice-timer' : 'practice-tool') : link('Open full lesson', lessonPath(courseLesson))}
        ${showStarter ? '' : practiceButton('Repertoire for this level', 'practice-songs', 'secondary', 'songs')}</div>
    </section>
    <div class="stack">
      <section class="card transfer">
        <span class="step-icon">${icon('fretboard')}</span>
        <h2>Six-string standard tuning</h2>
        <div class="string-chips" aria-label="Strings from low to high">${['E', 'A', 'D', 'G', 'B', 'E'].map(name => `<span>${name}</span>`).join('')}</div>
        <p>Pick one string at a time. Silence the last note as you cross to the next string.</p>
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
    ${study ? studyToolPanel(lesson) : ''}
    ${study?.tool === 'tools/fretboard' ? '' : practicePanel('practice-fretboard', 'Fretboard explorer', renderFretboard())}
    ${showStarter ? '' : lessonSongPanel(songSetsByLevel.get(courseLesson.id))}
  </div>
  <a class="next-piece card section" href="#${songPath(nextSong.id)}">${coverImage(nextSong)}
    <div><p class="eyebrow">${showStarter ? 'After your first session' : preview ? 'Try a little now' : 'On your music stand'}</p><h2>${esc(nextSong.title)}</h2><p>${preview ? esc(preview[1]) : esc(nextSong.focus)+' · '+esc(nextSong.artist)}</p></div>${icon('arrow')}</a>
  <section class="card section"><div class="section-title"><h2>Daily practice · 45 minutes</h2><a href="#guide">Practice guide</a></div><div class="daily-plan"><a href="#tools/record"><strong>5 min</strong><span>Warm up & tune</span></a><a href="#${lessonPath(courseLesson)}"><strong>10 min</strong><span>Pick technique</span></a><a href="#${parallelStudy?.path || 'study'}"><strong>10 min</strong><span>${parallelStudy ? esc(parallelStudy.title) : 'Musicianship review'}</span></a><a href="#songs/${courseLesson.id}"><strong>15 min</strong><span>Repertoire</span></a><a href="#tools/record"><strong>5 min</strong><span>Record & review</span></a></div></section>
  <section class="section today-study">
    <div class="section-title"><div><h2>Build musicianship</h2><p>Follow the linked lessons for your current level, then revisit the skills in another piece.</p></div>
    ${link('View study plan', 'study', 'secondary', 'arrow')}</div>
    <div class="study-shortcuts">${studyTracks.map(track => `<a href="#study/${track.id}">${icon(track.icon)}<span>${track.title}</span></a>`).join('')}</div>
  </section>`;
}

const resources = {
 pick:{title:'Beginner courses',provider:'JustinGuitar',format:'Lessons',href:'https://www.justinguitar.com/'},
 jazz:{title:'Jazz chords and standards',provider:'Jazz Guitar Online',format:'Lessons',href:'https://www.jazzguitar.be/'},
 ear:{title:'Interval and fretboard exercises',provider:'musictheory.net',format:'Practice',href:'https://www.musictheory.net/exercises'}
};
const references=[['pick','Look for pick grip, open chords and strumming.'],['jazz','Study shell chords and ii–V–I movements.'],['ear','Sing each answer and play it on the guitar.']];
function learningLinks(entries) {
  return `<ul class="learning-links" aria-label="Learning resources">${entries.map(([id, tip]) => {
    const { title, provider, format, href } = resources[id];
    return `<li><span class="learning-source">${esc(format)} · ${esc(provider)}</span>
      <a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>
      <small>${esc(tip)}</small></li>`;
  }).join('')}</ul>`;
}

function renderFirstSession() {
  const title = roadmapLessonNav() + pageHead('Level 0 · Start here', 'Start with 10–15 minutes. Repeat until you pass the timing check.');
  if (firstSessionReady()) {
    return title + `<section class="card starter-ready">
      <span class="step-icon">${icon('check')}</span>
      <h2>First session complete</h2>
      <p>Next, fret your first notes, learn to read tab and play a whole melody in time.</p>
      <div class="row">${link('Continue to Level 1', 'roadmap/pulse', 'primary', 'arrow')}${link('Repeat the first session', LEVEL_ZERO_PATH + '/hold')}</div>
    </section>`;
  }

  const step = firstSessionStep();
  const index = firstSessionSteps.indexOf(step);
  const previous = firstSessionSteps[index - 1];
  const next = firstSessionSteps[index + 1];
  const tutorials = [references[0]];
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
  <p class="hint">Use a tuner to check your pitch. Select a reference below to hear each open string from lowest to highest.</p>
  <div class="row">${openReferenceStrings().map(({label,midi})=>button(label,'tone','data-midi="'+midi+'"')).join('')}</div>`;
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

// Abstract record sleeves, drawn locally so every assignment works offline once loaded.
function sleeve(n) {
  const tones=['#dc8046','#619dad','#daa647','#b3584e','#517d72','#8971a4'];
  const ink=tones[(n-1)%tones.length];
  const grooves=Array.from({length:18},(_,i)=>`<circle r="${42+i*4}" stroke="#eee5cd" stroke-opacity=".23" fill="none"/>`).join('');
  return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
    <rect width="240" height="240" fill="${ink}"/>
    <path d="M0 0H240L0 ${100+n*6}Z" fill="#f3ddb6"/>
    <g transform="translate(${n%2?175:70} ${100+(n*21)%70})"><circle r="116" fill="#10232a"/>${grooves}
    <circle r="37" fill="${ink}"/><circle r="5" fill="#f3ddb6"/></g>
    <g transform="rotate(${-18+n*4} 120 120)" stroke="#ffedc8" stroke-width="1.8">
    ${[0,1,2,3,4,5].map(i=>`<path d="M${96+i*7} -100v440"/>`).join('')}</g>
    <text x="12" y="30" fill="#10232a" font-family="monospace" font-size="18" font-weight="bold">SN ${String(n).padStart(2,'0')}</text></svg>`);
}

function roadmapImage(index, eager = false) {
  const src = sleeve(index*2+1);
  return `<img class="roadmap-art" src="${src}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
}

const courseLevels = [null,...exercises];
const levelTitle = i => courseLevels[i]?.title || 'Your first session';
const levelPath = i => 'roadmap/' + (courseLevels[i]?.id || 0);
const levelPassed = i => i ? done(courseLevels[i]) : firstSessionComplete();
const gradeFor = i => grades.findIndex(g=>g.levels.includes(i));
const moduleKey = m => 'foundation-module-' + m.id;
const moduleDone = m => value('checks', moduleKey(m), false) === true;
const nextModule = i => modules[i].find(m => !m.optional && !moduleDone(m));
const unitPath = (i,m) => levelPath(i) + '/module-' + m.id;
const unitNumber = (i,m) => i + '.' + (modules[i].indexOf(m)+1);
const levelCount = i => levelSkills[courseLevels[i]?.id || 0].length;
const moduleLink = (i,m) => `<a href="#${unitPath(i,m)}">
  <b>${unitNumber(i,m)}</b><span>${esc(m.title)}${m.optional?' · Optional':''}</span>
  <small>${moduleDone(m)?'Completed':m.skills.length+' tutorial'}</small>${icon('arrow')}</a>`;

function renderRoadmap() {
  if (guidedStart) return renderFirstSession();
  if (inLevelZero || selectedLesson) return renderLesson(selectedLesson);
  const passed = courseLevels.filter((_,i)=>levelPassed(i)).length;
  const active = courseLevels.findIndex((_,i)=>!levelPassed(i));
  const filter = grades.findIndex((_,i)=>location.hash==='#roadmap/grade-'+(i+1));
  const visible = filter < 0 ? courseLevels.map((_,i)=>i) : grades[filter].levels;
  return `<header class="page-head course-head"><div><h1>Guitar roadmap</h1>
    <p>${grades.length} grades · ${modules.flat().length} modules · ${songsById.size} songs</p>
    </div><span class="pill">${passed} of 9 passed</span></header>
    <nav class="grade-nav" aria-label="Course grades">
      <a href="#roadmap" ${filter<0?'aria-current="page"':''}>All levels</a>
      ${grades.map((g,n)=>`<a href="#roadmap/grade-${n+1}" ${filter===n?'aria-current="page"':''}>Grade ${n+1} · ${g.title}</a>`).join('')}
    </nav>
    ${filter>=0?`<p class="grade-goal">${grades[filter].goal}</p>`:''}
    <div class="course-outline">${visible.map(i=>{
      const level = courseLevels[i];
      const next = nextModule(i);
      const resume = modules[i].some(moduleDone);
      const status = levelPassed(i) ? 'Review level' : !next ? 'Check readiness' : resume ? 'Continue' : 'Start level';
      const target = levelPassed(i) ? levelPath(i) : next ? unitPath(i,next) : levelPath(i) + '/check';
      return `<article class="roadmap-level-card" data-grade="${gradeFor(i)+1}" ${i===active?'data-current':''}>
        <div class="outline-label"><span>Grade ${gradeFor(i)+1}</span><b>Level ${i}</b>${i===active?'<em>Up next</em>':levelPassed(i)?'<em>Passed</em>':''}</div>
        <div class="outline-box">
          <div class="outline-row">
            <a class="outline-art" href="#${levelPath(i)}" aria-label="Open Level ${i}">${roadmapImage(i,i<2)}</a>
            <div class="outline-copy"><h2><a href="#${levelPath(i)}">${esc(levelTitle(i))}</a></h2>
            <p>${esc(level?.summary || 'Weeks 1–2 · Grip a pick, tune the guitar and count through rests.')}</p>
            <div class="outline-meta">${icon('guide')} ${modules[i].length} modules <span>·</span> ${levelCount(i)} lessons</div></div>
            ${link(status,target,i===active?'primary':'secondary','arrow')}
          </div>
          <details class="course-preview" id="preview-${i}"><summary>Preview modules</summary>
            ${modules[i].map(m=>moduleLink(i,m)).join('')}
          </details>
        </div>
      </article>`;
    }).join('')}</div>`;
}

function roadmapLessonNav(lesson) {
  return `<div class="roadmap-lesson-nav">
    <a class="back-link" href="#roadmap">← Roadmap</a>
    <nav class="roadmap-level-tabs" aria-label="Roadmap levels">
      ${[null,...exercises].map((item,i)=>`<a href="#roadmap/${item?.id || 0}" aria-label="Level ${i} · ${esc(item?.title || 'Your first session')}" ${(i ? lesson===item : inLevelZero) ? 'aria-current="page"' : ''}>${i}</a>`).join('')}
    </nav>
  </div>`;
}

function renderSkill(skill, set) {
  const {lesson, start} = skill;
  const study = studiesByPath.get('study/' + lesson);
  const source = resources[lesson];
  const related = study
    ? `<a href="#${study.path}">${esc(study.title)} →</a>`
    : `<a href="${esc(source.href)}" target="_blank" rel="noopener noreferrer">${esc(source.title)} · ${esc(source.provider)} ↗</a>`;
  return `<li><details class="skill-tutorial" open>
    <summary><span>How to start</span><span class="tutorial-toggle">Tutorial</span></summary>
    <div class="skill-steps">
      <p>${esc(start)}</p>
      
      <div class="skill-links">${related}
      </div>
    </div>
  </details></li>`;
}

function renderUnit(index, m, skills, set, expanded) {
  const song = songsById.get(m.song);
  const position = modules[index].indexOf(m);
  const next = modules[index].slice(position+1).find(x=>!x.optional);
  const id = 'module-' + m.id;
  return `<details class="course-unit" id="${id}" ${expanded?'open':''}>
    <summary>
      <span class="unit-marker">${moduleDone(m)?icon('check'):unitNumber(index,m)}</span>
      <span><strong>${esc(m.title)}</strong><small>${m.optional?'Optional · ':''}${m.skills.length} tutorial${song?' · '+esc(song.title):''}</small></span>
    </summary>
    <div class="unit-body">
      <ul class="skill-list">${m.skills.map(n=>renderSkill(skills[n-1],set)).join('')}</ul>
      <section class="unit-task">
        <h4>Practice</h4><p>${esc(m.practice)}</p>
        ${song?`<a href="#songs/${set.level}/${song.id}">Practice · ${esc(song.title)} →</a>`:''}
        
        
        ${!index ? `<a href="#start/${position?'count':'hold'}">Guided practice →</a>` : ''}
        <h4>Ready to move on?</h4><p>${esc(m.pass)}</p>
      </section>
      <div class="unit-actions"><label><input id="pass-${id}" type="checkbox" data-module="${m.id}" ${moduleDone(m)?'checked':''}>Module complete</label>
        ${next?`<a href="#${unitPath(index,next)}">Next module →</a>`:''}</div>
    </div>
  </details>`;
}

function renderLesson(lesson) {
  const index = courseLevels.indexOf(lesson);
  const set = lesson ? songSetsByLevel.get(lesson.id) : songSets[0];
  const skills = levelSkills[lesson?.id ?? 0];
  const passed = levelPassed(index);
  const units = modules[index];
  const selected = units.find(m=>location.hash==='#'+unitPath(index,m)) || (location.hash.endsWith('/check') ? null : nextModule(index) || units[0]);
  const grade = gradeFor(index);
  return roadmapLessonNav(lesson) + `
    <header class="lesson-banner">
      ${roadmapImage(index,true)}
      <div><p class="eyebrow">Grade ${grade+1} · ${grades[grade].title} &nbsp; / &nbsp; Level ${index}</p>
      <h1>${esc(levelTitle(index))}</h1>
      <p class="level-count">${lesson?.period || "Weeks 1–2"} · ${units.length} modules</p></div>
    </header>
    <div class="roadmap-lesson-layout">
      <section class="lesson-topics">
        <div class="skill-heading"><h2>What to learn</h2>
          <a href="#chordbook/${index}">${icon('chordbook')} Chordbook</a></div>
        ${units.map(m=>renderUnit(index,m,skills,set,m===selected)).join('')}
        <div class="level-finish" id="level-check"><h3>Level ${index} check</h3>
          <p>${esc(lesson?.checkpoint || firstSessionSteps.at(-1).check)}</p>
          <div class="unit-actions"><label><input type="checkbox" data-lesson-check="${lesson?.id || '0'}" ${passed?'checked':''}>Level complete</label>
          ${index===4?link('Check readiness','guide/readiness'):index<exercises.length?`<a href="#${levelPath(index+1)}">Next level →</a>`:'<a href="#roadmap">Course overview →</a>'}</div>
        </div>
      </section>
      <aside class="card level-songs">
        <h2>${index===8 ? 'Your final performances' : index ? 'Songs for this level' : 'First songs to explore'}</h2>
        ${renderFirstPass(index)}
        ${set.songs.map(song=>{
          const m = units.find(item=>item.song===song.id);
          return `<a href="#songs/${set.level}/${song.id}">
            ${coverImage(song)}
            <span><strong>${esc(song.title)}</strong><small>${m?'Module '+unitNumber(index,m)+' · ':''}${esc(song.focus)}</small></span>
            ${icon(songSectionLearned(song)?'check':'arrow')}
          </a>`;
        }).join('')}
      </aside>
    </div>`;
}

const shapeKey = id => 'midnight-chord-' + id;
const shapeLearned = id => value('checks', shapeKey(id), false) === true;
function chordSection(title, ids, preview = false) {
  if (!ids.length) return '';
  const count = ids.filter(shapeLearned).length;
  return `<section class="section chord-section">
    <div class="section-title"><h2>${title}</h2>
      ${preview ? '' : `<span class="pill" aria-live="polite">${count} / ${ids.length} learned</span>`}
    </div>
    <div class="chord-grid">${ids.map(id => {
      const chord = shapes[id];
      const first = chordLevels.findIndex(level => level.learn.includes(id));
      return `<article class="card chord-card">
        <header><div><h3>${chord.name}</h3><p>${chord.label}</p></div>
          <a class="pill" href="#chordbook/${first}" aria-label="Introduced in Level ${first}">Level ${first}</a></header>
        ${diagram(chord)}
        <code>${chord.frets}</code>
        <p>${chord.tip}</p>
        ${preview ? '' : `<label class="level-done"><input type="checkbox" id="shape-${id}" data-shape="${id}" aria-label="Learned ${chord.label}" ${shapeLearned(id) ? 'checked' : ''}>Learned</label>`}
      </article>`;
    }).join('')}</div>
  </section>`;
}

function renderChordbook() {
  const level = chordLevels[chordLevel];
  const lesson = exercises[chordLevel-1];
  const song = songsById.get(level?.song);
  const study = studiesByPath.get('study/' + level?.study);
  const back = level ? link('Level ' + chordLevel + ' lesson', 'roadmap/' + (lesson?.id || 0), 'secondary', 'roadmap') : '';
  const tabs = [...chordLevels.keys(), 'all'].map(n =>
    `<a href="#chordbook/${n}" ${chordLevel===n?'aria-current="page"':''}>${n==='all'?'All shapes':'Level '+n}</a>`).join('');
  const guide = `<div class="chord-key">
    <span><b>E A D G B E</b> thick to thin</span><span><b>×</b> skip</span><span><b>○</b> open</span>
    <span><b>1–4</b> index to little finger</span><span><b>Bar</b> one finger across strings</span>
    <details id="chord-help"><summary>How to read a diagram</summary>
      <p>Hold the neck upright. String 6 is on the left. The heavy line is the nut. A label like 5fr puts the first row at fret 5. The numbers inside the dots tell you which fingers to use.</p>
      <p>The letters below the grid name the sounding notes. The six-character code gives one fret per string. For example, x02210 skips string 6, leaves 5 and 1 open, and frets strings 4, 3 and 2 at 2, 2 and 1.</p>
      <p>Use standard tuning without a capo. Pick one string at a time. Mark a shape learned when you can rebuild it from memory and hear each intended note clearly.</p>
    </details></div>`;
  return pageHead('Chordbook', 'Standard tuning · Nylon and electric', back) +
    `<nav class="tabs chord-tabs" aria-label="Chordbook levels">${tabs}</nav>` +
    (level ? `<section class="chord-intro">
      <h2>${level.title}</h2><p>${level.focus}</p>
      <div class="row"><a href="#${study.path}">${esc(study.title)} →</a>
        ${song ? `<a href="#songs/${lesson.id}/${song.id}">Apply the skill in ${esc(song.title)} →</a>` : ''}
      </div></section>` : '') + guide +
    (level ? chordSection('Preview · Level 1', level.preview || [], true) +
      chordSection('New shapes', level.learn) + chordSection('Review', level.review) :
      chordSection('All shapes', Object.keys(shapes).sort((a,b) => shapes[a].name.localeCompare(shapes[b].name))));
}

function renderStudy() {
  if (selectedStudy) return renderStudyLesson(selectedStudy);
  if (selectedTrack) return renderStudyTrack(selectedTrack);

  const passed = studyLessons.filter(done).length;
  const active = current();
  return pageHead('Study tracks', 'Follow the topics linked from your roadmap level. Revisit them in a different piece before moving on.') +
    `<section class="study-overview card">
      <div><h2>Practice across levels</h2><p>Use the level ranges as a pace guide. Revisit material in a different key, tempo or song before moving on.</p>
      <p><strong>Three days a week</strong> · Alternate theory and ear with fretboard and literacy each week. Practice rhythm every week.</p>
      <p><strong>Five days a week</strong> · Give each track one 15-minute session. Begin each session with something you learned last week.</p></div>
      <div class="study-total"><span class="step-icon">${icon('study')}</span><strong>${passed}/${studyLessons.length}</strong><span>checkpoints passed</span>${progressBar(passed, studyLessons.length)}</div>
    </section>
    <section class="card section"><h2>Topics for ${esc(active.title)}</h2>
      <div class="study-pairs">${linkedStudies(active).map(item=>`<a href="#${item.path}">${esc(item.title)}${icon(done(item)?'check':'arrow')}</a>`).join('')}</div>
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
      <h2>Study milestones</h2>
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
      <p>On day one, work the drill slowly. The next time, start from memory and apply it to a piece. In a later week, change one variable and test the checkpoint again. Use the exercise either on your nylon guitar or with the browser tools when indicated.</p>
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
          ${i === 0 ? learningLinks([references[track.id==='ear'||track.id==='theory'||track.id==='literacy'?2:0]]) : ''}</div><span class="duration">${block.minutes} min</span></li>`
      ).join('')}</ol><div class="card-foot">${practiceButton(lesson.toolLabel,
        lesson.tool === 'tools/practice' ? 'practice-timer' : 'practice-tool')}</div>`)}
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

function coverImage(song) {
  return `<img class="song-cover" src="${sleeve(song.number)}" width="246" height="246" alt="" loading="lazy">`;
}

const songPath = id => 'songs/' + songSets.find(set=>set.songs.some(song=>song.id===id)).level + '/' + id;

function renderFirstPass(index) {
  if(index===5) return bluesChart();
  if(index<=1) return link('Your first eight weeks','guide');
  if(index===4) return link('Foundation checklist','guide/readiness');
  if (!firstPass[index]) return '';
  const [id, task] = firstPass[index];
  const song = songsById.get(id);
  return `<div class="first-pass"><p class="eyebrow">Try a little now</p>
    <a href="#${songPath(id)}">${coverImage(song)}<span><strong>${esc(song.title)}</strong><small>${esc(task)}</small></span>${icon('arrow')}</a></div>`;
}

function renderGoals() {
  return card('Listen first, then play', '<p>Learn the first ten melodies in full before specializing. Choose a recording you can access and use the same version throughout the assignment. Save two takes a week apart.</p>');
}
const performanceChecks = Object.fromEntries([...songsById.values()].map(song=>[song.id,[song.check,'I kept the pulse through the rests.']]));

function renderTakeChecks(song) {
  const criteria = performanceChecks[song.id];
  if (!criteria) return '';
  const checks = [...criteria,'I recorded two full, unedited takes at least a week apart.'];
  return `<fieldset class="take-checks"><legend>Listen back to your performance</legend>
    ${checks.map((label,i)=>{
      const key='take-'+song.id+'-'+i;
      return `<label><input type="checkbox" data-take="${key}" ${value('checks',key,false)?'checked':''}>${esc(label)}</label>`;
    }).join('')}
  </fieldset>`;
}

function renderSongs() {
  if (selectedSongSet) return renderSongLevel(selectedSongSet);
  const completed = [...songsById.values()].filter(songSectionLearned).length;
  return pageHead('Repertoire', 'Choose a song to see how to play it and what to listen for.',
    `<span class="pill">${completed} / ${songsById.size} sections learned</span>`) +
    renderGoals() +
    `    <nav class="tabs library-tabs" aria-label="Jump to a level">${songSets.map((set,i)=>`<a href="#songs/${set.level}">Level ${i+1}</a>`).join('')}</nav>
    ${songSets.map((set,i)=>`<section class="shelf">
      <div class="section-title"><div><p class="eyebrow">Level ${i+1}</p><h2>${esc(exercises[i].title)}</h2></div>
        <a href="#songs/${set.level}">Study guide ${icon('arrow')}</a></div>
      <div class="albums">${set.songs.map(song=>`<a class="album" href="#songs/${set.level}/${song.id}">
        <div class="jacket">${coverImage(song)}${songStatus(song)==='not-started'?'':`<span>${esc(songStates[songStatus(song)])}</span>`}</div>
        <div><h3>${esc(song.title)}</h3><p>${esc(song.artist)}</p><small>${esc(song.focus)}</small></div>
      </a>`).join('')}</div></section>`).join('')}`;
}

function renderPlayerStudy(set) {
  return card('Listening study', '<p>Compare the first phrase of '+esc(set.songs[0].title)+' with '+esc(set.songs.at(-1).title)+'. Sing each rhythm. Where does the musician leave room for an answer?</p>');
}

function renderSongLevel(set) {
  const index = songSets.indexOf(set);
  const lesson = exercises.find(item => item.id === set.level);
  const learned = set.songs.filter(songSectionLearned).length;
  const requested = location.hash.split('/')[2];
  const focus = set.songs.find(song=>song.id===requested) || recommendedSong(set);
  return `<a class="back-link" href="#songs">← Repertoire</a>` +
    pageHead('Level ' + (index + 1) + ' · ' + lesson.title,
      lesson.entry,
      link('Open roadmap lesson', 'roadmap/' + lesson.id)) +
    `<nav class="tabs song-tabs" aria-label="Song levels">${songSets.map((item, i) =>
      `<a href="#songs/${item.level}" ${item === set ? 'aria-current="page"' : ''}>Level ${i + 1}</a>`
    ).join('')}</nav>
    <div class="collection-level">
      <section class="stack collection-tracks" aria-labelledby="songAssignments">
        <div class="section-title song-section-head"><h2 id="songAssignments">Songs to learn</h2><span id="songLevelProgress" class="pill">${learned}/${set.songs.length} sections learned</span></div>
        ${[focus, ...set.songs.filter(song=>song!==focus)].map(song => renderSongAssignment(song, song===focus)).join('')}
      </section>
      <aside class="stack collection-sidebar">
        ${card('Listen back', `<p>Record the same phrase twice. Change only one thing, such as the melody volume, the attack or the space before the last note. Play both takes without looking at your hands. Which one conveys the feeling you wanted?</p>
          ${button('Log a comparison','log-song','data-id="'+focus.id+'"','secondary','journal')}`)}
        ${renderPlayerStudy(set)}
        ${card('Ready to move on?', `<p>${esc(lesson.checkpoint)}</p><p>${esc(lesson.nylon)}</p>`)}
        ${card('From the lesson', `<p>${esc(lesson.expression)}</p><h3>Listen for this</h3><p>${esc(lesson.arrange)}</p>`)}
        
        ${link('Record a take','tools/record','secondary','play')}
        ${songSets[index + 1] ? link('Level ' + (index + 2) + ' songs', 'songs/' + songSets[index + 1].level, 'secondary', 'arrow') : ''}
      </aside>
    </div>`;
}

function renderSongAssignment(song, expanded) {
  const status = songStatus(song);
  return `<article class="card song-assignment">
    <header class="track-header">
      ${coverImage(song)}
      <div class="track-header-copy"><p class="eyebrow">${esc(song.focus)}</p><h3>${esc(song.title)}</h3><p>${esc(song.artist)}</p>
      <a class="btn secondary" href="${esc(song.recording)}" target="_blank" rel="noopener noreferrer">${esc(song.label)} ↗</a>
      ${alternateScores[song.id]?`<a class="other-score" href="${alternateScores[song.id]}" target="_blank" rel="noopener noreferrer">Alternative paid solo score ↗</a>`:''}</div>
    </header>
    <details id="song-assignment-${song.id}" class="track-practice" ${expanded ? 'open' : ''}>
      <summary>Practice assignment</summary>
      <dl class="song-practice">
        ${firstPass.map((step,n)=>step?.[0]===song.id ? `<div><dt><a href="#roadmap/${exercises[n-1].id}">Level ${n}</a></dt><dd>${esc(step[1])}</dd></div>` : '').join('')}
        <div><dt>Section</dt><dd>${esc(song.section)}</dd></div>
        <div><dt>Technique</dt><dd>${esc(song.play)}</dd></div>
        <div class="interpret"><dt>Expression</dt><dd>${esc(song.listen)}</dd></div>
        <div><dt>Checkpoint</dt><dd>${esc(song.check)}</dd></div>
      </dl>
      ${renderTakeChecks(song)}
      <div class="field song-status">
        <label for="song-status-${song.id}">Progress for ${esc(song.title)}</label>
        <select id="song-status-${song.id}" data-song-status="${song.id}">${Object.entries(songStates).map(([id, label]) =>
          `<option value="${id}" ${id === status ? 'selected' : ''}>${label}</option>`
        ).join('')}</select>
      </div>
    </details>
  </article>`;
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
    <div class="section-title"><div><h2>Fretboard explorer</h2><p>${tuning[mode()].label} · E–A–D–G–B–E, shown low to high</p></div></div>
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
  const attempts = Object.entries(state.ear).filter(([id, record]) => id.startsWith('midnight-' + earMode + '-') && record.value);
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
      <div class="section-title"><div><h2>Read treble clef</h2><p>Name a written note or count an example in 4/4.</p></div><span class="step-icon">${icon('literacy')}</span></div>
      <div class="row">${[['pitch', 'Name the note'], ['bar', 'Read a bar']].map(([id, label]) =>
        button(label, 'reading-mode', 'data-mode="' + id + '" aria-pressed="' + (readingMode === id) + '"')
      ).join('')}</div>
      ${quiz ? `<figure class="score-frame">${staff([{ note: readingPitch.note, length: 1 }], { quiz: true, reveal: Boolean(readingPitch.answer) })}</figure>
        <div class="row">${['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(name =>
          button(name, 'reading-answer', 'data-note="' + name + '"' + (readingPitch.answer ? ' disabled' : ''))
        ).join('')}</div>
        <p class="feedback" aria-live="polite">${readingPitch.answer || 'Say the note name before you choose.'}</p>
        <div class="row">${button('Next note', 'reading-next', '', 'primary')}${readingPitch.answer
          ? button('Hear the note', 'tone', 'data-midi="' + (readingPitch.midi) + '"', 'secondary', 'play') : ''}</div>` :
        `<label class="field">Example<select id="readingBar">${readingBars.map((item, i) => `<option value="${i}" ${i === readingBar ? 'selected' : ''}>${item.title}</option>`).join('')}</select></label>
        <figure class="score-frame">${staff(bar.events, { counts: readingCounts })}</figure>
        <div class="row">${button('Hear the bar at 60 BPM', 'reading-play', '', 'primary', 'play')}${button(readingCounts ? 'Hide counts' : 'Show counts', 'reading-counts', 'aria-pressed="' + readingCounts + '"')}</div>
        <p class="hint">Count a full bar out loud before playing. The demo plays a click on each beat and holds tied notes across the count.</p>`}
    </section>
    <div class="stack">
      ${card('Treble clef landmarks', `<p>The treble clef curls around the G line.</p>
        <dl class="reading-landmarks"><div><dt>Lines, bottom to top</dt><dd>E · G · B · D · F</dd></div><div><dt>Spaces, bottom to top</dt><dd>F · A · C · E</dd></div></dl>
        <p>Guitar sounds an octave below written pitch. Written E4 is sounding E3; written E5 is open string 1 (E4).</p>
        <a href="#study/literacy/clef">Open the treble clef lesson ${icon('arrow')}</a>`)}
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
      <p>Play the reference, then adjust the open string until it matches. For automatic pitch detection, use a clip-on tuner or a tuner app. ${nylon ? 'Use standard six-string tuning.' : 'If the lowest pitch is hard to hear, use headphones or match the octave above.'}</p>
      ${nylon ? '' : button('Hear octave above low E', 'tone', 'data-midi="40"')}`)}
    ${card('Record a practice take', `<p>Play four bars, then listen for one fix. Start with timing, even volume or clean silence.</p>
      ${button(recording ? 'Stop recording' : recordingPending ? 'Waiting for microphone…' : 'Record practice', 'record',
        'id="recordControl"' + (recordingPending ? ' disabled' : ''), 'primary', recording ? 'stop' : 'play')}
      ${recording ? '<p class="feedback" role="status">Recording in progress</p>' : ''}
      ${recordUrl ? `<audio controls src="${recordUrl}"></audio>${button('Download recording', 'record-save', '', 'secondary')}` : ''}
      <p class="hint">Recordings stay in this tab. Download the take before closing the page.</p>`)}
  </div>`;
}

function bluesChart() {
  return card('12-bar blues in E', `<p>Four clicks per cell. Pick one root or brush a chord on beat one. Read left to right. End on E7 instead of the final B7 when you finish.</p>
    <ol class="blues-bars">${'E7 E7 E7 E7 A7 A7 E7 E7 B7 A7 E7 B7'.split(' ').map((c,i)=>`<li><small>${i+1}</small><strong>${c}</strong></li>`).join('')}</ol>
    <div class="row">${link('Chord shapes','chordbook/5')}${link('Metronome','tools/practice')}</div>`);
}
const benchmarks = [
 'Play evenly with a pick and mute unused strings.',
 'Locate notes on every string through fret 12 and find their octaves.',
 'Build major and natural minor scales and spell triads.',
 'Play major, minor and seventh chords with clean changes.',
 'Find a familiar melody by ear and write down a short phrase.',
 'Explain the key, sections and chord functions of one tune.',
 'Improvise a simple response over recorded chords.',
 'Count through rests and rejoin the click.',
 'Transpose one song into a second key.',
 'Finish a take without restarting after an error.',
 'Read a short unfamiliar passage in tab and standard notation.'
];
function readinessCard() {
 const tunes=songSets.slice(0,4).flatMap(set=>set.songs);
 const complete=tunes.filter(t=>songStatus(t)==='full-song').length;
 const passed=benchmarks.filter((_,i)=>value('checks','foundation-ready-'+i,false)).length;
 return `<section class="card" id="readiness"><h2>Before Level 5</h2>
   <p>Check each skill after two good takes a week apart. Mark each tune “Full song learned” in Repertoire.</p>
   <h3>${passed}/${benchmarks.length} skills · ${complete}/10 complete tunes</h3>
   ${progressBar(passed+complete,benchmarks.length+10)}
   ${benchmarks.map((line,i)=>`<label class="checkpoint"><input type="checkbox" data-ready="${i}" ${value('checks','foundation-ready-'+i,false)?'checked':''}> ${line}</label>`).join('')}
   <details><summary>Review the ten tunes</summary><ol>${tunes.map(t=>`<li><a href="#${songPath(t.id)}">${esc(t.title)} · ${songStates[songStatus(t)]}</a></li>`).join('')}</ol></details>
   <p>${passed===benchmarks.length && complete===10 ? 'Ready for blues rhythm and lead.' : 'Use the gaps to choose your next practice task.'}</p>
   ${link('Return to Level 4','roadmap/integration')} ${link('Preview Level 5','roadmap/blues')}
 </section>`;
}
function renderGuide() {
 if(location.hash==='#guide/readiness') return link('Practice guide','guide')+readinessCard();

 return pageHead('Practice guide','Year 1 · Foundations on nylon. Year 2 · Blues then jazz. Year 3 · Electric guitar.')+
 `<div class="stack">
 ${card('Your first eight weeks',`<ol class="starter-instructions">${[
 'Tune all six strings and play open A. Count through short rests.',
 'Fret one note with each finger. Listen for buzz and use less pressure.',
 'Move between strings 2 and 3. Mute the string you just left.',
 'Read a short tab. Clap quarter notes, half notes and rests before picking.',
 'Play Em and Am one string at a time. Change once every four beats.',
 'Strum four light downstrokes per bar and add C when ready.',
 'Hum one phrase of a familiar melody, then find it on the guitar.',
 'Record a full tune with a count-in. Repeat a week later and compare.'
 ].map((text,i)=>`<li><strong>Week ${i+1}</strong> · ${text}</li>`).join('')}</ol>`)}
 ${readinessCard()}
 ${card('45 minutes a day','<p>5 min tuning and tone · 10 min pick technique · 10 min ear and rhythm · 15 min repertoire · 5 min playback. On longer days add a ten-minute break, 25 minutes of accompaniment, another ten off, 20 minutes on a melody and 10 reviewing.</p>')}
 ${card('Your week','<p>Saturday · Pick control<br>Sunday · Rhythm guitar<br>Monday · Technique and ear, 2 h<br>Tuesday · Melody and reading<br>Wednesday · Chord changes or rest<br>Thursday · Repertoire and harmony, 2 h<br>Friday · Record a set and listen back, 2 h</p>')}
 ${card('When to advance','<p>Use the dates as a guide. Pass each test twice at least a week apart without stopping after a mistake. Keep difficult bends for electric. If you feel pain, stop.</p>')}
 ${card('Learning sources',learningLinks(references))}</div>`;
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
      <label class="field">Focus<select name="style">${[...new Set(['Guitar foundations','Blues & Jazz', ...(entry.style ? [entry.style] : [])])].map(style =>
        `<option value="${esc(style)}" ${entry.style === style ? 'selected' : ''}>${esc(style)}</option>`
      ).join('')}</select></label>
      <label class="field">Lesson<select name="level">${oldLevel ? `<option value="${esc(selection)}" selected>Earlier course · ${esc(selection)}</option>` : ''}
        <optgroup label="Roadmap">${exercises.map(lesson => `<option value="${recordKey(lesson)}" ${selection === recordKey(lesson) ? 'selected' : ''}>${lesson.title}</option>`).join('')}</optgroup>
        ${studyTracks.map(track => `<optgroup label="${track.title}">${track.lessons.map(lesson => `<option value="${recordKey(lesson)}" ${selection === recordKey(lesson) ? 'selected' : ''}>${lesson.title}</option>`).join('')}</optgroup>`).join('')}</select></label>
    </div>
    <label class="field">Practice objective<input name="objective" value="${esc(entry.objective || '')}" placeholder="Land the first beat of each bar"></label>
    ${field('What did you practice?', 'activities')}
    ${field('What improved?', 'improved', 'Which take conveyed the feeling you wanted, and why?')}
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
  chordbook: renderChordbook,
  study: renderStudy,
  songs: renderSongs,
  tools: renderTools,
  guide: renderGuide,
  reviews: renderReviews,
  journal: renderJournal,
  settings: renderSettings
};

function practiceButton(label, panel, kind = 'secondary', symbol = '') {
  return button(label, 'open-practice-panel', 'data-panel="' + panel + '" aria-controls="' + panel + '"', kind, symbol);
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

function lessonSongPanel(set) {
  return practicePanel('practice-songs', 'Repertoire', `<div class="collection-level">
    <section class="stack" aria-label="Songs to learn">
      ${set.songs.map(song => renderSongAssignment(song, song === recommendedSong(set))).join('')}
    </section>
    ${renderPlayerStudy(set)}
  </div>`);
}

function studyToolPanel(lesson) {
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
  if (destination === 'repertoire') destination = 'songs';
  guidedStart = destination === 'start' || (destination === 'roadmap' && sub === '0' && (unit === 'ready' || firstSessionSteps.some(s=>s.id===unit)));
  if (destination === 'start') {
    unit = sub;
    destination = 'roadmap';
    sub = '0';
  }
  if (destination === 'main') {
    $('#main').focus();
    return;
  }
  page = Object.hasOwn(routes, destination) ? destination : 'today';
  const lesson = exercises.find(item => item.id === sub) || exercises[Number(sub) - 1];
  if (page === 'chordbook') {
    const active = needsFirstSession() ? 0 : exercises.indexOf(current()) + 1;
    chordLevel = sub === 'all' ? 'all' : sub === '0' ? 0 : lesson ? exercises.indexOf(lesson) + 1 : active;
  }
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
  if (!guidedStart || firstSessionReady() || !['count', 'play'].includes(firstSessionStep().id)) firstSessionMetro.stop();
  toolTab = Object.hasOwn(toolTabs, sub) ? sub : 'practice';
  metro.stop();
  stopReading();
  closeMenu();
  render(false);
  window.scrollTo(0, 0);
  if (page === 'roadmap' && unit === 'check') document.getElementById?.('level-check')?.scrollIntoView({block:'nearest'});
  if (page === 'roadmap' && unit?.startsWith('module-') && modules.flat().some(m=>'module-'+m.id===unit)) {
    document.getElementById?.(unit)?.scrollIntoView({block:'nearest'});
  }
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
  const octave = 0;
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
  'log-song': ({id}) => {
    const song = songsById.get(id);
    const lesson = exercises.find(item => item.id === selectedSongSet.level);
    logDialog({level:recordKey(lesson),objective:song.title+' · '+song.focus});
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
      await metro.start();
    }
    render();
  },
  'metro-preset': ({ bpm }) => {
    metro.bpm = Number(bpm);
    render();
  },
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
    save('ear', 'midnight-' + earMode + '-' + crypto.randomUUID(), { mode: earMode, correct, date: today() });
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
    download(recordBlob, 'stillnote-midnight-' + today() + '.' + ext);
  },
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

document.addEventListener('input', ({ target }) => {
  if (target.id === 'metroBpm') {
    metro.bpm = Number(target.value);
    $('#metroBpmValue').textContent = metro.bpm;
  }

});

document.addEventListener('change', async ({ target }) => {
  if (target.dataset.ready !== undefined) {
    save('checks','foundation-ready-'+target.dataset.ready,target.checked);
    render();
    return;
  }
  if (target.dataset.take) {
    save('checks',target.dataset.take,target.checked);
    return;
  }
  if (target.dataset.module) {
    const item = modules.flat().find(m=>m.id===target.dataset.module);
    if (!item) return;
    save('checks', moduleKey(item), target.checked);
    render();
    return;
  }
  if (Object.hasOwn(shapes, target.dataset.shape)) {
    save('checks', shapeKey(target.dataset.shape), target.checked);
    render();
    return;
  }
  const id = target.dataset.lessonCheck;
  const studyKey = target.dataset.studyCheck;
  const songId = target.dataset.songStatus;
  if (songsById.has(songId) && Object.hasOwn(songStates, target.value)) {
    save('songs', songKey(songId), target.value);
    if (page === 'today') {
      render();
      $('#song-status-'+songId)?.focus({preventScroll:true});
    }
    const count = $('#songLevelProgress');
    if (count && selectedSongSet) {
      count.textContent = selectedSongSet.songs.filter(songSectionLearned).length + '/' + selectedSongSet.songs.length + ' sections learned';
    }
  }
  if (id === '0') {
    save('checks', FIRST_SESSION_KEY, target.checked);
    return;
  }
  if (id || studyKey) {
    const lesson = studyKey ? lessonByKey.get(studyKey) : exercises.find(item => item.id === id);
    if (!lesson) return;
    const key = recordKey(lesson);
    save('checks', key, target.checked);
    if (target.checked && !value('reviews', key, null)) save('reviews', key, scheduleReview(null, true));
    render();
    $(studyKey ? `[data-study-check="${studyKey}"]` : `[data-lesson-check="${id}"]`)?.focus({ preventScroll: true });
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
  }
});
window.addEventListener('hashchange', route);
window.addEventListener('online', () => { if (creds) runSync(); });
window.addEventListener('storage', event => {
  if (event.key !== STORAGE_KEY || !event.newValue) return;
  try {
    state = mergeStates(state, validateState(JSON.parse(event.newValue)));
    if (!$('#dialog').open && !['tools'].includes(page)) render();
  } catch {}
});
window.addEventListener('pagehide', () => {
  metro.stop();
  firstSessionMetro.stop();
  stopReading();
  if (recording) recording.stop().catch(() => {});
});
let theme = 'light';
try { if (localStorage.getItem('stillnote-bass-theme') === 'dark') theme = 'dark'; } catch {}
applyTheme(theme);
setInterval(updateTimer, 200);
route();
