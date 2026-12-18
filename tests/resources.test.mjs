import test from 'node:test';
import assert from 'node:assert/strict';
import {allSkills,levels} from '../docs/paths.js';
import {resourceForSkill,resourcesForSkill} from '../docs/skill-resources.js';

test('every existing skill has a direct, labeled learning resource',()=>{
 assert.equal(allSkills.length,new Set(allSkills.map(t=>t.id)).size);
 const links=new Set();
 for(const level of levels){
  for(const group of level.groups)for(const task of group.tasks){
   const resources=resourcesForSkill(task.id);
   assert.ok(resources.length, level.genre+' '+level.rank+': '+task.text);
   assert.equal(resources[0],resourceForSkill(task.id));
   for(const resource of resources){
    assert.ok(resource.title && resource.provider,task.id);
    const url=new URL(resource.url);
    assert.equal(url.protocol,'https:');
    assert.doesNotMatch(url.pathname,/\/(?:search|results)(?:\/|$)/i);
    if(url.hostname==='www.youtube.com')assert.match(url.searchParams.get('v')||'',/^[a-zA-Z0-9_-]{11}$/);
    links.add(resource.url);
   }
  }
 }
 assert.ok(links.size>=100,'direct lessons must cover substantially different topics');
 assert.equal(resourcesForSkill('unknown-skill').length,0);
});
