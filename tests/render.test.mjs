import test from 'node:test';
import assert from 'node:assert/strict';
import {levels} from '../docs/paths.js';
test('all pages and curriculum tabs render using a minimal DOM harness',async()=>{
 const nodes=new Map();
 function element(){return {innerHTML:'',textContent:'',className:'',dataset:{},open:false,disabled:false,classList:{add(){},remove(){},toggle(){}},addEventListener(){},matches(){return false},focus(){}}}
 const doc={documentElement:element(),querySelector(s){if(!nodes.has(s))nodes.set(s,element());return nodes.get(s)},querySelectorAll(){return[]},addEventListener(){}};
 globalThis.document=doc;globalThis.location={hash:'#today'};
 const listeners={};globalThis.window={addEventListener(n,fn){listeners[n]=fn},scrollTo(){}};
 globalThis.localStorage={getItem(){return null},setItem(){}};
 // Do not leave an interval running in Node.
 const initial=globalThis.setInterval;globalThis.setInterval=()=>0;
 const err=console.error;const errors=[];console.error=(e)=>errors.push(e);
 try{
  await import('../docs/app.js');
  assert.match(nodes.get('#main').innerHTML,/PHASE 1 · FINGERSTYLE · LEVEL 1/);
  assert.match(nodes.get('#main').innerHTML,/Locked/);
  const pages=['today','roadmap','repertoire','tools/practice','tools/ear','tools/fretboard','tools/record','tools/emotion','reviews','journal','guide','settings',...Array.from({length:18},(_,i)=>['skills','exercises','songs','expression','projects','assessment','resources'].map(t=>'roadmap/'+(i+1)+'/'+t)).flat()];
  for(const path of pages){location.hash='#'+path;listeners.hashchange();const html=nodes.get('#main').innerHTML;assert.match(html,/<h1>/,path);assert.ok(!errors.length,path+': '+errors.map(e=>e.message).join(','));if(/^roadmap\/\d+\/skills$/.test(path)){const level=levels[Number(path.split('/')[1])-1];assert.equal((html.match(/data-skill-resource="/g)||[]).length,level.groups.flatMap(g=>g.tasks).length,path);assert.match(html,/target="_blank" rel="noopener noreferrer"/);assert.match(html,/class="learn-label">Learn/)}if(path==='roadmap/7/skills'||path==='roadmap/13/skills'){assert.match(html,/Preview only/);assert.match(html,/data-check=.*?disabled/)}if(path==='tools/practice')assert.doesNotMatch(html,/12-bar blues backing/);if(path==='repertoire'){assert.match(html,/Study No. 1/);assert.doesNotMatch(html,/Boom Boom/)}}
 }finally{globalThis.setInterval=initial;console.error=err}
});
