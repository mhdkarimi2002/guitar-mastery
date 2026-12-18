import test from 'node:test';
import assert from 'node:assert/strict';
import {allSongs} from '../docs/paths.js';
import {mediaForSong,songMedia} from '../docs/song-media.js';

test('each repertoire piece has a separate direct recording and tutorial, with an instrument-specific guide',()=>{
 assert.equal(Object.keys(songMedia).length,allSongs.length);
 for(const song of allSongs){
  const media=mediaForSong(song.id);
  assert.ok(media,song.title);
  assert.equal(media.recording.scope,'Recording');
  assert.ok(media.lessons.some(v=>v.scope!=='Guitar demonstration'),song.title);
  assert.ok(media.guide.length>50,song.title);
  const seen=new Set();
  for(const video of [media.recording,...media.lessons]){
   assert.match(video.id,/^[A-Za-z0-9_-]{11}$/);
   assert.equal(video.url,'https://www.youtube.com/watch?v='+video.id);
   assert.ok(video.title && video.scope);
   assert.ok(!seen.has(video.id),'duplicate video for '+song.title);seen.add(video.id);
  }
 }
 assert.equal(mediaForSong('no-such-song'),null);
});
