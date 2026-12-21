import {lessons,later,outline,sourcesByCoach} from './workshop.js';
import {icon} from './icons.js';
import {chords,plans,diagram} from './chords.js';
import {chordLesson} from './skill-resources.js';
import {mediaForSong,songMedia} from './song-media.js';
import {resourcesForSkill} from './skill-resources.js';
import {levels,genres,phaseWeek,phaseWeeks,allocation,routines,methods,scoreNames,songCriteria,emotionPrompts,skillTree,allSongs,allSkills,allTasks,sources,levelLabel,getCurrentLevel,isPhaseUnlocked,isLevelReady,taskLookup,songLookup} from './paths.js';
import {STORAGE_KEY,emptyState,validateState,mergeStates,writeRecord,getRecord,localDate,dayOffset,weekDates,scheduleReview,encryptState,decryptState,syncWithGitHub} from './state.js';
import {note,Metronome,BluesTrack,micRecorder} from './audio.js';

const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const pct=(n,d)=>d?Math.round(n/d*100):0;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const today=()=>localDate();
const formatDate=d=>new Date(d+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric'});
const noteNames=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
let state=emptyState(),loadError='';
try{const saved=localStorage.getItem(STORAGE_KEY);if(saved)state=validateState(JSON.parse(saved))}catch(e){loadError='Local progress could not be read. Import a backup in Settings.'}
let creds=null,syncTimeout=null,syncing=false,syncLabel='Saved on device',syncClass='',lastSync='',toastTimer;
let page='today',levelId=1,levelTab='skills',skillFilter='',roadSearch='',songFilter='all',songSearch='',toolTab='practice',reviewFilter='due',journalEdit=null;
const check=id=>getRecord(state,'checks',id,false)===true;
const songState=id=>getRecord(state,'songs',id,{stage:'not started',criteria:[],notes:''});
const completedSongs=()=>allSongs.filter(s=>songState(s.id).stage==='mastered').length;
const records=k=>Object.entries(state[k]).filter(([,r])=>r.value!==null).map(([id,r])=>({id,...r.value}));
const sessions=()=>records('sessions').filter(x=>typeof x.date==='string'&&Number.isFinite(x.minutes)).sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
const minutesOn=d=>sessions().filter(x=>x.style==='Singer-songwriter'&&x.date===d).reduce((a,b)=>a+b.minutes,0);
const formatMin=m=>m>=60?`${Math.floor(m/60)}h ${m%60?m%60+'m':''}`.trim():m+'m';
const activeReviews=()=>records('reviews').filter(r=>taskLookup.get(r.id)?.genre===currentLevel().genre);
const dueReviews=()=>activeReviews().filter(r=>r.due<=today()).sort((a,b)=>a.due.localeCompare(b.due));
function write(k,id,v){writeRecord(state,k,id,v);persist();scheduleSync()}
function persist(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));loadError=''}catch{loadError='Could not save on this device. Export a backup immediately.';toast(loadError)}}
function scheduleSync(){if(creds){clearTimeout(syncTimeout);syncTimeout=setTimeout(()=>runSync(),3500);syncLabel='Changes waiting to sync';syncClass='';updateSync()}}
function updateSync(){const el=$('#syncStatus');el.className='sync-status '+syncClass;el.innerHTML='<i></i>'+esc(loadError||syncLabel);if($('#syncFeedback'))$('#syncFeedback').textContent=syncLabel+(lastSync?' · '+lastSync:'')}
async function runSync(){
 if(!creds||syncing)return;syncing=true;clearTimeout(syncTimeout);syncLabel='Syncing encrypted data…';updateSync();
 // A local edit during encryption is merged in and scheduled again.
 const start=JSON.stringify(state);const active=creds;
 try{
  const result=await syncWithGitHub({...active,getLocal:()=>state});
  if(creds!==active)return;
  const changed=JSON.stringify(state)!==start;
  state=mergeStates(state,result.state);persist();lastSync=new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});syncClass='online';syncLabel='GitHub synced';
  if(changed)scheduleSync();
  if(!['tools','settings','journal'].includes(page)&&!$('#dialog').open&&!document.activeElement?.matches('input,textarea,select'))render();
 }catch(e){syncLabel=e.message;syncClass='error';toast('Sync failed — local progress is safe.')}
 finally{syncing=false;updateSync()}
}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('toast-show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('toast-show'),3800)}
const progress=l=>{const tasks=l.groups.flatMap(g=>g.tasks);return pct(tasks.filter(t=>check(t.id)).length,tasks.length)};
const stageNames=['not started','learning','playable','expressive','mastered'];
const levelReady=l=>isLevelReady(l,state);
const currentLevel=()=>getCurrentLevel(levelReady);
const phaseUnlocked=genre=>isPhaseUnlocked(genre,levelReady);
const lockedLevel=l=>!phaseUnlocked(l.genre);
const activeGenre=()=>currentLevel().genre;
const todayWeek=()=>phaseWeek(activeGenre());
const todayRoutine=()=>todayWeek()[(new Date().getDay()+1)%7];
const taskLocked=id=>taskLookup.has(id)&&!phaseUnlocked(taskLookup.get(id).genre);
const songLocked=s=>!phaseUnlocked(s.genre);
const denyLocked=()=>toast('Complete the preceding genre before starting this path.');
const activeSongs=()=>allSongs.filter(s=>s.genre===activeGenre());
function pathOverview(){return ['Nylon','Electric'].map((name,i)=>{
 const items=levels.filter(l=>l.hours===name);
 return `<section class="section"><div class="section-title"><div><div class="eyebrow">${i?'Year 3 onward':'First two years'}</div><h2>${i?'Electric guitar & performance':'Nylon guitar & clean vocals'}</h2></div><span class="tag">${items.filter(levelReady).length}/${items.length} passed</span></div><div class="level-grid">${levelCards(items)}</div></section>`
}).join('')}
function artistStudy(l){return `<div class="card section"><div class="card-head"><h3>Study the players</h3><a href="#roadmap/${l.id}/songs">Songs →</a></div>${l.mentors.map(m=>`<div class="exercise"><strong>${esc(m.split(' — ')[0])}</strong><p>${esc(m.split(' — ')[1])}</p></div>`).join('')}<p class="muted" style="margin-top:12px">Listen for melody, timing, dynamics and contrast. Recreate the musical idea in your natural, comfortable voice.</p></div>`}
function voiceGuide(){return `<section class="card section"><h2>Start singing from zero · safe vocal practice</h2><div class="grid two section">${[
 ['1. Find your starting pitch','Use the pitch reference or a single guitar note near your speaking voice. Listen, hum lightly for two seconds, then compare. Change octave or pitch if uncomfortable. Five easy attempts are enough.'],
 ['2. Warm up gently','Relax jaw and shoulders, take a small comfortable breath, hum or lip trill on two or three nearby notes. Rest between attempts. Do not push volume, range or duration.'],
 ['3. Learn melody separately','Listen to a short line, tap its rhythm, hum the contour, then find the first and last note on guitar. Sing words once the contour is familiar.'],
 ['4. Combine slowly','Play a chord once per bar while speaking the rhythm; then hum and add words. Increase strum density only when the pulse and voice stay relaxed.'],
 ['5. Build Cobain-like expression safely','Study contrasts, melodic emphasis, short rests and dynamics, not throat rasp. Use guitar tone and arrangement for aggression. Do not practice screams or forced distortion; optional grit requires a qualified rock vocal teacher.'],
 ['6. Record and recover','Listen for pitch, timing, clarity and comfort. If pain, hoarseness, or unusual fatigue appears, stop singing and rest. Recurrent or persistent voice changes warrant evaluation by a voice-specialist clinician.']
 ].map(([h,p])=>card(h,'<p>'+p+'</p>')).join('')}</div><p class="muted section">Aim for brief clean singing blocks, not continuous singing during long practice days. ${external('NIDCD vocal health guidance','https://www.nidcd.nih.gov/health/taking-care-your-voice')}.</p><div class="row section"><a class="btn secondary" href="#tools/practice">Pitch reference & metronome</a><a class="btn secondary" href="#tools/record">Record a baseline</a></div></section>`}
const weekIndex=()=>{const n=getRecord(state,'settings','voice-week',0);return Number.isInteger(n)&&lessons[n]?n:0};
const weekDone=w=>check(w.id+'-take')&&check(w.id+'-repeat');
function sourceGuide(){return `<section class="card section"><h2>How the course is built</h2><p>Level 1 follows the public topic order of Discover Your Voice. These exercises, guitar parts, later levels and self-tests are original Stillnote practice plans. The links describe independent programs. Some require payment. No coach endorsement is implied.</p>${sourcesByCoach.map(([who,what,url])=>`<div class="exercise"><strong>${who}</strong><p>${external(what+' ↗',url)}</p></div>`).join('')}</section>`}
function workshop(l){
 if(l.id===1)return firstPlan();
 const [title,voice,combine,test]=later[l.id-2];
 return `<section class="card section"><div class="eyebrow">Studio assignment · Level ${l.id}</div><h2>${title}</h2>${[['Voice',voice],['Guitar and voice',combine],['Feedback',test]].map(([k,v])=>`<div class="exercise"><strong>${k}</strong><p>${v}</p></div>`).join('')}${checkRow({id:'studio-feedback-'+l.id,text:'Reviewed a recording and repeated the weakest phrase'})}<a href="#tools/record">Record a take →</a></section>`
}
function firstPlan(){
 const i=weekIndex(),w=lessons[i],song=songLookup.get(w.song);
 return `<section class="card section workshop"><div class="row spread"><div class="eyebrow">Level 1 · 12-week voice course</div><span class="tag">${lessons.filter(weekDone).length} / 12 reviewed</span></div>
 <h2>Week ${i+1} · ${w.title}</h2><p>Follow ${external('Chris Liepe’s public topic order',outline)} at your pace. These are original exercises for nylon guitar and clean singing. Repeat any week as needed.</p>
 <div class="weekstrip">${lessons.map((v,j)=>`<button class="btn small ${i===j?'':'secondary'}" data-action="pick-week" data-week="${j}" aria-label="Week ${j+1} · ${v.title}" aria-pressed="${i===j}">${j+1}${weekDone(v)?' ✓':''}</button>`).join('')}</div>
 <div class="grid two">${[['Voice',w.voice],['Guitar',w.guitar],[song.artist+' · '+song.title,w.combine],['Playback test',w.test]].map(([k,v])=>`<div class="exercise"><strong>${esc(k)}</strong><p>${esc(v)}</p></div>`).join('')}</div>
 <div class="info-box"><strong>If you get stuck</strong> · ${esc(w.fix)}</div>
 <p>Use the first two sessions for separate parts, the next two to combine them, then record and retest on different days. Rest if your voice feels tired, sore or hoarse.</p>
 ${checkRow({id:w.id+'-take',text:'Recorded and reviewed the assigned section'})}${checkRow({id:w.id+'-repeat',text:'Repeated comfortably on a different day'})}
 <div class="row"><button class="btn" data-action="week-timer">Practice week ${i+1}</button><button class="btn secondary" data-song="${w.song}">Song lesson</button><a href="#tools/record">Record</a><a href="#roadmap/1/chords">Chords</a></div>
 <div class="row">${external('Week-by-week syllabus ↗',outline)}${[1,5].includes(i)?external('Breathing · Justin Stoney ↗','https://www.voicelessonstotheworld.com/episodes/ep-92-appoggio-breathing-for-singing-breath-supports-gold-standard'):[2,10].includes(i)?external('Register changes · Justin Stoney ↗','https://voicelessonstotheworld.com/episodes/ep-22-quick-changes-voice-lessons-to-the-world'):i===9?external('Cobain vocal analysis · Chris Liepe ↗','https://www.youtube.com/watch?v=x4zJ7pYbtCY'):i===11?external('Vibrato · find episode 30 ↗','https://voicelessonstotheworld.com/episodes'):''}</div>
 <details><summary>All 12 topics and checkpoints</summary>${lessons.map((v,j)=>`<div class="exercise"><button class="btn small secondary" data-action="pick-week" data-week="${j}">${j+1} · ${v.title}</button><p>${v.test}</p></div>`).join('')}</details></section>`
}

function bar(v,accent=false){return `<div class="bar ${accent?'accent':''}" role="progressbar" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"><span style="width:${clamp(v,0,100)}%"></span></div>`}
const external=(name,url)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`;

const tag=s=>`<span class="tag ${esc(s)}">${esc(s)}</span>`;
const head=(k,title,sub,action='')=>`<div class="page-head"><div><div class="eyebrow">${esc(k)}</div><h1>${esc(title)}</h1>${sub?`<p class="lead">${esc(sub)}</p>`:''}</div>${action}</div>`;
const card=(title,body,suffix='')=>`<section class="card"><div class="card-head"><h3>${esc(title)}</h3>${suffix}</div>${body}</section>`;
function skillResourceLinks(id,context=''){
 const resources=resourcesForSkill(id);
 if(!resources.length)return '';
 return `<div class="skill-resources ${context?'compact-resource':''}" data-skill-resource="${esc(id)}">${resources.map((r,i)=>`<a class="skill-resource" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc('Learn: '+r.title+' — '+r.provider+' (opens in a new tab)')}" title="${esc(r.provider+' · '+r.title)}"><span class="learn-label">${i?'Also':'Learn'}</span><span class="resource-title">${esc(r.title)} <span aria-hidden="true">↗</span></span><span class="resource-provider">${esc(r.provider)}</span></a>`).join('')}${resources[0].focus?`<p class="skill-focus">${esc(resources[0].focus)}</p>`:''}</div>`;
}
function checkRow(t,review=false){const done=check(t.id),locked=taskLocked(t.id),links=skillResourceLinks(t.id);return `<div class="checkrow${links?' skill-row':''}"><div class="skill-detail"><label><input type="checkbox" data-check="${esc(t.id)}" ${done?'checked':''} ${locked?'disabled':''}><span class="${done?'checked-text':''}">${esc(t.text)}</span></label>${links}</div>${review?`<button class="btn small secondary" data-review-add="${esc(t.id)}" title="Add to spaced review" ${locked?'disabled':''}>${getRecord(state,'reviews',t.id,null)?'↻ Review':'＋ Review'}</button>`:''}</div>`;}

function songMediaRow(s){
 const m=mediaForSong(s.id);if(!m)return '';
 const primary=m.lessons[0];
 return `<div class="song-media-actions"><a class="song-media-link" data-song-recording="${esc(s.id)}" href="${esc(m.recording.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc('Listen to '+s.title+' on YouTube')}" title="${esc(m.recording.title)}">▶ <span>Find recording</span></a><a class="song-media-link" data-song-tutorial="${esc(s.id)}" href="${esc(primary.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(primary.scope+' for '+s.title+' on YouTube')}" title="${esc(primary.title)}">▸ <span>${esc(primary.scope==='Song tutorial'||primary.scope==='Part 1'||primary.scope==='Movement I'?'Tutorial':primary.scope)}</span></a>${m.lessons.length>1?`<span class="muted song-more">${m.lessons.length} learning videos</span>`:''}</div>`;
}
function songMediaPanel(s){
 const m=mediaForSong(s.id);if(!m)return '';
 const videoRow=(v)=>`<div class="song-video-row"><div class="song-video-info"><div class="song-video-type">${esc(v.scope)}</div><strong>${esc(v.title)}</strong></div><div class="song-video-buttons">${v.id?`<button class="btn small secondary" data-action="load-song-video" data-video-id="${esc(v.id)}">▶ Play here</button>`:''}<a class="btn small secondary" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">YouTube ↗</a></div></div>`;
 return `<section class="song-media-panel" aria-label="Song recording and tutorials"><h3>Listen & learn</h3>${videoRow(m.recording)}${m.lessons.map(videoRow).join('')}<div id="song-video-player" class="song-video-player" aria-live="polite"></div><div class="info-box"><strong>Practice this piece</strong><p>${esc(m.guide)}</p></div></section>`;
}
const favorite=id=>getRecord(state,'settings','club-pick-'+id,false)===true;
function nextSong(l){
 const pending=l.songs.filter(s=>songState(s.id).stage!=='mastered');
 const picks=pending.filter(s=>favorite(s.id));
 if(!picks.length)return pending.find(s=>songState(s.id).stage!=='not started')||pending[0]||l.songs[0];
 const pool=picks;
 return pool[Math.floor(Date.parse(today())/86400000)%pool.length];
}
function songGoal(l){
 const count=l.songs.filter(s=>songState(s.id).stage==='mastered').length;
 return `<div class="info-box setlist"><div><strong>${count} mastered · Choose any 3 of ${l.songs.length}</strong><p>Star your favorites for the daily timer. Mark each part mastered after its performance checklist. Extra songs are optional.</p></div><a href="#roadmap/${l.id}/songs">Level ${l.id} songs →</a></div>`;
}
function songrow(s){const st=songState(s.id);return `<article class="song"><button class="song-icon favorite" data-action="favorite" data-id="${s.id}" aria-pressed="${favorite(s.id)}" aria-label="Prioritize ${esc(s.title)}">${favorite(s.id)?'★':'☆'}</button><div class="song-info"><div class="song-title">${esc(s.title)}</div><div class="song-sub">${esc(s.artist)} · ${esc(levelLabel(levels[s.level-1]))}</div><div class="song-tags">${tag(s.style)}<span class="tag">${esc(s.goal)}</span></div><p class="assignment">${esc(s.practice)}</p>${songMediaRow(s)}</div><select aria-label="Progress: ${esc(s.title)}" data-song-stage="${s.id}" ${songLocked(s)?'disabled':''}>${stageNames.map(x=>`<option value="${x}" ${st.stage===x?'selected':''}>${cap(x)}</option>`).join('')}</select><button class="btn small secondary" data-song="${s.id}">${songLocked(s)?'Preview':'Practice'}</button></article>`}

