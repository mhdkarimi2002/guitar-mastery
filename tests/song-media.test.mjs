import test from 'node:test';
import assert from 'node:assert/strict';
import {allSongs} from '../docs/paths.js';
import {mediaForSong,songMedia} from '../docs/song-media.js';
test('each song has labeled recording and tutorial links and a coordination guide',()=>{
 assert.equal(Object.keys(songMedia).length,allSongs.length);
 for(const song of allSongs){
  const media=mediaForSong(song.id);
  assert.ok(media.guide.length>50);
  for(const entry of [media.recording,...media.lessons]){
   const url=new URL(entry.url);
   assert.equal(url.hostname,'www.youtube.com');
   assert.ok(entry.title&&entry.scope);
   if(entry.id){assert.match(entry.id,/^[\w-]{11}$/);assert.equal(url.searchParams.get('v'),entry.id)}
   else {assert.equal(url.pathname,'/results');assert.ok(url.searchParams.get('search_query').includes(song.title));assert.match(entry.scope,/search/)}
  }
 }
 assert.equal(mediaForSong('unknown'),null);
});
