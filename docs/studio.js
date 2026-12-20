import {newExample,notation,answerKey} from './reading.js';
import {teachingSources,pieceNotes,readingLesson,studyLinks} from './teaching.js';
import {audioContext,toneAt,midiFreq} from './audio.js';

// Only trusted, static lesson text goes through these templates.
const link=(text,url)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
const practiceLinks=id=>`<div class="row"><a class="btn small secondary" href="#tools/reading/${id}">Sight-read</a><a class="btn small secondary" href="#tools/reading/${id}/echo">Play by ear</a><a class="btn small secondary" href="#tools/record">Record a take</a></div>`;
export function learningPlan({id,study:s}){
 return `<section class="card study-plan stack">
 <div class="card-head"><h3>Where to start</h3><a href="#roadmap/${id}/chords">Level ${id} chords →</a></div>
 <p>${s.focus}</p>
 <div class="grid two"><div><strong>From scale to music</strong><p>${s.scale} ${s.apply}</p></div>
 <div><strong>Read, listen and play together</strong><p>${s.read} ${s.echo} ${s.together}</p>${link(studyLinks(id).together[0].title,studyLinks(id).together[0].url)}</div></div>
 ${practiceLinks(id)}</section>`;
}
export function reviewPrompt({id,study:s}){
 return `<section class="card stack study-plan"><h3>Check your playing</h3>
 <p>Choose an unfamiliar example and try it once. Record a piece, then listen back before marking the tests. Repeat the difficult parts on another day.</p>
 ${practiceLinks(id)}
 <div class="info-box"><strong>Ask a teacher or listen for this</strong><p>${s.ask}</p></div></section>`;
}
export function teachingGuide(){
 return `<section class="card stack guide-sources">
 <div><h2>Teaching sources</h2><p>Stillnote is an independent self-study plan. The six levels, time budgets and 40/50 target are practice choices. They carry no exam credit or formal endorsement.</p></div>
 <div class="grid two">${teachingSources.map(([who,title,url,why])=>`<article class="source"><h3>${who}</h3>${link(title,url)}<p>${why}</p></article>`).join('')}</div>
 <details><summary>Why these pieces come in this order</summary>${pieceNotes.map(([name,url,why])=>`<p>${link(name,url)} · ${why}</p>`).join('')}</details>
 <div class="info-box"><strong>Get an outside ear</strong><p>At each level, bring a short recording and a question from Assessment to a guitar teacher. Ask them to watch both hands and name the first change to make. Save their advice and compare a second recording a few days later.</p></div>
 <div class="row"><a href="#roadmap">See the levels →</a><a href="#tools/reading">Try reading and playback →</a></div>
 </section>`;
}
const tempos=[60,60,66,72,76,80];
let drill,playing=[],generation=0;
export function stopExample(){
 generation++;
 for(const node of playing)node.stop();
 playing=[];
}
export function resetExample(level,mode){
 stopExample();
 drill={level,mode,bars:newExample(level,mode),heard:false,revealed:false};
}
export function enterReader(level,mode){
 stopExample();
 if(!drill||drill.level!==level||drill.mode!==mode)resetExample(level,mode);
}
async function playExample(){
 stopExample();
 const token=generation,c=await audioContext();
 if(token!==generation)return;
 const step=60/tempos[drill.level-1],start=c.currentTime+.09;
 for(let i=0;i<4;i++)playing.push(toneAt(c,i?760:1120,start+i*step,.065,.09));
 drill.bars.forEach((bar,i)=>bar.forEach(n=>{
  const time=start+(4+4*i+n.beat)*step;
  playing.push(toneAt(c,midiFreq(n.midi),time,n.duration*step*.92,.11,'triangle'));
 }));
 drill.heard=true;
}
export async function readerAction(action,good,save){
 const {level,mode}=drill;
 if(action==='read-play')await playExample();
 if(action==='read-stop')stopExample();
 if(action==='read-next')resetExample(level,mode);
 if(action==='read-show'&&(mode==='read'||drill.heard))drill.revealed=true;
 if(action==='read-rate'&&drill.revealed){
  save({mode,level,correct:good});
  resetExample(level,mode);
 }
}
export function renderReading(levels,attempts){
 const {bars,mode,level,heard,revealed}=drill;
 const echo=mode==='echo',s=levels[level-1].study;
 const tries=attempts.filter(t=>t.mode===mode&&t.level===level);
 const tempo=tempos[level-1];
 const lesson=echo&&!revealed?'Check the starting pitch, direction of each step and length of the last note. Try again if you lose the pulse.':level===1?'Start with the three open strings. G is on line 2 from the bottom, B is on the middle line and high E is in the top space.':'Use first position and natural notes for this exercise. On a second pass, listen for a smooth connection between notes.';
 return `<div class="grid wide">
 <section class="card stack reader">
 <div class="row spread"><h2>${echo?'Play by ear':'Sight-reading'}</h2><select aria-label="Exercise level" id="readLevel">${levels.map(l=>`<option value="${l.id}" ${level===l.id?'selected':''}>Level ${l.id}</option>`).join('')}</select></div>
 <div class="row"><a class="btn small ${echo?'secondary':''}" href="#tools/reading/${level}">Read a melody</a><a class="btn small ${echo?'':'secondary'}" href="#tools/reading/${level}/echo">Play by ear</a></div>
 <p>${echo?s.echo:s.read}</p>
 <div class="read-staff">${!echo||revealed?notation(bars):'<div class="listen">Listen after four clicks. Clap the rhythm, sing it back and find the notes on your guitar before you reveal the music.</div>'}</div>
 <div class="muted">${bars.length} ${bars.length===1?'bar':'bars'} · 4/4 · ${tempo} BPM · Four clicks before playback</div>
 <div class="row">
 ${echo||revealed?`<button class="btn" data-action="read-play">▶ ${heard?'Listen again':'Hear melody'}</button>`:''}
 ${heard?'<button class="btn secondary" data-action="read-stop">Stop</button>':''}
 ${!revealed?`<button class="btn ${echo?'secondary':''}" data-action="read-show" ${echo&&!heard?'disabled':''}>Show answer</button>`:''}
 <button class="btn subtle" data-action="read-next">New melody</button></div>
 ${revealed?`<div class="stack read-key"><strong>Compare your playing</strong><p class="muted">Note · string / fret. String 1 is the thinnest. Fret 0 means open.</p>${answerKey(bars)}
 <p>Did you match both pitch and rhythm on your first attempt? Choose a result to save it and get a new example.</p>
 <div class="row"><button class="btn" data-action="read-rate" data-good="1">Matched</button><button class="btn secondary" data-action="read-rate" data-good="0">Needs work</button></div></div>`:''}
 <div class="muted" role="status">Level ${level} · ${tries.filter(t=>t.correct).length} of ${tries.length} matched · Self-rated</div></section>
 <div class="stack"><section class="card stack"><h3>${echo?'Use your ear':'Keep a steady beat'}</h3>
 <p>${echo?'Try the first note on its own if the whole phrase feels too long. Listen again, then add one note at a time.':'Scan the line once. Count four beats, tap the rhythm, then play without stopping. Try a slower pulse if needed.'}</p>
 <p>${lesson}</p><p>Count one beat for a filled note, two for a hollow note and one for a pair joined by a beam.</p>
 ${link('Bradford Werner’s reading lesson',readingLesson)}
 ${link('Melodic dictation exercises',studyLinks(level).echo[0].url)}
 <a href="#roadmap/${level}/assessment">Level ${level} assessment →</a><a href="#tools/practice">Back to the practice timer →</a>
 </section></div></div>`;
}