function levelCards(items=genres.find(g=>g.name===activeGenre()).levels){return items.map(l=>`<a href="#roadmap/${l.id}" class="level-card ${currentLevel().id===l.id?'current':''} ${lockedLevel(l)?'locked':''}"><div class="level-head"><span class="eyebrow">LEVEL ${String(l.rank).padStart(2,'0')}</span>${lockedLevel(l)?'<span class="tag">Locked</span>':levelReady(l)?'<span class="tag">Passed</span>':currentLevel().id===l.id?'<span class="tag">Current</span>':''}</div><h3>${esc(l.name)}</h3><div class="muted">${l.time} · ${l.hours}</div><p>${esc(l.summary)}</p><div class="bottom"><div class="progress-row">${bar(progress(l))}<span class="muted">${progress(l)}%</span></div></div></a>`).join('')}
const navs=[['Studio',[['today','⌂','Today'],['roadmap','▤','Roadmap'],['chordbook','♯','Chordbook'],['repertoire','♫','Repertoire'],['tools','♩','Practice tools'],['reviews','↻','Review queue'],['journal','◷','Practice journal']]],['Learn',[['guide','◎','Learning system'],['settings','⚙','Settings']]]];
function navigation(){ $('#nav').innerHTML=navs.map(([group,items])=>`<div class="nav-label">${group}</div>`+items.map(([id,symbol,label])=>`<a class="nav-link ${page===id?'active':''}" href="#${id}" ${page===id?'aria-current="page"':''}><span class="nav-icon" aria-hidden="true">${icon(id)}</span>${label}${id==='reviews'&&dueReviews().length?`<span class="tag">${dueReviews().length}</span>`:''}</a>`).join('')).join('');
 $('#breadcrumb').textContent='Studio / '+(navs.flatMap(x=>x[1]).find(n=>n[0]===page)?.[2]||'Today');updateSync();
}
function renderToday(){
 const l=currentLevel(),dates=weekDates(),weekM=dates.reduce((a,d)=>a+minutesOn(d),0),todayPlan=todayRoutine(),total=sessions().filter(x=>x.style==="Singer-songwriter").reduce((a,b)=>a+b.minutes,0),overall=pct(allSkills.filter(t=>check(t.id)).length,allSkills.length),weekly=todayWeek(),pathSongs=activeSongs(),mastered=pathSongs.filter(s=>songState(s.id).stage==='mastered').length;
 let streak=0,d=today();if(!minutesOn(d))d=dayOffset(d,-1);while(minutesOn(d)>0&&streak<3650){streak++;d=dayOffset(d,-1)}
 const next=l.groups.flatMap(g=>g.tasks).filter(t=>!check(t.id)).slice(0,4);
 const chart=dates.map((d,i)=>{const m=minutesOn(d);return `<div class="chart-col ${d===today()?'today':''}" title="${formatDate(d)}: ${m} minutes"><b>${m}m</b><div class="chart-track"><span class="chart-fill" style="height:${clamp(m/Math.max(120,...dates.map(minutesOn))*100,0,100)}%"></span></div><small>${weekly[i].day.slice(0,3)}</small></div>`}).join('');
 return head(new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'}),'Today in the rehearsal room','', '<button class="btn" data-action="log">＋ Log practice</button>')+
 `<section class="hero stage"><div><div class="eyebrow">VOICE + GUITAR · ${l.hours.toUpperCase()} · LEVEL ${l.rank}</div><h2>${esc(l.name)}</h2><p>${esc(l.goal)}</p><div class="set-time">${todayPlan.minutes} min &nbsp; · &nbsp; ${esc(todayPlan.focus)}</div><div class="stage-actions"><button class="btn" data-action="start-today">▶ &nbsp; Start practice</button><a href="#roadmap/${l.id}" class="skill-count">${progress(l)}% of skills ${bar(progress(l))}</a></div></div></section>
 ${workshop(l)}
 <section class="night-set"><div><div class="eyebrow">On the music stand · Level ${l.id}</div><h3>${esc(nextSong(l).title)} <small> · ${esc(nextSong(l).artist)}</small></h3></div><div class="row"><a href="#roadmap/${l.id}/songs">Choose songs</a><button class="btn small secondary" data-song="${nextSong(l).id}">Open lesson →</button></div></section>
 <div class="grid four section">
 ${[['week','This week',formatMin(weekM),'of 9h goal',pct(weekM,540)],['time','Total practice',formatMin(total),'Singer-guitar sessions',null],['repertoire',l.genre+' repertoire',mastered+' / '+pathSongs.length,'Pieces mastered',pct(mastered,pathSongs.length)],['growth','Current streak',streak+' days','Days in a row',null]].map(([i,label,val,sub,p])=>`<article class="card metric"><span class="symbol" aria-hidden="true">${icon(i)}</span><div class="label">${label}</div><div class="big">${val}</div><div class="hint">${sub}</div>${p!==null?`<div style="margin-top:11px">${bar(p)}</div>`:''}</article>`).join('')}
 </div>
 <div class="grid wide section">
 ${card('Practice this week',`<div class="row spread"><span class="muted">${formatDate(dates[0])} — ${formatDate(dates[6])}</span><strong>${Math.min(100,pct(weekM,540))}% of goal</strong></div><div class="chart" role="img" aria-label="Minutes practiced each day: ${dates.map((d,i)=>weekly[i].day+' '+minutesOn(d)).join(', ')}">${chart}</div><div class="muted" style="margin-top:8px">Saturday–Friday · 540 minutes target</div>`)}
 ${card('Today’s routine',`<div class="row spread"><span class="muted">${tag(todayPlan.style)}</span><strong>${todayPlan.minutes} min</strong></div><div class="today-plan">${routines[todayPlan.minutes].map(([n,m])=>`<div class="plan-line"><span>${esc(n)}</span><span>${m} min</span></div>`).join('')}</div>`)}
 </div>
 <div class="grid two section">${card('Next in your roadmap',next.map(t=>checkRow(t)).join('')||'<p>All skills checked. Complete your assessment and repertoire.</p>',`<a href="#roadmap/${l.id}" class="btn small secondary">Open level</a>`)}${card('Spaced review',`<h2 style="margin-bottom:6px">${dueReviews().length} due</h2><p>Recall previously learned techniques before checking the answer.</p><div class="row" style="margin-top:16px"><a class="btn secondary" href="#reviews">Review queue →</a></div>`)}</div>
 ${artistStudy(l)}<div class="section"><div class="section-title"><h2>Singer-guitar roadmap</h2><a href="#roadmap">${overall}% of skills · All levels →</a></div><div class="level-grid">${levelCards(levels.slice(Math.max(0,Math.min(l.id-1,levels.length-3)),l.id+2))}</div></div>`;
}
let bookLevel=0;
function chordCard(c){
 const code=c.frets.map(f=>f??'x').join(' ');
 return `<article class="card" data-voicing="${c.id}"><div class="row spread"><h3>${c.name}</h3><span class="tag">Level ${c.level}</span></div><span class="muted">${c.form}</span>${diagram(c)}<div class="shape">${code}</div><div class="row" style="justify-content:center">${['Strum','Note by note'].map((s,i)=>`<button class="btn small secondary" data-action="hear-chord" data-shape="${c.id}" data-speed="${i}" aria-label="${s} ${c.name} ${c.form}">▶ ${s}</button>`).join('')}</div><p>${c.tip}</p><label class="chord-done"><input type="checkbox" data-check="${c.id}" ${check(c.id)?'checked':''}>Playable from memory</label></article>`
}
function chordBook(n){
 const items=chords.filter(c=>!n||c.level===n),done=items.filter(c=>check(c.id)).length;
 const grid=cs=>`<div class="chord-grid">${cs.map(chordCard).join('')}</div>`;
 const [review,loop,how,ref]=plans[n-1]||[],lesson=chordLesson(ref);
 const intro=n?`<div class="chord-plan"><div class="eyebrow">LEVEL ${n} · ${levels[n-1].hours.toUpperCase()} · PRACTICE LOOP</div><strong>${loop}</strong><p>${how}</p><div class="row">${external(lesson.title+' ↗',lesson.url)}<button class="btn small secondary" data-exercise="Level ${n} chord changes">Practice 10 min</button><a href="#tools/practice">Metronome & backing</a></div></div>`:'';
 const recap=review?chords.filter(c=>c.level<n&&review.split(' ').includes(c.name)):[];
 return `${intro}<div class="section-title section"><h2>${n?'Learn these shapes':'All chord shapes'}</h2><span class="tag">${done} / ${items.length} learned</span></div>${bar(pct(done,items.length))}<p class="muted" style="margin-top:12px">Standard tuning · Read left to right from low E to high e. × skip · ○ open · 1 index · 2 middle · 3 ring · 4 little finger. A line joins notes held by one finger. The number at left gives the first fret shown.</p><p class="muted">Check a shape after three clean changes from memory and a repeat the next day. Chord checks are separate from level scores.</p>${grid(items)}${recap.length?'<h2>Review earlier shapes</h2>'+grid(recap):''}`;
}
function renderChordBook(){
 return head('Guitar accompaniment','Chordbook','Choose a level to see the new shapes, review chords and practice loop.',`<a class="btn secondary" href="#roadmap/${currentLevel().id}/chords">Current level →</a>`)+`<div class="filters">${[0,...levels.map(l=>l.id)].map(n=>`<a class="btn small ${n===bookLevel?'':'secondary'}" href="#chordbook/${n}">${n?'Level '+n:'All shapes'}</a>`).join('')}</div>${chordBook(bookLevel)}`
}

function renderRoadmap(){
 if(!levelId)return head('Curriculum','The singer-guitar roadmap','Start on nylon. Build clean vocals and guitar coordination together. Electric guitar arrives around year three, or when equipped. Advance by ability, not dates.',`<a class="btn" href="#roadmap/${currentLevel().id}">Continue learning →</a>`)+`${firstPlan()}${voiceGuide()}${pathOverview()}${masters()}<div class="section card"><h2>Find a skill</h2><div class="filters"><input id="roadSearch" placeholder="Search all 8 levels…" value="${esc(roadSearch)}"></div><div id="searchResults">${searchResults()}</div></div>`;
 const l=levels[levelId-1],skills=l.groups.flatMap(g=>g.tasks),checked=skills.filter(t=>check(t.id)).length;
 const tabs=[['skills','Skills'],['chords','Chords'],['exercises','Exercises'],['songs','Songs'],['expression','Tone & feel'],['projects','Projects'],['assessment','Assessment'],['resources','Resources']];
 let body='';
 if(levelTab==='skills'){
  const groups=l.groups.filter(g=>!skillFilter||g.name===skillFilter);
  body=`<a class="btn small secondary" href="#roadmap/${l.id}/chords">Level ${l.id} chords →</a> <a class="btn small secondary" href="#tools/practice">Metronome & pitch reference →</a>${workshop(l)}${l.id===1?voiceGuide():""}${artistStudy(l)}<p class="muted skill-help" style="margin-top:18px">Open Learn for the lesson or exercise matched to each skill. Complete the practice before checking it off.</p><div class="filters"><button class="btn small ${!skillFilter?'':'secondary'}" data-skillfilter="">All skills</button>${l.groups.map(g=>`<button class="btn small ${skillFilter===g.name?'':'secondary'}" data-skillfilter="${esc(g.name)}">${esc(g.name)}</button>`).join('')}</div><div class="grid two">${groups.map(g=>card(g.name,g.tasks.map(t=>checkRow(t,true)).join(''),`<span class="tag">${g.tasks.filter(t=>check(t.id)).length}/${g.tasks.length}</span>`)).join('')}</div>`;
 }
 if(levelTab==='chords')body=chordBook(l.id);
 if(levelTab==='exercises')body=card('Deliberate practice',l.exercises.map(e=>`<div class="exercise"><div class="exercise-head"><strong>${esc(e.name)}</strong>${e.target?tag(e.target):''}</div><p>${esc(e.how)}</p>${checkRow({id:e.id,text:'Practiced with control'},true)}<div><button class="btn small secondary" data-exercise="${esc(e.name)}" ${lockedLevel(l)?'disabled':''}>Practice with timer</button></div></div>`).join(''));
 if(levelTab==='songs')body=songGoal(l)+`<div class="song-list">${l.songs.map(songrow).join('')}</div>${artistStudy(l)}`;
 if(levelTab==='expression')body=`<div class="grid two">${card('Tone & expression',`<ul class="bullet">${l.tone.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>${lockedLevel(l)?'':'<a href="#tools/emotion" class="btn secondary">Emotion practice</a>'}`)}${card('Mistakes to avoid',`<ul class="bullet">${l.mistakes.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`)}</div>`;
 if(levelTab==='projects')body=card('Creative projects',l.projectTasks.map(t=>checkRow(t)).join(''));
 if(levelTab==='assessment')body=workshop(l)+renderAssessment(l);
 if(levelTab==='resources')body=sourceGuide()+card('Free lessons and study links',`<p class="muted">Free core lessons; optional scores or extras may be paid.</p><div class="resource-list" style="margin-top:14px">${l.resources.map(r=>external(r.name,r.url)).join('')}</div>`);
 return head(`${l.genre.toUpperCase()} · ${l.hours.toUpperCase()} · LEVEL ${l.rank} · ${l.time}`,l.name,l.goal,'<a class="btn secondary" href="#roadmap">← All levels</a>')+
 `${lockedLevel(l)?'<div class="info-box warn-box" style="margin-bottom:16px">Preview only. Finish all six levels of the preceding genre to unlock this path.</div>':''}<div class="card"><div class="row spread"><div><strong>${checked} of ${skills.length} skills complete</strong><div class="muted">Progress includes guitar, voice, ear/theory and coordination skills.</div></div><strong>${progress(l)}%</strong></div><div style="margin-top:12px">${bar(progress(l))}</div></div><div class="tabs section" role="tablist">${tabs.map(([id,name])=>`<button class="tab ${levelTab===id?'active':''}" role="tab" aria-selected="${levelTab===id}" data-leveltab="${id}">${name}</button>`).join('')}</div>${body}<div class="row spread section">${l.id>1?`<a class="btn secondary" href="#roadmap/${l.id-1}">← Previous level</a>`:'<span></span>'}${l.id<levels.length?`<a class="btn secondary" href="#roadmap/${l.id+1}">Next level →</a>`:'<span></span>'}</div>`;
}
function searchResults(){if(!roadSearch.trim())return '<p class="muted">Find techniques, theory or ear training across the entire curriculum.</p>';const q=roadSearch.toLowerCase();const found=allSkills.filter(t=>(t.text+' '+t.group).toLowerCase().includes(q)).slice(0,80);return found.length?found.map(t=>`<div class="checkrow search-skill"><div class="skill-detail"><a href="#roadmap/${t.level}">${esc(t.text)}</a>${skillResourceLinks(t.id,"search")}</div><span class="muted">${esc(levelLabel(levels[t.level-1]))} · ${esc(t.group)}</span></div>`).join(''):'<p>No matching skills.</p>'}
function renderAssessment(l){
 const previous=getRecord(state,'scores',l.key,null),values=previous?.values||Array(10).fill(1),sum=values.reduce((a,b)=>a+b,0);
 return (l.id===1?'<p class="muted">Weekly recordings are optional evidence. The level test below determines advancement.</p>':'')+songGoal(l)+`<div class="grid two">${card('Practical test',l.testTasks.map(t=>checkRow(t)).join(''),`<span class="tag">${l.testTasks.filter(t=>check(t.id)).length}/${l.testTasks.length}</span>`)}
 ${card('Weekly self-evaluation',`<form id="scoreForm" class="stack"><div class="row spread"><strong id="scoreSum" style="font-size:30px">${sum}/50</strong>${previous?`<span class="muted">Last saved: ${esc(previous.date)}</span>`:''}</div><div class="score-grid">${scoreNames.map((base,i)=>{const s=base;return `<label class="score-row"><span>${esc(s)}</span><input type="range" min="1" max="5" step="1" ${lockedLevel(l)?'disabled':''} value="${clamp(values[i],1,5)}" name="score" aria-label="${esc(s)}"><output>${clamp(values[i],1,5)}</output></label>`}).join('')}</div><label class="field">Evidence / reflection<textarea name="notes" ${lockedLevel(l)?'disabled':''} placeholder="What changed? What can you demonstrate?">${esc(previous?.notes||'')}</textarea></label><label class="field">Teacher feedback or next correction<textarea name="feedback" placeholder="One thing to listen for on the next take">${esc(previous?.feedback||'')}</textarea></label><button class="btn" type="submit" ${lockedLevel(l)?'disabled':''}>Save assessment</button></form><p class="muted" style="margin-top:12px">1 = cannot perform independently · 3 = independent but inconsistent · 5 = instinctive and transferable.</p>`)}
 </div><div class="card section"><div class="card-head"><h3>Advance when ready</h3><span class="tag">${levelReady(l)?'Ready to advance':'In progress'}</span></div><div class="info-box">Complete skills and practical tests, master any three songs at this level and score at least 40/50 with no category below 3. Confirm retention on another day and transfer to new music. The dashboard follows your first unfinished level. Exercises and creative projects provide extra practice. These self-assessments measure your progress against the course goals.</div></div>`;
}
function filteredSongs(){return allSongs.filter(s=>(songFilter==='active'?s.genre===activeGenre():songFilter==='all'||s.genre===songFilter||String(s.level)===songFilter)&&(!songSearch||[s.title,s.artist,s.goal].join(' ').toLowerCase().includes(songSearch.toLowerCase())))}
function renderRepertoire(){
 const songs=filteredSongs(),visible=allSongs.filter(s=>songFilter==='active'?s.genre===activeGenre():songFilter==='all'||s.genre===songFilter||String(s.level)===songFilter);
 const count=visible.filter(s=>songState(s.id).stage==='mastered').length;
 return head('Your repertoire','Music you can perform','Choose three songs per level. Star a song to put it in your practice rotation. Open Practice for videos and tracking.')+
 `<div class="grid three">${[['Mastered',count],['In practice',visible.filter(s=>['learning','playable','expressive'].includes(songState(s.id).stage)).length],['Not started',visible.filter(s=>songState(s.id).stage==='not started').length]].map(([label,n])=>`<div class="card metric"><div class="label">${label}</div><div class="big">${n}</div>${bar(pct(n,visible.length))}</div>`).join('')}</div>
 <div class="filters section"><input id="songSearch" style="max-width:320px" placeholder="Find a song or artist…" value="${esc(songSearch)}"><select id="songFilter" style="max-width:210px" aria-label="Filter songs">${['all',...levels.map(l=>String(l.id))].map(s=>`<option value="${s}" ${songFilter===s?'selected':''}>${s==='active'?'Current path — '+activeGenre():s==='all'?'All '+allSongs.length+' pieces':isNaN(Number(s))?s:levelLabel(levels[Number(s)-1])}</option>`).join('')}</select></div>
 <div class="song-list" id="repertoireList">${songs.map(songrow).join('')||'<div class="empty">No matching pieces.</div>'}</div>
 <div class="card section"><h3>Learn a song</h3><p class="muted">Listen → identify structure → find key → learn melody and harmony → practice small chunks → connect → record → vary the idea. Aim for musical independence, not copying a recording note-for-note.</p></div>`;
}
function songDialog(id){
 const s=songLookup.get(id);if(!s)return;const st=songState(id);if(songLocked(s)){openDialog(s.title,`<div class="stack"><p>${esc(s.artist)} · ${esc(levelLabel(levels[s.level-1]))}</p><div class="info-box">Preview only. ${esc(s.goal)}. ${esc(s.practice)} Finish the preceding genre to unlock practice tracking.</div>${songMediaPanel(s)}</div>`);return}
 openDialog(s.title,`<div class="stack"><p>${esc(s.artist)} · ${esc(levelLabel(levels[s.level-1]))} · ${esc(s.style)}</p><div class="info-box">${esc(s.goal)}. ${esc(s.practice)}</div>${songMediaPanel(s)}<div class="row"><button class="btn small secondary" data-exercise="${esc(s.title)}">Practice timer</button></div><form id="songForm" data-id="${s.id}" class="stack"><label class="field">Progress<select name="stage">${stageNames.map(x=>`<option value="${x}" ${st.stage===x?'selected':''}>${cap(x)}</option>`).join('')}</select></label><h3>Performance checklist</h3><div class="checklist">${songCriteria.map((c,i)=>`<div class="checkrow"><label><input type="checkbox" name="criteria" value="${i}" ${st.criteria?.includes(i)?'checked':''}>${esc(c)}</label></div>`).join('')}</div><label class="field">Practice notes<textarea name="notes" placeholder="Tempo, difficult passage, personal interpretation…">${esc(st.notes)}</textarea></label><button class="btn" type="submit">Save song progress</button></form></div>`);
}
function cues(l){
 if(l.id===1){
 const w=lessons[weekIndex()],song=songLookup.get(w.song);
 return {'Warm-up & recall':'Tune E A D G B E. Recall your last phrase. Rest your voice if hoarse or tired.','Vocal technique':w.voice,'Guitar technique':w.guitar,'Ear & theory':'Listen to '+song.title+'. Tap the pulse and compare the first and last pitch of one phrase. '+w.fix,'Sing and play':song.title+' · '+w.combine,'Recording & evaluation':w.test,'Listening & transcription':'Take a break first. Listen to '+song.title+' and mark the vocal entrances and rests.','Repertoire':song.practice+' Guitar only if tired.','Songwriting':'Write a new two-bar answer using this week’s idea. '+w.title};
 }
 const [,voice,combine,test]=later[l.id-2];
 const pending=g=>(g.tasks.find(t=>!check(t.id))||g.tasks[0]).text;
 const song=nextSong(l);
 const drill=l.exercises.find(e=>!check(e.id))||l.exercises[0];
 return {'Warm-up & recall':'Tune, relax shoulders and jaw; gently hum a comfortable note. Skip singing if tired or hoarse.','Vocal technique':voice+' · '+pending(l.groups[1])+' · Use a comfortable range; stop if strain or pain.','Guitar technique':pending(l.groups[0])+' · '+drill.name+' · '+drill.how,'Ear & theory':pending(l.groups[2]),'Sing and play':combine+' · '+pending(l.groups[3])+' · '+song.title+' · '+song.practice,'Listening & transcription':song.title+' · Listen, map section entrances, tap the rhythm, and find the starting note.','Repertoire':song.title+' · '+song.practice+' · Guitar-only review on long days, voice only if fresh.','Songwriting':l.projects[0],'Recording & evaluation':test};

}
let timer={mode:'routine',minutes:45,activity:'',steps:routines[45],index:0,remaining:300,elapsed:0,running:false,end:0};
function setTimer(minutes,activity=''){
 pauseTimer();timer={mode:activity?'focus':'routine',minutes,activity,steps:activity?[[activity,minutes]]:(routines[minutes]||[['Focused practice',minutes]]),index:0,remaining:(activity?minutes:(routines[minutes]?.[0][1]||minutes))*60,elapsed:0,running:false,end:0};
}
function pauseTimer(){if(timer.running){const left=Math.max(0,Math.ceil((timer.end-Date.now())/1000));timer.elapsed+=Math.max(0,timer.remaining-left);timer.remaining=left;timer.running=false;} }
function startTimer(){
 if(timer.running){pauseTimer();updateTimer();return}
 if(timer.remaining===0){nextTimer();if(timer.remaining===0)return}
 timer.end=Date.now()+timer.remaining*1000;timer.running=true;updateTimer()
}
function nextTimer(){
 pauseTimer();if(timer.index+1<timer.steps.length){timer.index++;timer.remaining=timer.steps[timer.index][1]*60}else{timer.remaining=0;toast('Practice routine complete. Save your session to the journal.')}
 updateTimer();
}
function updateTimer(){
 if(timer.running&&Date.now()>=timer.end){const elapsed=timer.remaining;timer.elapsed+=elapsed;timer.remaining=0;timer.running=false;
  if(timer.index+1<timer.steps.length){timer.index++;timer.remaining=timer.steps[timer.index][1]*60;toast('Next: '+timer.steps[timer.index][0]);}else{toast('Session complete. Save it in your journal.')}
  note(72,.3).catch(()=>{});
 }
 const n=$('#timerNum');if(!n)return;
 const left=timer.running?Math.max(0,Math.ceil((timer.end-Date.now())/1000)):timer.remaining;
 n.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
 const title=timer.steps[timer.index][0];
 $('#timerTitle').textContent=title;
 const cue=$('#timerCue');
 if(cue.dataset.step!==title){cue.textContent=timer.guidance?.[title]||levels.flatMap(l=>l.exercises).find(e=>e.name===title)?.how||cues(currentLevel())[title]||plans[Number(title.match(/^Level (\d+) chord changes/)?.[1])-1]?.slice(1,3).join(' · ')||allSongs.find(s=>s.title===title)?.practice||'';cue.dataset.step=title}
 $('#timerToggle').textContent=timer.running?'Ⅱ Pause':left===0?'Complete':'▶ Start';
 $('#timerToggle').disabled=timer.remaining===0&&!timer.running&&timer.index===timer.steps.length-1;
 $('#timerStep').textContent='Step '+(timer.index+1)+' of '+timer.steps.length;
 const v=pct(timer.steps[timer.index][1]*60-left,timer.steps[timer.index][1]*60);
 $('#timerBar').innerHTML=bar(v);
}
setInterval(updateTimer,200);
const metro=new Metronome(beat=>$$('.beat-dot').forEach((el,i)=>el.classList.toggle('on',i===beat)));
const blues=new BluesTrack(barIndex=>$$('.blues-bar').forEach((el,i)=>el.classList.toggle('selected',i===barIndex)));
let fretRoot=9,fretMode='Major',fretQuiz=null,fretAnswer='',earMode='interval',earQuestion=null,earFeedback='',emotionIndex=0,recording=null,recorded=null,recordURL='';
const scalePatterns={'Major':[0,2,4,5,7,9,11],'Natural minor':[0,2,3,5,7,8,10],'Minor pentatonic':[0,3,5,7,10],'Major pentatonic':[0,2,4,7,9],'Blues':[0,3,5,6,7,10],'Dorian':[0,2,3,5,7,9,10],'Mixolydian':[0,2,4,5,7,9,10],'Major triad':[0,4,7],'Minor triad':[0,3,7],'Dominant 7':[0,4,7,10],'Major 7':[0,4,7,11],'Minor 7':[0,3,7,10],'B.B. box':[0,2,3,4,7,9],'Dominant 9':[0,2,4,7,10]};
const fretStrings=[64,59,55,50,45,40];
const intervals=[['Minor 2nd',1],['Major 2nd',2],['Minor 3rd',3],['Major 3rd',4],['Perfect 4th',5],['Tritone',6],['Perfect 5th',7],['Minor 6th',8],['Major 6th',9],['Minor 7th',10],['Major 7th',11],['Octave',12]];
const earChords=[['Major',[0,4,7]],['Minor',[0,3,7]],['Dominant 7',[0,4,7,10]],['Major 7',[0,4,7,11]],['Minor 7',[0,3,7,10]]];
const pick=a=>a[Math.floor(Math.random()*a.length)];
function newEar(){
 const options=earMode==='interval'?(currentLevel().rank<2?intervals.filter(x=>[7,12].includes(x[1])):currentLevel().rank<3?intervals.filter(x=>[3,4,5,7,12].includes(x[1])):intervals):(currentLevel().rank<3?earChords.slice(0,2):earChords);
 earQuestion={choice:pick(options),options,root:48+Math.floor(Math.random()*13),answered:false};earFeedback='';
}
async function playEar(){if(!earQuestion)newEar();const {root,choice}=earQuestion;
 if(earMode==='interval'){await note(root,.55);await note(root+choice[1],.6,.65)}
 else for(const i of choice[1])await note(root+i,1,0,.045);
}
function getEarStats(mode){return getRecord(state,'ear',mode,{attempts:0,correct:0})}
function earAnswer(name){if(!earQuestion||earQuestion.answered)return;earQuestion.answered=true;const correct=earQuestion.choice[0]===name;earFeedback=(correct?'Correct! ':'Not quite. ')+'Answer: '+earQuestion.choice[0];const id=earMode+'-'+crypto.randomUUID();write('ear',id,{mode:earMode,correct,date:today()});render()}
function earTotals(mode){const attempts=records('ear').filter(x=>x.mode===mode);return {total:attempts.length,correct:attempts.filter(x=>x.correct).length}}
function fretNew(){fretQuiz={string:Math.floor(Math.random()*6),fret:Math.floor(Math.random()*13)};fretAnswer=''}
function fretBoard(){
 const q=fretQuiz;const scale=scalePatterns[fretMode]||[];
 return `<div class="fret-scroll"><div class="fretboard"><span></span>${Array.from({length:13},(_,i)=>`<span class="fret-number">${i}</span>`).join('')}${fretStrings.map((n,s)=>`<strong class="fret-number">${noteNames[n%12]}</strong>${Array.from({length:13},(_,f)=>{const pc=(n+f)%12;const reveal=fretMode!=='Quiz',marked=(q?.string===s&&q?.fret===f);const match=scale.includes((pc-fretRoot+12)%12);return `<button class="fret ${reveal&&match||!reveal&&marked?'highlight':''}" data-fret-note="${n+f}" ${reveal?'':'disabled'} aria-label="${reveal?noteNames[pc]:'Hidden note'} on string ${s+1}, fret ${f}" title="${reveal?noteNames[pc]:''}"><span>${reveal?noteNames[pc]:marked?'?':'·'}</span></button>`}).join('')}`).join('')}</div></div>`;
}
function toolTabs(){return [['practice','Timer & rhythm'],['ear','Ear trainer'],['fretboard','Fretboard & harmony'],['record','Tuning & recording'],['emotion','Expression lab']].map(([id,name])=>`<a class="tab ${toolTab===id?'active':''}" href="#tools/${id}">${name}</a>`).join('')}
function renderTools(){
 let body='';
 if(toolTab==='practice'){
  body=`<div class="tool-grid"><section class="card tool-card"><div class="card-head"><div><h3>Guided practice timer</h3><span class="muted">${esc(timer.session||'Focus on one objective at a time')}</span></div></div><div class="tool-options">${[10,25,45,60,120].map(m=>`<button class="btn small ${timer.minutes===m?'selected':'secondary'}" data-timer-preset="${m}">${m}m</button>`).join('')}</div><div id="timerNum" class="timer-number">00:00</div><div><h3 id="timerTitle"></h3><div id="timerStep" class="tool-caption"></div><p id="timerCue" class="muted"></p></div><div id="timerBar"></div><div class="row" style="justify-content:center"><button class="btn" id="timerToggle" data-action="timer-toggle">▶ Start</button><button class="btn secondary" data-action="timer-next">Next</button><button class="btn secondary" data-action="timer-reset">Reset</button></div><button class="btn subtle" data-action="timer-log">Save timed session to journal</button><div class="info-box" style="text-align:left">Each block pauses automatically. On two-hour days, take a break just before Listening & transcription. The second hour starts with your chosen recording.</div></section>
  <section class="card tool-card"><div class="card-head"><div><h3>Metronome</h3><span class="muted">Accuracy and groove before speed</span></div></div><div class="timer-number" id="bpmVal">${metro.bpm}</div><div class="tool-caption">beats per minute</div><input id="metroBpm" aria-label="Metronome tempo" type="range" min="35" max="200" value="${metro.bpm}"><div class="tool-options">${[40,60,75,90,120].map(m=>`<button class="btn small secondary" data-metro-bpm="${m}">${m}</button>`).join('')}</div><div class="form-grid"><label class="field">Beats<select id="metroBeats">${[2,3,4,6].map(b=>`<option value="${b}" ${metro.beats===b?'selected':''}>${b}</option>`).join('')}</select></label><label class="field">Subdivision<select id="metroSub">${[[1,'Quarter notes'],[2,'Eighth notes'],[3,'Triplets'],[4,'Sixteenth notes']].map(([n,s])=>`<option value="${n}" ${metro.sub===n?'selected':''}>${s}</option>`).join('')}</select></label></div><div class="beat-dots">${Array.from({length:metro.beats},()=>'<span class="beat-dot"></span>').join('')}</div><button class="btn" data-action="metro-toggle">${metro.running?'■ Stop':'▶ Play metronome'}</button></section>
  <section class="card tool-card" style="grid-column:1/-1"><div class="card-head"><div><h3>Vocal pitch reference</h3><span class="muted">Choose a note near your speaking voice; never force the full range.</span></div></div><div class="tool-options">${Array.from({length:25},(_,i)=>i+45).map(n=>`<button class="btn small secondary" data-tone="${n}">${noteNames[n%12]}${Math.floor(n/12)-1}</button>`).join('')}</div><div class="info-box">Listen → hum lightly for 2–3 seconds → stop → replay and compare. Move to a nearby pitch or another octave if uncomfortable. These are reference tones, not automatic pitch detection.</div><a class="btn secondary" href="#tools/record">Record and compare</a></section></div>`;
 }else if(toolTab==='ear'){
  if(!earQuestion)newEar();const st=earTotals(earMode);
  body=`<div class="grid wide"><section class="card tool-card"><div class="card-head"><div><h3>Listen and identify</h3><p class="muted">Hear the sound, sing it back, then answer.</p></div></div><div class="tool-options">${[['interval','Intervals'],['chord','Chord quality']].map(([id,n])=>`<button class="btn ${earMode===id?'':'secondary'}" data-ear-mode="${id}">${n}</button>`).join('')}</div><div style="font:60px Georgia;color:var(--green)">♫</div><div class="row" style="justify-content:center"><button class="btn" data-action="ear-play">▶ Play sound</button><button class="btn secondary" data-action="ear-new">New question</button></div><div class="tool-options">${earQuestion.options.map(([name])=>`<button class="btn secondary" data-ear-answer="${esc(name)}" ${earQuestion.answered?'disabled':''}>${esc(name)}</button>`).join('')}</div><div aria-live="polite" class="status-label ${earFeedback.startsWith('Correct')?'status-good':'status-bad'}">${esc(earFeedback||'Listen before choosing an answer.')}</div></section>
 ${card('Your listening accuracy',`<div class="metric"><div class="big">${pct(st.correct,st.total)}%</div><p>${st.correct} correct of ${st.total} attempts</p><div style="margin-top:12px">${bar(pct(st.correct,st.total))}</div></div><div class="info-box">The question set expands with your current level. Aim for 80% accuracy and test yourself on your actual guitar too.</div><div class="section"><h3>Transfer to guitar</h3><p class="muted">After each answer, sing both notes, find them on the fretboard, then create a short melodic phrase.</p></div>`)}</div>`;
 }else if(toolTab==='fretboard'){
  if(fretMode==='Quiz'&&!fretQuiz)fretNew();
  body=`<section class="card"><div class="card-head"><div><h3>Fretboard explorer</h3><p class="muted">Standard tuning · tap a note to hear it · strings shown high to low</p></div></div><div class="form-grid"><label class="field">Root<select id="fretRoot">${noteNames.map((n,i)=>`<option value="${i}" ${fretRoot===i?'selected':''}>${n}</option>`).join('')}</select></label><label class="field">Scale / chord / quiz<select id="fretMode">${[...Object.keys(scalePatterns),'Quiz'].map(n=>`<option ${fretMode===n?'selected':''}>${n}</option>`).join('')}</select></label></div><div class="section">${fretBoard()}</div>${fretMode==='Quiz'?`<div class="tool-options section">${noteNames.map(n=>`<button class="btn secondary" data-fret-answer="${n}" ${fretAnswer?'disabled':''}>${n}</button>`).join('')}</div><div class="row spread section"><span aria-live="polite">${esc(fretAnswer||'Identify the marked note.')}</span><button class="btn" data-action="fret-new">Next note</button></div>`:`<div class="row section"><strong>${noteNames[fretRoot]} ${esc(fretMode)}</strong> · <span class="muted">${scalePatterns[fretMode].map(n=>noteNames[(fretRoot+n)%12]).join(' · ')}</span><button class="btn secondary" data-action="play-scale">▶ Hear notes</button></div>`}<p class="muted" style="margin-top:14px">Use the highlighted notes to create phrases, not only to memorize shapes. Sharps represent their enharmonic flat spellings as well.</p></section><div class="grid two section">${card('Melody and voice','<p>Pick three neighboring notes in a comfortable octave. Listen, hum each one, then play and sing an original phrase.</p>')}${card('Fretboard challenge','<p>Pick a root, locate each occurrence, then identify the third, fifth and seventh. Play the notes horizontally and across strings.</p>')}</div>`;
 }else if(toolTab==='record'){
  body=`<div class="tool-grid"><section class="card tool-card"><div class="card-head"><div><h3>Reference tuner</h3><p>Standard tuning, low to high</p></div></div><div class="tool-options">${[40,45,50,55,59,64].map((n,i)=>`<button class="btn secondary" data-tone="${n}">${['E2','A2','D3','G3','B3','E4'][i]}</button>`).join('')}</div><div class="info-box">Tap a string to hear a reference pitch, then match it by ear. This is a pitch reference, not an automatic microphone tuner.</div></section>
 <section class="card tool-card"><div class="card-head"><div><h3>Record and listen</h3><p>Compare today's playing to yesterday's.</p></div></div><div id="recordStatus" class="${recording?'recording':'tool-caption'}">${recording?'● Recording locally…':'Microphone recording stays on this device.'}</div><button class="btn" data-action="record-toggle">${recording?'■ Stop recording':'● Start recording'}</button>${recordURL?`<audio controls src="${esc(recordURL)}" style="width:100%"></audio><button class="btn secondary" data-action="record-download">Download recording</button>`:''}<div class="info-box">Listen for tone, timing, tension, balance and expression. Save observations in your journal. Audio is not uploaded to GitHub; download it to keep it.</div></section></div>`;
 }else{
 const prompt=emotionPrompts[emotionIndex%emotionPrompts.length];
 body=`<div class="grid wide"><section class="hero"><div><div class="eyebrow">FIVE-MINUTE EXPRESSION CHALLENGE</div><h2>${prompt}</h2><p>Choose three notes. Keep the pitches unchanged and communicate this feeling using only timing, tone, dynamics and silence.</p><div class="row"><button class="btn" data-action="emotion-next">New emotion</button><button class="btn" data-exercise="Expression: ${prompt}">Practice</button></div></div></section>${card('Listen for the difference',`<ul class="bullet"><li>Attack and note length</li><li>Rhythmic placement and silence</li><li>Vibrato and articulation</li><li>Warm and bright timbre</li><li>Dynamics and voice balance</li></ul><a href="#tools/record" class="btn secondary">Record a take</a>`)}</div>`;
 }
 return head('Practice lab','Your practice tools','Tools for your current '+activeGenre()+' path. Record what you learned.')+`<div class="tabs">${toolTabs()}</div>${body}`;
}
function bluesBarMarkup(){return blues.progression.map(([n,quality],i)=>`<button class="btn small secondary blues-bar" disabled aria-label="Bar ${i+1}: ${noteNames[(blues.root+n)%12]}${quality}">${i+1} · ${noteNames[(blues.root+n)%12]}${quality}</button>`).join('')}
function renderReviews(){
 const all=activeReviews().sort((a,b)=>a.due.localeCompare(b.due)),show=reviewFilter==='due'?all.filter(r=>r.due<=today()):all;
 return head('Spaced repetition','Review queue','Recall first. Then decide how confidently you can apply each skill.')+
 `<div class="grid three">${[['Due now',dueReviews().length],['Scheduled',all.filter(r=>r.due>today()).length],['Total reviews',all.length]].map(([n,v])=>`<div class="card metric"><div class="label">${n}</div><div class="big">${v}</div></div>`).join('')}</div><div class="filters section"><button class="btn small ${reviewFilter==='due'?'':'secondary'}" data-review-filter="due">Due</button><button class="btn small ${reviewFilter==='all'?'':'secondary'}" data-review-filter="all">All scheduled</button><a href="#roadmap/${currentLevel().id}" class="btn small secondary">Add skills from roadmap</a></div>
 <div class="card">${show.length?show.map(r=>{const t=allTasks.find(t=>t.id===r.id);return `<div class="exercise"><div class="row spread"><strong>${esc(t?.text||r.id)}</strong><span class="tag">${r.due<=today()?'Due':'Due '+esc(r.due)}</span></div><p class="muted">${esc(levelLabel(levels[(t?.level||1)-1]))} · recall from memory, play it, then vary it.</p><details><summary>Review guidance</summary><p>Play the skill without looking. Identify one mistake. Repeat slowly, then apply it in an unfamiliar context.</p>${skillResourceLinks(r.id,"review")}</details><div class="row"><button class="btn secondary" data-review-again="${esc(r.id)}">Again · tomorrow</button><button class="btn" data-review-good="${esc(r.id)}">Good · schedule next</button></div></div>`}).join(''):'<div class="empty">Nothing due. Check off a skill or use ＋ Review in the roadmap to schedule its next review.</div>'}</div><div class="info-box section">Good reviews advance through 1, 3, 7, 14 and 30-day intervals. Again resets to one day. Scheduling is a flexible learning aid, not a medical or scientific prescription.</div>`;
}
function openDialog(title,body){const d=$('#dialog');d.innerHTML=`<div class="dialog-head"><h2>${esc(title)}</h2><button data-action="close-dialog" aria-label="Close dialog">✕</button></div>${body}`;if(!d.open)d.showModal()}
function logDialog(defaults={}){
 const id=defaults.id||'',entry=id?sessions().find(x=>x.id===id)||defaults:defaults;
 openDialog(id?'Edit practice session':'Log practice session',`<form id="logForm" class="stack" data-id="${esc(id)}"><div class="form-grid"><label class="field">Date<input name="date" type="date" required value="${esc(entry.date||today())}"></label><label class="field">Minutes<input name="minutes" type="number" min="1" max="720" required value="${esc(entry.minutes||todayRoutine().minutes)}"></label><label class="field">Focus<select name="style">${[...new Set([activeGenre(),...(entry.style?[entry.style]:[])])].map(s=>`<option ${(entry.style||activeGenre())===s?'selected':''}>${esc(s)}</option>`).join('')}</select></label><label class="field">Level<select name="level">${[...(entry.level&& !levels.some(l=>l.key===String(entry.level))?[`<option value="${esc(entry.level)}" selected>Earlier course · ${esc(entry.level)}</option>`]:[]),...levels.filter(l=>l.genre===activeGenre()||l.key===String(entry.level)).map(l=>`<option value="${l.key}" ${String(entry.level||currentLevel().key)===l.key?'selected':''}>${esc(levelLabel(l))} · ${esc(l.name)}</option>`)].join('')}</select></label></div>
 <label class="field">Today's objective<input name="objective" placeholder="What are you deliberately improving?" value="${esc(entry.objective||'')}"></label><label class="field">Techniques, theory, songs & ear training<textarea name="activities" placeholder="What did you practice?">${esc(entry.activities||'')}</textarea></label><div class="form-grid"><label class="field">Highest comfortable tempo (BPM)<input type="number" min="20" max="350" name="tempo" value="${esc(entry.tempo||'')}" placeholder="Optional"></label><label class="field">Self-assessment (1–5)<select name="rating">${[1,2,3,4,5].map(n=>`<option ${Number(entry.rating||3)===n?'selected':''}>${n}</option>`).join('')}</select></label></div><label class="field">What improved?<textarea name="improved">${esc(entry.improved||'')}</textarea></label><label class="field">Mistakes and causes<textarea name="mistakes">${esc(entry.mistakes||'')}</textarea></label><label class="field">Next practice objective<textarea name="next">${esc(entry.next||'')}</textarea></label><label class="field">Recording reference (optional)<input name="recording" value="${esc(entry.recording||'')}" placeholder="Local filename or note (not uploaded)"></label><button class="btn" type="submit">Save practice session</button></form>`);
}
function renderJournal(){
 const entries=sessions();
 return head('Practice journal','Your practice history','Track the work, not just the hours. Compare recordings and look for the next bottleneck.','<button class="btn" data-action="log">＋ Log practice</button>')+
 `<div class="grid three">${[['Logged sessions',entries.length],['Total practice',formatMin(entries.reduce((a,b)=>a+b.minutes,0))],['Average session',entries.length?Math.round(entries.reduce((a,b)=>a+b.minutes,0)/entries.length)+'m':'—']].map(([n,v])=>`<div class="card metric"><div class="label">${n}</div><div class="big">${v}</div></div>`).join('')}</div>
 <div class="card section"><div class="card-head"><h3>Sessions</h3><span class="muted">${entries.length} total</span></div>${entries.length?entries.map(e=>`<article class="log-row"><div class="log-date">${esc(formatDate(e.date))}<div class="muted">${esc(e.date.slice(0,4))}</div></div><div class="log-content"><div class="row"><strong>${esc(e.objective||e.style+' practice')}</strong>${tag(e.style)}</div><p>${esc(levels.some(l=>l.key===String(e.level))?levelLabel(levels.find(l=>l.key===String(e.level))):'Earlier course · '+e.level)} · Rating ${esc(e.rating)}/5 ${e.tempo?' · '+esc(e.tempo)+' BPM':''}</p>${e.activities?`<p>${esc(e.activities)}</p>`:''}${e.improved?`<p><b>Improved:</b> ${esc(e.improved)}</p>`:''}${e.mistakes?`<p><b>Mistakes:</b> ${esc(e.mistakes)}</p>`:''}${e.next?`<p><b>Next:</b> ${esc(e.next)}</p>`:''}${e.recording?`<p><b>Recording:</b> ${esc(e.recording)}</p>`:''}<div class="row" style="margin-top:7px"><button class="btn small secondary" data-log-edit="${esc(e.id)}">Edit</button><button class="btn small danger" data-log-delete="${esc(e.id)}">Remove</button></div></div><div class="log-minutes">${e.minutes}m</div></article>`).join(''):'<div class="empty">Your first practice session will appear here. Start a timer or log minutes manually.</div>'}</div>
 <div class="card section"><h3>Review your progress</h3><p class="muted">Compare recordings after 30, 90 and 180 days. Track accuracy, comfortable BPM, chord changes, ear-training accuracy, continuous improvisation, compositions and completed songs.</p><a class="btn secondary" style="margin-top:12px" href="#roadmap/${currentLevel().id}/assessment">Weekly self-evaluation →</a></div>`;
}
function masters(){
 const studies=[
 ['Kurt Cobain','Grunge phrasing & dynamics','Listen to the quiet verse and contrast in the chorus. Sing cleanly in your own key; let guitar create the intensity.','https://www.fender.com/articles/songs/learn-nirvana-songs-on-guitar','sg-about'],
 ['Stephen Fitzpatrick (Her’s)','Dream-pop melody','Learn a simple chord version first and maintain the long melodic notes as the chords change.','https://www.youtube.com/watch?v=vW7VKXyGce0','sg-what'],
 ['Mac DeMarco','Relaxed delivery & groove','Use a steady groove, leave space and keep the voice clear. Choose a lower key when a melody is too high.','https://www.youtube.com/watch?v=vY3IPiZlZCM','sg-freak']
 ];
 return `<section class="section"><h2>Three artists to study</h2><div class="grid two section">${studies.map(([who,topic,how,url,id])=>card(who,`<div class="eyebrow">${topic}</div><p class="assignment">${how}</p><div class="row">${external('Technique lesson ↗',url)}<button class="btn small secondary" data-song="${id}">${esc(songLookup.get(id).title)}</button></div>`)).join('')}</div></section>`;
}
function renderGuide(){
 const weekly=todayWeek();
 return head('Learn efficiently','The learning system','Evidence-informed practice, applied to your own schedule.')+masters()+voiceGuide()+
 `<div class="grid two">${card('How to learn faster',methods.map(([name,body])=>`<div class="exercise"><strong>${esc(name)}</strong><p>${esc(body)}</p></div>`).join(''))}
 <div class="stack">${card('Deliberate practice loop',`<div class="steps">${['Attempt the skill','Identify the specific problem','Isolate the movement','Reduce speed or complexity','Repeat accurately and comfortably','Apply in actual music','Test the following day'].map((s,i)=>`<div class="step"><span class="step-num">${i+1}</span><span>${s}</span></div>`).join('')}</div><div class="info-box section">Tempo rule: find a comfortable speed; repeat cleanly several times; increase 2–5 BPM; reduce if control deteriorates; retest next day.</div>`)}${card('Retention and transfer','<p>Acquisition: learn the technique. Retention: perform it tomorrow without help. Transfer: use it in another key, context or original idea.</p><p style="margin-top:10px">Daily expression: choose three notes. Communicate a different emotion without changing pitches.</p><a class="btn secondary" href="#tools/emotion" style="margin-top:12px">Expression lab</a>')}${card('Research and reading',`<div class="resource-list">${sources.map(r=>external(r.name,r.url)).join('')}</div><p style="margin-top:10px" class="muted">Spacing and retrieval are well-supported learning principles. Practice timing, tempos and advancement thresholds in this roadmap are recommended estimates rather than validated guitar exam standards.</p>`)}</div></div>
 <div class="grid two section">${card(activeGenre()+' nine-hour week',`<div class="scroll-table"><table><thead><tr><th>Day</th><th>Focus</th><th>Minutes</th></tr></thead><tbody>${weekly.map(w=>`<tr><td>${w.day}</td><td>${w.focus}</td><td>${w.minutes}</td></tr>`).join('')}</tbody></table></div>`)}
 ${card('Weekly practice allocation',allocation.map(([n,m])=>`<div class="exercise"><div class="row spread"><strong>${esc(n)}</strong><span class="muted">${formatMin(m)}</span></div>${bar(pct(m,540))}</div>`).join(''))}</div>
 ${sourceGuide()}${firstPlan()}
 <div class="card section"><h2>Artist study by level</h2><div class="grid two" style="margin-top:14px">${skillTree.map(([n,...items])=>`<div><h3>${esc(n)}</h3><ul class="bullet">${items.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`).join('')}</div></div>
 <div class="grid two section">${card('First two years','<p>Use your nylon guitar, a pick, a tuner and a recorder. Keep nylon strings on the classical guitar. Split long days into two blocks with a break; use most extra time for guitar, listening and writing, not prolonged singing.</p>')}${card('Switching to electric','<p>Start Level 6 when you have an electric guitar and a clean amp or headphone setup. Revisit familiar songs with lighter pressure and two-hand muting before increasing gain. Never try to outsing the amp.</p>')}</div>`;
}
function renderSettings(){
 return head('Data & preferences','Settings','Keep your progress on this device and sync encrypted data to your own GitHub repository.')+
 `<div class="grid wide"><section class="card"><div class="card-head"><div><h3>GitHub sync</h3><p class="muted">Your progress is stored in data/progress.enc.json on the chosen branch.</p></div><span class="tag">${creds?'Connected':'Local only'}</span></div><div class="info-box">GitHub Pages is public. The app encrypts synced progress in your browser using AES-256-GCM and PBKDF2-SHA256. Your token and encryption passphrase stay in memory and must be re-entered after a reload. Local device storage is not encrypted.</div>
 ${creds?`<div class="stack section"><p><strong>${esc(creds.repo)}</strong> · ${esc(creds.branch)}</p><button class="btn" data-action="sync-now">Sync now</button><button class="btn secondary" data-action="disconnect">Disconnect on this device</button></div>`:`<form id="syncForm" class="stack section"><div class="form-grid"><label class="field">Repository<input name="repo" required value="mhdkarimi2002/guitar-mastery" autocomplete="off"></label><label class="field">Branch<input name="branch" required value="main" autocomplete="off"></label></div><label class="field">Fine-grained GitHub token<input name="token" type="password" required autocomplete="off" placeholder="Contents: Read and write for this one repository"></label><label class="field">Encryption passphrase (12+ characters)<input name="password" type="password" minlength="12" required autocomplete="off" placeholder="Use a strong unique passphrase"></label><button class="btn" type="submit">Connect and sync</button></form>`}
 <p id="syncFeedback" class="status-label" aria-live="polite" style="margin-top:12px">${esc(syncLabel)}</p><div class="section"><h3>One-time setup</h3><ol class="bullet"><li>Open ${external('GitHub fine-grained tokens','https://github.com/settings/personal-access-tokens/new')}.</li><li>Select only your guitar-mastery repository; grant Contents read and write. Set an expiration.</li><li>Enter the token and a strong unique encryption passphrase above.</li><li>On another device, use a fresh scoped token and the same passphrase. The app merges data before writing.</li></ol><p class="muted">Use the same passphrase across devices. Losing it means encrypted remote progress cannot be recovered. Anyone can see ciphertext and commit times in a public repo. Never commit tokens or passwords.</p></div></section>
 <div class="stack"><section class="card"><h3>Backup and restore</h3><p style="margin-top:8px">Export an encrypted backup or merge a previously saved backup. Keep your passphrase safe.</p><div class="stack section"><button class="btn secondary" data-action="export-backup">Export encrypted backup</button><button class="btn secondary" data-action="import-backup">Import encrypted backup</button></div></section><section class="card"><h3>Appearance</h3><div class="row section"><button class="btn secondary" data-action="theme-light">Daylight</button><button class="btn secondary" data-action="theme-dark">After hours</button></div></section><section class="card"><h3>Repository</h3><p style="margin-top:8px">Static website in /docs. Personal data is stored outside the published folder.</p><div class="resource-list section">${external('GitHub repository','https://github.com/mhdkarimi2002/guitar-mastery')}${external('GitHub Pages setup','https://github.com/mhdkarimi2002/guitar-mastery/settings/pages')}</div></section></div></div>`;
}
let renderedGenre;
function render(){
 const genre=activeGenre();if(genre!==renderedGenre){earQuestion=null;fretMode=genre==='Blues'?'Minor pentatonic':'Major';if(genre!=='Blues')blues.stop();renderedGenre=genre;}
 navigation();const pages={chordbook:renderChordBook,today:renderToday,roadmap:renderRoadmap,repertoire:renderRepertoire,tools:renderTools,reviews:renderReviews,journal:renderJournal,guide:renderGuide,settings:renderSettings};
 try{$('#main').innerHTML=pages[page]();if(page==='tools'&&toolTab==='practice')updateTimer();updateSync();}
 catch(e){console.error(e);$('#main').textContent='Unable to display this page: '+e.message;}
}
function route(){
 const [raw,sub,tab]=location.hash.slice(1).split('/');
 const next=navs.flatMap(x=>x[1]).some(x=>x[0]===raw)?raw:'today';
 if(next!=='tools'||sub&&sub!=='practice'){metro.stop();blues.stop()}
 page=next;
 if(page==='chordbook')bookLevel=sub==='0'?0:levels.find(l=>String(l.id)===sub)?.id||currentLevel().id;
 if(page==='roadmap'){levelId=Number.isInteger(Number(sub))&&Number(sub)>=1&&Number(sub)<=levels.length?Number(sub):0;levelTab=['skills','chords','exercises','songs','expression','projects','assessment','resources'].includes(tab)?tab:'skills';skillFilter=''}
 if(page==='tools')toolTab=['practice','ear','fretboard','record','emotion'].includes(sub)?sub:'practice';
 $('#sidebar').classList.remove('open');render();window.scrollTo({top:0,behavior:'instant'});
}
function go(path){const next='#'+path;if(location.hash===next){route()}else location.hash=next}
function addReview(id){const old=getRecord(state,'reviews',id,null);if(!old){write('reviews',id,scheduleReview(null,true));toast('Added to review queue for tomorrow.')}else toast('Next review: '+old.due);render()}
function theme(value){document.documentElement.dataset.theme=value;try{localStorage.setItem('stillnote-cafe-theme',value)}catch{}}
try{theme(localStorage.getItem('stillnote-cafe-theme')||'dark')}catch{}
$('#menu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
$('#theme').addEventListener('click',()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
$('#syncSide').addEventListener('click',()=>go('settings'));
$('#dialog').addEventListener('close',()=>{const player=$('#song-video-player');if(player)player.innerHTML=''});
function download(data,name,type){const url=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
document.addEventListener('click',async e=>{
 const el=e.target.closest('button[data-action],button[data-song],button[data-review-add],button[data-skillfilter],button[data-leveltab],button[data-exercise],button[data-timer-preset],button[data-metro-bpm],button[data-ear-mode],button[data-ear-answer],button[data-fret-note],button[data-fret-answer],button[data-tone],button[data-review-filter],button[data-review-again],button[data-review-good],button[data-log-edit],button[data-log-delete],[data-go]');if(!el)return;
 const d=el.dataset;
 try{
 if(d.go){go(d.go);return}
 if(d.song){songDialog(d.song);return}
 if(d.reviewAdd){if(taskLocked(d.reviewAdd)){denyLocked();return}addReview(d.reviewAdd);return}
 if(d.skillfilter!==undefined){skillFilter=d.skillfilter;render();return}
 if(d.leveltab){go('roadmap/'+levelId+'/'+d.leveltab);return}
 if(d.exercise){if($('#dialog').open)$('#dialog').close();setTimer(d.exercise.startsWith('Expression:')?5:10,d.exercise);go('tools/practice');return}
 if(d.timerPreset!==undefined){const m=Number(d.timerPreset);setTimer(m,m===10||m===25?'Focused practice':'');render();return}
 if(d.metroBpm){metro.bpm=Number(d.metroBpm);render();return}
 if(d.earMode){earMode=d.earMode;newEar();render();return}
 if(d.earAnswer){earAnswer(d.earAnswer);return}
 if(d.fretNote){await note(Number(d.fretNote));return}
 if(d.fretAnswer){const correct=noteNames[(fretStrings[fretQuiz.string]+fretQuiz.fret)%12];fretAnswer=(d.fretAnswer===correct?'Correct! ':'Not quite. ')+'Answer: '+correct;write('ear','fret-'+crypto.randomUUID(),{mode:'fretboard',correct:d.fretAnswer===correct,date:today()});render();return}
 if(d.tone){await note(Number(d.tone),1.7,0,.12,'triangle');return}
 if(d.reviewFilter){reviewFilter=d.reviewFilter;render();return}
 if(d.reviewGood||d.reviewAgain){const id=d.reviewGood||d.reviewAgain;if(taskLocked(id)){denyLocked();return}write('reviews',id,scheduleReview(getRecord(state,'reviews',id,null),!!d.reviewGood));toast('Review rescheduled.');render();return}
 if(d.logEdit){logDialog({id:d.logEdit});return}
 if(d.logDelete){openDialog('Remove this session?',`<p>It will be removed from your journal and synced as a deletion marker.</p><div class="row section"><button class="btn danger" data-action="confirm-delete" data-id="${esc(d.logDelete)}">Remove session</button><button class="btn secondary" data-action="close-dialog">Cancel</button></div>`);return}
 switch(d.action){
  case 'favorite':write('settings','club-pick-'+d.id,!favorite(d.id));render();break;
  case 'hear-chord':{
   const voicing=chords.find(c=>c.id===d.shape);
   if(voicing)await Promise.all(voicing.midi.map((pitch,i)=>note(pitch,1.25,i*(d.speed==='1' ? .32 : .025),.04)));
   break;
  }
  case 'log':logDialog();break;
  case 'pick-week':{
   const i=Number(d.week);if(!lessons[i])return;
   const y=Math.max(80,el.closest('.workshop').getBoundingClientRect().top);
   write('settings','voice-week',i);render();
   window.scrollBy(0,$('.workshop').getBoundingClientRect().top-y);break;
  }
  case 'week-timer':case 'start-today':{
   const l=d.action==='week-timer'?levels[0]:currentLevel();
   setTimer(todayRoutine().minutes);timer.guidance=cues(l);
   timer.session=l.id===1?'Week '+(weekIndex()+1)+' · '+lessons[weekIndex()].title:l.name;
   timer.level=l.key;go('tools/practice');break;
  }
  case 'timer-toggle':startTimer();break;
  case 'timer-next':nextTimer();break;
  case 'timer-reset':{const {guidance,session,level}=timer;setTimer(timer.minutes,timer.activity);Object.assign(timer,{guidance,session,level});render();break}
  case 'timer-log':{pauseTimer();const m=Math.round(timer.elapsed/60);logDialog({minutes:Math.max(1,m),level:timer.level,objective:timer.activity||timer.session||'Guided practice'});updateTimer();break}
  case 'metro-toggle':if(metro.running)metro.stop();else{blues.stop();await metro.start()}render();break;
  case 'blues-toggle':if(activeGenre()!=='Blues'){denyLocked();break}if(blues.running)blues.stop();else{metro.stop();await blues.start()}render();break;
  case 'ear-play':await playEar();break;
  case 'ear-new':newEar();render();break;
  case 'fret-new':fretNew();render();break;
  case 'play-scale':{for(const [i,n] of scalePatterns[fretMode].entries())await note(60+fretRoot+n,.32,i*.4);break}
  case 'emotion-next':emotionIndex=(emotionIndex+1)%emotionPrompts.length;render();break;
  case 'record-toggle':{
   if(recording){recorded=await recording.stop();recording=null;if(recordURL)URL.revokeObjectURL(recordURL);recordURL=URL.createObjectURL(recorded);render()}
   else{recording=await micRecorder();render()}
   break;
  }
  case 'record-download':if(recorded)download(recorded,'stillnote-'+today()+ (recorded.type.includes('mp4')?'.m4a':recorded.type.includes('ogg')?'.ogg':'.webm'));break;
  case 'load-song-video':{
   const match=Object.values(songMedia).flatMap(m=>[m.recording,...m.lessons]).find(v=>v.id===d.videoId);
   const player=$('#song-video-player');
   if(match&&player&&/^[A-Za-z0-9_-]{11}$/.test(match.id)){
    player.innerHTML=`<div class="row spread song-now-playing"><strong>${esc(match.title)}</strong>${external('Open on YouTube ↗',match.url)}</div><iframe title="${esc(match.title)}" src="https://www.youtube-nocookie.com/embed/${match.id}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    player.scrollIntoView({behavior:'smooth',block:'nearest'});
   }
   break;
  }
  case 'close-dialog':$('#dialog').close();break;
  case 'confirm-delete':write('sessions',d.id,null);$('#dialog').close();render();toast('Session removed.');break;
  case 'sync-now':await runSync();break;
  case 'disconnect':creds=null;clearTimeout(syncTimeout);syncLabel='Saved on device';syncClass='';lastSync='';render();toast('Disconnected. Local progress retained.');break;
  case 'theme-light':theme('light');break;
  case 'theme-dark':theme('dark');break;
  case 'export-backup':openDialog('Export encrypted backup','<form id="exportForm" class="stack"><p>Use a strong passphrase. You will need it to restore this file.</p><label class="field">Passphrase<input type="password" name="password" minlength="12" required autocomplete="off"></label><button class="btn" type="submit">Encrypt and download</button></form>');break;
  case 'import-backup':openDialog('Restore encrypted backup','<form id="importForm" class="stack"><p>Existing data is merged by the most recent record, rather than replaced.</p><label class="field">Encrypted JSON backup<input type="file" name="file" accept=".json,application/json" required></label><label class="field">Passphrase<input type="password" name="password" minlength="12" required autocomplete="off"></label><button class="btn" type="submit">Decrypt and merge</button></form>');break;
 }
 }catch(err){console.error(err);toast(err.message||'Action could not be completed.')}
});
document.addEventListener('change',e=>{
 const el=e.target,d=el.dataset;
 if(d.check){
  if(taskLocked(d.check)){denyLocked();render();return}
  write('checks',d.check,el.checked);
  if(el.checked&&allSkills.some(s=>s.id===d.check)&&!getRecord(state,'reviews',d.check,null))write('reviews',d.check,scheduleReview(null,true));
  render();$('[data-check="'+CSS.escape(d.check)+'"]')?.focus({preventScroll:true});return
 }
 if(d.songStage){
  if(songLocked(songLookup.get(d.songStage))){denyLocked();render();return}
  const s=songState(d.songStage);
  if(el.value==='mastered'&&s.criteria?.length!==songCriteria.length){render();songDialog(d.songStage);$('#songForm select[name=stage]').value='mastered';toast('Complete the performance checklist to master this song.');return}
  write('songs',d.songStage,{...s,stage:el.value});render();return
 }
 if(el.id==='songFilter'){songFilter=el.value;render()}
 if(el.id==='metroBeats'){metro.beats=Number(el.value);render()}
 if(el.id==='metroSub')metro.sub=Number(el.value);
 if(el.id==='bluesFeel'){blues.stop();blues.feel=el.value;render()}
 if(el.id==='bluesForm'||el.id==='bluesKey'){blues.stop();if(el.id==='bluesForm')blues.form=el.value;else blues.root=Number(el.value);render();$('#bluesBars').innerHTML=bluesBarMarkup()}
 if(el.id==='fretRoot'){fretRoot=Number(el.value);render()}
 if(el.id==='fretMode'){fretMode=el.value;if(fretMode==='Quiz')fretNew();render()}
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='roadSearch'){roadSearch=el.value;$('#searchResults').innerHTML=searchResults()}
 if(el.id==='songSearch'){songSearch=el.value;const songs=filteredSongs();$('#repertoireList').innerHTML=songs.map(songrow).join('')||'<div class="empty">No matching pieces.</div>'}
 if(el.id==='metroBpm'){metro.bpm=Number(el.value);$('#bpmVal').textContent=metro.bpm}
 if(el.id==='bluesTempo'){blues.bpm=Number(el.value);$('#bluesBpmVal').textContent=blues.bpm+' BPM'}
 if(el.name==='score'&&el.form?.id==='scoreForm'){el.parentElement.querySelector('output').textContent=el.value;$('#scoreSum').textContent=$$('input[name=score]',el.form).reduce((a,b)=>a+Number(b.value),0)+'/50'}
});
document.addEventListener('submit',async e=>{
 const form=e.target;if(!['logForm','songForm','scoreForm','syncForm','exportForm','importForm'].includes(form.id))return;e.preventDefault();
 const data=new FormData(form),btn=form.querySelector('button[type=submit]');btn.disabled=true;
 try{
  if(form.id==='logForm'){
   const entry=Object.fromEntries(data);entry.minutes=Number(entry.minutes);entry.level=String(entry.level);entry.rating=Number(entry.rating);entry.tempo=Number(entry.tempo)||null;
   if(!entry.date||entry.minutes<1||entry.minutes>720)throw Error('Use a valid date and duration.');
   write('sessions',form.dataset.id||crypto.randomUUID(),entry);$('#dialog').close();render();toast('Practice logged.');
  }else if(form.id==='songForm'){
   if(songLocked(songLookup.get(form.dataset.id)))throw Error('This genre is not unlocked yet.');
   const criteria=data.getAll('criteria').map(Number),stage=data.get('stage');
   if(stage==='mastered'&&criteria.length!==songCriteria.length)throw Error('Complete all performance criteria before marking mastered.');
   write('songs',form.dataset.id,{stage,criteria,notes:data.get('notes')});$('#dialog').close();render();toast('Song progress saved.');
  }else if(form.id==='scoreForm'){
   if(lockedLevel(levels[levelId-1]))throw Error('This genre is not unlocked yet.');
   write('scores',levels[levelId-1].key,{values:data.getAll('score').map(Number),feedback:data.get('feedback'),notes:data.get('notes'),date:today()});render();toast('Assessment saved.');
  }else if(form.id==='syncForm'){
   if(!crypto.subtle)throw Error('Encrypted sync requires HTTPS.');
   creds={repo:String(data.get('repo')).trim(),branch:String(data.get('branch')).trim(),token:String(data.get('token')).trim(),password:String(data.get('password'))};
   if(!/^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/.test(creds.repo)||creds.password.length<12){creds=null;throw Error('Enter a valid repository and a passphrase of 12+ characters.')}
   form.reset();await runSync();
   if(syncClass==='error'){creds=null;render()}else render();
  }else if(form.id==='exportForm'){
   const backup=await encryptState(state,String(data.get('password')));download(JSON.stringify(backup,null,2),'stillnote-backup-'+today()+'.json','application/json');$('#dialog').close();toast('Encrypted backup downloaded.');
  }else if(form.id==='importForm'){
   const file=data.get('file');if(!file||file.size>5_000_000)throw Error('Please select a valid backup under 5 MB.');
   const imported=await decryptState(JSON.parse(await file.text()),String(data.get('password')));
   state=mergeStates(state,imported);persist();scheduleSync();$('#dialog').close();render();toast('Backup merged.');
  }
 }catch(err){toast(err.message||'Unable to complete action.')}finally{btn.disabled=false}
});
window.addEventListener('hashchange',route);
window.addEventListener('storage',e=>{if(e.key===STORAGE_KEY&&e.newValue){try{state=mergeStates(state,validateState(JSON.parse(e.newValue)));if(!$('#dialog').open&&page!=='tools')render()}catch{}}});
window.addEventListener('online',()=>{if(creds)runSync()});
window.addEventListener('pagehide',()=>{metro.stop();blues.stop();if(recording)recording.stop().catch(()=>{});});
route();

