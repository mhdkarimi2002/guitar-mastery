import test from 'node:test';
import assert from 'node:assert/strict';
import {levels,allSongs} from '../docs/paths.js';
import {mediaForSong} from '../docs/song-media.js';
test('all pages and curriculum tabs render using a minimal DOM harness',async()=>{
 const nodes=new Map();
 function element(){return {innerHTML:'',textContent:'',className:'',dataset:{},open:false,disabled:false,classList:{add(){},remove(){},toggle(){}},addEventListener(){},matches(){return false},focus(){},showModal(){this.open=true},close(){this.open=false},scrollIntoView(){}}}
 const docListeners={};
 const doc={documentElement:element(),querySelector(s){if(!nodes.has(s))nodes.set(s,element());return nodes.get(s)},querySelectorAll(){return[]},addEventListener(name,fn){docListeners[name]=fn}};
 globalThis.document=doc;globalThis.location={hash:'#today'};
 const listeners={};globalThis.window={addEventListener(n,fn){listeners[n]=fn},scrollTo(){}};
 globalThis.localStorage={getItem(){return null},setItem(){}};
 // Do not leave an interval running in Node.
 const initial=globalThis.setInterval;globalThis.setInterval=()=>0;
 const err=console.error;const errors=[];console.error=(e)=>errors.push(e);
 try{
  await import('../docs/app.js');
  assert.match(nodes.get('#main').innerHTML,/FINGERSTYLE · NYLON · LEVEL 1/);
  assert.match(nodes.get('#main').innerHTML,/Fernando Sor/);
  const pages=['today','roadmap','chordbook','chordbook/0','repertoire','tools/practice','tools/reading','tools/reading/4/echo','tools/ear','tools/fretboard','tools/record','tools/emotion','reviews','journal','guide','settings',...Array.from({length:levels.length},(_,i)=>['skills','chords','exercises','songs','expression','projects','assessment','resources'].map(t=>'roadmap/'+(i+1)+'/'+t)).flat()];
  for(const path of pages){location.hash='#'+path;listeners.hashchange();const html=nodes.get('#main').innerHTML;assert.match(html,/<h1>/,path);assert.ok(!errors.length,path+': '+errors.map(e=>e.message).join(','));if(/^roadmap\/\d+\/skills$/.test(path)){const level=levels[Number(path.split('/')[1])-1];assert.equal((html.match(/data-skill-resource="/g)||[]).length,level.groups.flatMap(g=>g.tasks).length,path);assert.match(html,/target="_blank" rel="noopener noreferrer"/);assert.match(html,/class="learn-label">Learn/)}if(/^roadmap\/\d+\/songs$/.test(path)){const level=levels[Number(path.split('/')[1])-1];assert.equal((html.match(/data-song-recording="/g)||[]).length,level.songs.length,path);assert.equal((html.match(/data-song-tutorial="/g)||[]).length,level.songs.length,path);for(const song of level.songs){const m=mediaForSong(song.id);assert.ok(html.includes(m.recording.url),song.title);assert.ok(html.includes(m.lessons[0].url),song.title)}assert.doesNotMatch(html,/<iframe/)}assert.doesNotMatch(html,/blues|electric|ambient|preceding genre|three paths/i,path);
  if(path.endsWith('/chords')||path==='chordbook'){assert.match(html,/Learn these shapes/);assert.match(html,/chord-chart/)}if(path==='chordbook/0')assert.equal((html.match(/data-voicing=/g)||[]).length,56);if(path==='tools/practice'){assert.match(html,/Fingerpicking trainer/);assert.match(html,/Alternating thumb/)}
  if(path==='repertoire'){assert.match(html,/Nothing Else Matters/);assert.match(html,/Dust in the Wind/)}}
  const activate=async dataset=>docListeners.click({target:{closest(){return {dataset}}}});
  const view=path=>{location.hash='#'+path;listeners.hashchange();return nodes.get('#main').innerHTML};
  assert.match(view('guide'),/Royal Conservatory of Music/);
  assert.match(view('guide'),/Trinity College London/);
  assert.match(view('guide'),/no exam credit or formal endorsement/);
  for(const l of levels){
   assert.match(view('roadmap/'+l.id+'/assessment'),/name="feedback"/);
   assert.ok(view('roadmap/'+l.id).includes('#tools/reading/'+l.id+'/echo'));
   const sheet=view('tools/reading/'+l.id);
   assert.match(sheet,/<ellipse/);assert.doesNotMatch(sheet,/class="read-bar"/);
   await activate({action:'read-show'});
   assert.match(nodes.get('#main').innerHTML,/class="read-bar"/);
   await activate({action:'read-next'});
   assert.doesNotMatch(nodes.get('#main').innerHTML,/class="read-bar"/);
   const echo=view('tools/reading/'+l.id+'/echo');
   assert.doesNotMatch(echo,/<ellipse|class="read-bar"/);
   assert.match(echo,/data-action="read-show" disabled/);
  }
  assert.equal((view('roadmap/4/songs').match(/>Bonus</g)||[]).length,1);
  assert.ok(!errors.length);
  for(const song of allSongs){
   await activate({song:song.id});const dialog=nodes.get('#dialog').innerHTML;
   const m=mediaForSong(song.id);
   assert.ok(dialog.includes(m.recording.url),song.title);
   for(const v of m.lessons)assert.ok(dialog.includes(v.url),v.title);
   assert.match(dialog,/Practice this piece/);
   assert.doesNotMatch(dialog,/<iframe/);
   assert.match(dialog,/id="songForm"/);
  }
  await activate({action:'load-song-video',videoId:mediaForSong(allSongs[0].id).recording.id});
  assert.match(nodes.get('#song-video-player').innerHTML,/youtube-nocookie\.com\/embed\//);
 }finally{globalThis.setInterval=initial;console.error=err}
});
