import { exercises } from './fingerstyle.js';
import { studyTracks } from './study.js';
export const resources={
 method:{title:'Free Classical Guitar Method Vol. 1',provider:'This is Classical Guitar',format:'Read / watch',href:'https://www.thisisclassicalguitar.com/free-classical-guitar-method-book-pdf/'},
 beginner:{title:'Classical guitar for beginners',provider:'This is Classical Guitar',format:'Watch',href:'https://www.thisisclassicalguitar.com/learn-classical-guitar-for-beginners/'},
 academy:{title:'Beyond The Guitar Academy',provider:'Nathan Mills',format:'Watch',href:'https://www.youtube.com/@BeyondTheGuitarAcademy'},
 channel:{title:'Beyond The Guitar',provider:'Nathan Mills',format:'Watch',href:'https://www.youtube.com/@BeyondTheGuitar'},
 theory:{title:'Music theory lessons',provider:'musictheory.net',format:'Read',href:'https://www.musictheory.net/lessons'},
 ear:{title:'Ear training exercises',provider:'musictheory.net',format:'Try',href:'https://www.musictheory.net/exercises'},
 rhythm:{title:'Learning Music',provider:'Ableton',format:'Try',href:'https://learningmusic.ableton.com/'}
};
export const starterResources=Object.fromEntries(['hold','strings','tune','count','play'].map(id=>[id,[[id==='count'?'rhythm':'beginner','Use the corresponding beginner lesson; return to the checkpoint here.']]]));
export const levelResources=Object.fromEntries(exercises.map((l,i)=>[l.id,[[[i<4?'beginner':'academy','Review the relevant technique before playing.']],[[i<4?'method':'academy','Choose a suitable lesson or authorized score.']],[[i<4?'method':'channel','Apply the skill to repertoire at your current level.']]]]));
export const nylonPreviewResources={};
export const studyResources=Object.fromEntries(studyTracks.map(t=>[t.id,Object.fromEntries(t.lessons.map(l=>[l.id,[[{theory:'theory',ear:'ear',fretboard:'academy',literacy:'method',rhythm:'rhythm'}[t.id],'Use the reference to check your understanding, then complete the drill.']]]))]));
