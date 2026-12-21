import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyState,writeRecord,mergeStates,weekDates,scheduleReview,encryptState,decryptState,syncWithGitHub} from '../docs/state.js';
import {levels,genres,allSongs,allSkills,allTasks,weekly,routines,phaseWeek,isPhaseUnlocked,getCurrentLevel,isLevelReady} from '../docs/paths.js';
import {BluesTrack} from '../docs/audio.js';
test('curriculum completeness and stable unique IDs',()=>{
 assert.equal(levels.length,8);assert.equal(allSongs.length,32);
 assert.ok(levels.every(l=>l.songs.length>=3));
 for(const key of ['id','title']) assert.equal(new Set(allSongs.map(s=>s[key])).size,allSongs.length);
 assert.equal(weekly.reduce((s,d)=>s+d.minutes,0),540);
 for(const [m,r] of Object.entries(routines))assert.equal(r.reduce((s,d)=>s+d[1],0),Number(m));
 assert.equal(new Set(allTasks.map(t=>t.id)).size,allTasks.length);
 assert.ok(allSkills.length>=150);
 assert.deepEqual(genres.map(g=>g.name),['Singer-songwriter']);
 assert.ok(levels.every(l=>l.hours===(l.id<=5?'Nylon':'Electric')&&l.songs.length&&l.mentors.length&&l.exercises.length>=2));
 assert.ok(allSkills.some(t=>t.id==='voice-guitar-v1-1-g0-0'));
 assert.equal(allSongs.find(s=>s.id==='sg-about').title,'About a Girl');
 for(const g of genres){assert.equal(phaseWeek(g.name).reduce((s,w)=>s+w.minutes,0),540);assert.ok(phaseWeek(g.name).every(w=>w.style===g.name));}
 for(const l of levels){assert.ok(l.songs.every(s=>s.genre===l.genre));assert.ok(l.groups.every(g=>!['Fingerstyle','Ambient','Blues'].includes(g.name)||g.name===l.genre))}
 for(const l of levels){assert.ok(l.resources.length);assert.ok(l.exercises.length);assert.ok(l.tests.length)}
});
test('Saturday-Friday week and spaced review',()=>{
 assert.deepEqual(weekDates('2026-12-18'),['2026-12-12','2026-12-13','2026-12-14','2026-12-15','2026-12-16','2026-12-17','2026-12-18']);
 const a=scheduleReview(null,true,'2026-12-18');
 assert.equal(a.due,'2026-12-19');
 assert.equal(scheduleReview(a,true,'2026-12-19').due,'2026-12-22');
 assert.equal(scheduleReview(a,false,'2026-12-19').due,'2026-12-20');
});
test('merge different records and retain newer deletions',()=>{
 const a=emptyState(),b=emptyState();
 writeRecord(a,'checks','skill',true,1);writeRecord(b,'checks','skill',false,2);
 writeRecord(a,'sessions','a',{minutes:45},1);writeRecord(b,'sessions','b',{minutes:60},2);
 writeRecord(b,'sessions','a',null,2);
 const m=mergeStates(a,b);assert.equal(m.checks.skill.value,false);assert.equal(m.sessions.a.value,null);assert.equal(m.sessions.b.value.minutes,60);
});
test('encrypted round trip, randomized ciphertext and wrong passphrase rejection',async()=>{
 const state=emptyState();writeRecord(state,'sessions','a',{notes:'Private guitar journal',minutes:45},1);
 const secret='a-long-test-passphrase';
 const a=await encryptState(state,secret),b=await encryptState(state,secret);
 assert.notEqual(a.ciphertext,b.ciphertext);
 assert.ok(!JSON.stringify(a).includes('Private guitar journal'));
 assert.deepEqual(await decryptState(a,secret),state);
 await assert.rejects(decryptState(a,'wrong-passphrase'),/Could not decrypt/);
});
test('GitHub sync merges remote data, retries SHA conflicts, never writes unencrypted progress',async()=>{
 const local=emptyState(),remote=emptyState(),pw='test-passphrase-long';
 writeRecord(local,'checks','L1-G0-0',true,1);writeRecord(remote,'songs','L1-S0',{stage:'learning'},2);
 const encrypted=await encryptState(remote,pw);let writes=0,body;
 const fake=async(url,params={})=>{
  if(!url.includes('/contents/'))return new Response('{}',{status:200});
  if(params.method==='PUT'){
   writes++;body=JSON.parse(params.body);assert.ok(body.sha);const payload=JSON.parse(Buffer.from(body.content,'base64').toString('utf8'));assert.equal(payload.format,'stillnote-aes-gcm-v1');assert.ok(!JSON.stringify(payload).includes('L1-G0-0'));
   return new Response('{}',{status:writes===1?409:200});
  }
  return new Response(JSON.stringify({sha:'s'+writes,content:Buffer.from(JSON.stringify(encrypted)).toString('base64')}),{status:200});
 };
 const res=await syncWithGitHub({repo:'owner/repo',token:'fake-token',password:pw,getLocal:()=>local,fetcher:fake});
 assert.equal(writes,2);assert.equal(res.state.checks['L1-G0-0'].value,true);assert.equal(res.state.songs['L1-S0'].value.stage,'learning');assert.equal(body.sha,'s1');
});
test('wrong passphrase stops before PUT',async()=>{
 const encrypted=await encryptState(emptyState(),'correct-passphrase');let writes=0;
 const fake=async(url,params={})=>{if(params.method==='PUT')writes++;return new Response(JSON.stringify(url.includes('/contents/')?{sha:'abc',content:Buffer.from(JSON.stringify(encrypted)).toString('base64')}:{ }),{status:200})};
 await assert.rejects(syncWithGitHub({repo:'owner/repo',token:'fake',password:'incorrect-password',getLocal:emptyState,fetcher:fake}),/Could not decrypt/);
 assert.equal(writes,0);
});

