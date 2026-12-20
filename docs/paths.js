import {studies} from './teaching.js';
import {routines} from './curriculum.js';
import {getRecord} from './state.js';
import {repertoire} from './repertoire.js';
import {course} from './course.js';
import {resourcesForSkill} from './skill-resources.js';
export {methods,sources,emotionPrompts,routines,scoreNames,songCriteria} from './curriculum.js';
export const weekly=['Right hand and pulse','Fretboard and listening','Technique and repertoire','Bass independence','Melody and tone','Transcription and composition','Record, review and retest'].map((focus,i)=>({focus,day:['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'][i],minutes:[45,45,120,45,45,120,120][i],style:'Fingerstyle'}));
export const phaseWeek=()=>weekly;
// The allocation always matches the actual guided timer.
const minutes=new Map();
for(const day of weekly)for(const [topic,duration] of routines[day.minutes]){
 const key=topic==='Repertoire review'?'Repertoire':topic;
 minutes.set(key,(minutes.get(key)||0)+duration);
}
export const allocation=[...minutes];
export const phaseWeeks=()=>[
 ['Tune E A D G B E. Rest the guitar on a stable support. Play strings 6, 3, 2, 1 with thumb (p), index (i), middle (m), ring (a).','Find open G, B and high E on the staff. Sing the first string and check your pitch.','Nothing Else Matters · listen and learn just the open strings.','Repeat six plucks softly, then strongly.'],
 ['Alternate i and m on one string at 50 BPM. Try free stroke and rest stroke.','Clap an unfamiliar bar. Join the open-string Nocturne duet, counting through each rest.','Loop the six opening notes four times without a gap.','Change one treble note to create your own answer.'],
 ['Form Em and Am. Play each string separately. Switch the bass from string six to five.','Spell both chords. Clap quarter notes then eighth notes.','Read B, C and D on string two and E, F and G on string one. Start two bars of Sor only when the notes feel familiar.','Write four bars using Em and Am.'],
 ['Learn D and G. Isolate the bass switch between strings four and six.','Find fifths by ear. Name the notes on string five through fret five.','Everybody Hurts · play only the bass, then add the upper notes slowly.','Accent the highest note once per pattern.'],
 ['Add C and E. Alternate p with a pair of treble notes.','Compare major and minor thirds. Test ten chords by ear.','Join eight bars of the R.E.M. verse. Connect the first half of Sor.','Record a quiet phrase and a strong reply.'],
 ['Add A and Dm. Rotate all eight open shapes in pairs.','Name the natural notes on low E up to fret five. Sing three notes and find them on guitar.','Connect the rest of Sor one phrase at a time. Keep a steady pulse over joins.','Write a contrasting section for your piece.'],
 ['Play eighths at 60 BPM. Reduce thumb volume without changing its rhythm.','Name the notes of each chord and test major vs minor over 20 trials.','Record the two song passages and the complete Sor study. Isolate the first weak join.','Finish a four-bar idea with a clear ending. Extend it only if comfortable.'],
 ['Sample the level test. Repeat a week or stay here until the music feels easy.','Recall open chords, natural notes and interval sounds without hints.','Record all three assignments from memory again on a different day.','Play your original in one take and name one improvement.']];
export const levels=course.map((l,i)=>{
 const id=i+1,genre='Fingerstyle',study=studies[i];
 const groups=l.groups.map(g=>({...g,tasks:[...g.tasks]}));
 for(const [g,k] of [[0,'scale'],[0,'together'],[1,'read'],[2,'echo']]){
  groups[g].tasks.push({id:'nylon-'+id+'-'+k,text:study[k]});
 }
 const tests=[...l.tests,study.check,
  'Tap one bar of pulse. Read a fresh example without a restart, staying in time through the last note.',
  'Echo the rhythm and pitches of two new examples by ear. Play them before viewing the answer.',
  'Play with a recorded or live partner. Finish in time and identify one adjustment you made.'];
 const songs=l.ids.map(key=>({...repertoire[key],level:id,rank:id,genre}));
 const exercises=l.exercises.map((e,j)=>({...e,id:l.key+'-drill'+j}));
 exercises.push({name:'Scale to phrase · Level '+id,id:'nylon-drill-'+id,target:'Two unbroken passes',how:study.scale+' '+study.apply});
 const tasks=(items,type)=>items.map((text,j)=>({text,id:l.key+'-'+type+(type==='test'&&l.revisedTests.includes(j)?'-revision-':'')+j}));
 const links=groups.flatMap(g=>g.tasks.flatMap(t=>resourcesForSkill(t.id)));
 const resources=[...new Map(links.map(r=>[r.url,{name:r.title,url:r.url}])).values()];
 return {...l,groups,study,tests,id,genre,genreIndex:1,rank:id,hours:'Nylon',summary:l.goal,exercises,songs,resources,projectTasks:tasks(l.projects,'project'),testTasks:tasks(tests,'test')};
});
export const genres=[{name:'Fingerstyle',levels}];
export const skillTree=levels.map(l=>[l.name,...l.mentors]);
export const allSongs=levels.flatMap(l=>l.songs);
export const allSkills=levels.flatMap(l=>l.groups.flatMap(g=>g.tasks.map(t=>({...t,group:g.name,level:l.id,genre:l.genre}))));
export const allTasks=levels.flatMap(l=>[...l.groups.flatMap(g=>g.tasks),...l.projectTasks,...l.testTasks,...l.exercises.map(e=>({id:e.id,text:e.name}))].map(t=>({...t,level:l.id,genre:l.genre})));
export const levelLabel=l=>l?l.genre+' · Level '+l.rank:'Unknown level';
export const taskLookup=new Map(allTasks.map(t=>[t.id,t]));
export const songLookup=new Map(allSongs.map(s=>[s.id,s]));
export function getCurrentLevel(isReady){return levels.find(l=>!isReady(l))||levels[levels.length-1]}
export function isPhaseUnlocked(genre,isReady){const index=genres.findIndex(g=>g.name===genre);return index>=0&&genres.slice(0,index).every(g=>g.levels.every(isReady))}

export function isLevelReady(l,state){
 const rating=getRecord(state,'scores',l.key,null);
 const checked=t=>getRecord(state,'checks',t.id,false)===true;
 return !!rating?.values&&rating.values.length===10&&rating.values.every(v=>Number.isFinite(v)&&v>=3&&v<=5)&&rating.values.reduce((a,b)=>a+b,0)>=40&&l.testTasks.every(checked)&&l.songs.every(s=>s.optional||getRecord(state,'songs',s.id,{}).stage==='mastered')&&l.groups.flatMap(g=>g.tasks).every(checked);
}
