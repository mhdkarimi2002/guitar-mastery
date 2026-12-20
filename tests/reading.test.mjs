import test from 'node:test';
import assert from 'node:assert/strict';
import {newExample,notation,answerKey} from '../docs/reading.js';
import {levels,allSongs,allocation,routines,weekly} from '../docs/paths.js';
import {enterReader,readerAction,renderReading,stopExample} from '../docs/studio.js';
import {teachingSources} from '../docs/teaching.js';
import {resourcesForSkill} from '../docs/skill-resources.js';

test('daily guided blocks account for the full weekly plan and two 60-minute halves',()=>{
 const totals=new Map();
 for(const day of weekly){
  for(const [name,time] of routines[day.minutes]){
   const key=name==='Repertoire review'?'Repertoire':name;
   totals.set(key,(totals.get(key)||0)+time);
  }
 }
 assert.deepEqual([...totals],allocation);
 assert.equal(totals.get('Sight-reading'),46);
 assert.equal(totals.get('Ensemble'),30);
 assert.equal(totals.get('Ear training'),50);
 assert.equal([...totals.values()].reduce((a,b)=>a+b),540);
 assert.deepEqual(routines[120].slice(0,5),routines[60]);
 assert.equal(routines[120][5][0],'Ear training');
});
test('course moves Romance without losing its ID and introduces a new beginner piece',()=>{
 assert.equal(allSongs.find(s=>s.id==='L2-S0').level,4);
 assert.ok(levels[1].songs.some(s=>s.id==='andantino'));
 assert.deepEqual(allSongs.filter(s=>s.optional).map(s=>s.id),['gas']);
 for(const {id,groups,study,tests} of levels){
  for(const skill of ['scale','together','read','echo']){
   const task=groups.flatMap(g=>g.tasks).find(t=>t.id==='nylon-'+id+'-'+skill);
   assert.equal(task.text,study[skill]);
   assert.ok(resourcesForSkill(task.id).length>0);
  }
  assert.ok(tests.includes(study.check));assert.ok(study.ask.endsWith('?'));
 }
 for(const [,,url] of teachingSources)assert.ok(new URL(url).protocol==='https:');
});
test('fresh 4/4 examples use playable first-position notes, paired eighths and correct transposition',()=>{
 let seed=301;
 const random=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 for(const {id} of levels)for(const mode of ['read','echo'])for(let k=0;k<60;k++){
  const bars=newExample(id,mode,random);
  assert.equal(bars.length,(mode==='echo'?1:2)*(id<3?1:2));
  if(id>1)assert.ok(bars.flat().some(n=>n.duration===.5));
  for(const bar of bars){
   let total=0;
   for(const [j,n] of bar.entries()){
    if(id===1)assert.ok(n.string<=3&&n.fret===0&&n.duration>=1);
    assert.ok(n.string<=Math.min(id+1+(id===1),6));
    assert.equal(n.midi,[0,64,59,55,50,45,40][n.string]+n.fret);
    assert.equal(n.name,'C D EF G A B'[n.midi%12]);
    assert.equal(n.y,100-6*([52,53,55,57,59,60,62,64,65,67].indexOf(n.midi)>=0?[52,53,55,57,59,60,62,64,65,67].indexOf(n.midi):[40,41,43,45,47,48,50].indexOf(n.midi)-7));
    assert.equal(n.beat,total);
    if(n.duration===.5&&Number.isInteger(total))assert.equal(bar[j+1].duration,.5);
    total+=n.duration;
   }
   assert.equal(total,4);
  }
  const svg=notation(bars);
  assert.equal(svg.match(/<ellipse /g).length,bars.flat().length);
  assert.doesNotMatch(svg,/undefined|NaN/);
  assert.equal(answerKey(bars).match(/class="read-bar"/g).length,bars.length);
 }
});
test('ear playback hides the answer, schedules a count-in and melody, stops and saves one self-rating',async()=>{
 const tones=[],saves=[];
 globalThis.window={AudioContext:class{
  currentTime=1;
  createOscillator(){const o={frequency:{},connect(){},start(t){this.startAt=t},stop(t){this.stopAt=t}};tones.push(o);return o}
  createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}}
 }};
 enterReader(1,'echo');
 const action=(key)=>readerAction(key,true,result=>saves.push(result));
 await action('read-show');await action('read-rate');
 assert.doesNotMatch(renderReading(levels,[]),/<ellipse/);
 assert.equal(saves.length,0);
 await action('read-play');
 assert.ok(tones.length>=7);
 assert.deepEqual(tones.slice(0,4).map(n=>n.frequency.value),[1120,760,760,760]);
 assert.equal(tones[4].startAt-tones[0].startAt,4);
 await action('read-show');
 assert.match(renderReading(levels,[]),/class="read-bar"/);
 await action('read-rate');await action('read-rate');
 assert.deepEqual(saves,[{mode:'echo',level:1,correct:true}]);
 assert.ok(tones.every(n=>n.stopAt===undefined));
 assert.match(renderReading(levels,saves),/1 of 1 matched/);
 stopExample();
});