test('phase progression uses mastery gates and preserves existing song and skill IDs',()=>{
 const s=emptyState();const ready=l=>isLevelReady(l,s);
 function pass(l){
  for(const t of [...l.groups.flatMap(g=>g.tasks),...l.testTasks])writeRecord(s,'checks',t.id,true);
  for(const song of l.songs.slice(0,3))writeRecord(s,'songs',song.id,{stage:'mastered'});
  writeRecord(s,'scores',l.key,{values:Array(10).fill(4)});
 }
 writeRecord(s,'scores','blues-1',{values:Array(10).fill(5)});
 assert.equal(ready(levels[0]),false);
 for(const l of levels){assert.equal(getCurrentLevel(ready),l);pass(l);assert.ok(ready(l))}
 assert.ok(levels.every(ready));
});
test('backing form and chord display share the same twelve bars',()=>{
 const track=new BluesTrack(()=>{});
 assert.equal(track.progression.length,12);
 assert.deepEqual(track.progression[1],[0,'7']);
 track.form='quick';assert.deepEqual(track.progression[1],[5,'7']);
 track.form='minor';assert.deepEqual(track.progression.slice(8),[[8,'7'],[7,'7'],[0,'m7'],[7,'7']]);
});
test('the backing guide places subdivisions in the correct part of each beat',()=>{
 const track=new BluesTrack(()=>{});
 assert.deepEqual(track.accents,[0,2/3]);
 track.feel='Straight';assert.deepEqual(track.accents,[0,.5]);
 track.feel='Slow triplets';assert.deepEqual(track.accents,[0,1/3,2/3]);
});
test('three song choices, separate assessments and full weekly schedule',async()=>{
 const {allocation}=await import('../docs/paths.js');
 assert.equal(allocation.reduce((n,x)=>n+x[1],0),540);
 assert.deepEqual(routines[120].slice(0,6),routines[60]);
 assert.equal(routines[120][6][0],'Listening & transcription');
 assert.equal(allocation.find(([x])=>x==='Vocal technique')[1],62);
 for(const l of levels){
  const s=emptyState();
  for(const t of [...l.groups.flatMap(g=>g.tasks),...l.testTasks])writeRecord(s,'checks',t.id,true);
  writeRecord(s,'scores','fireside-'+l.id,{values:Array(10).fill(5)});
  for(const song of l.songs.slice(-2))writeRecord(s,'songs',song.id,{stage:'mastered'});
  writeRecord(s,'scores',l.key,{values:Array(10).fill(4)});
  assert.equal(isLevelReady(l,s),false);
  writeRecord(s,'songs',l.songs[0].id,{stage:'mastered'});
  assert.equal(isLevelReady(l,s),true);
  writeRecord(s,'scores',l.key,{values:[2,...Array(9).fill(5)]});
  assert.equal(isLevelReady(l,s),false);
 }
});

test('all weekly assignments have a real first-level song and distinct feedback criteria',async()=>{
 const {lessons,later}=await import('../docs/workshop.js');
 assert.equal(lessons.length,12);
 assert.equal(new Set(lessons.map(w=>w.id)).size,12);
 assert.equal(later.length,levels.length-1);
 for(const w of lessons){
  assert.ok(levels[0].songs.some(s=>s.id===w.song));
  for(const key of ['voice','guitar','combine','fix','test'])assert.ok(w[key].length>20);
 }
 assert.match(lessons[9].combine,/listening study only/);
});
