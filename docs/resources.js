import { studyTracks } from './study.js?v=cinema2';
export const resources={
 method:{title:'Free Classical Guitar Method Vol. 1',provider:'This is Classical Guitar',format:'Read / watch',href:'https://www.thisisclassicalguitar.com/free-classical-guitar-method-book-pdf/'},
 beginner:{title:'Classical guitar for beginners',provider:'This is Classical Guitar',format:'Watch',href:'https://www.thisisclassicalguitar.com/learn-classical-guitar-for-beginners/'},
 academy:{title:'Beyond The Guitar Academy',provider:'Nathan Mills',format:'Watch',href:'https://www.youtube.com/@BeyondTheGuitarAcademy'},
 channel:{title:'Beyond The Guitar',provider:'Nathan Mills',format:'Watch',href:'https://www.youtube.com/@BeyondTheGuitar'},
 theory:{title:'Music theory lessons',provider:'musictheory.net',format:'Read',href:'https://www.musictheory.net/lessons'},
 ear:{title:'Ear training exercises',provider:'musictheory.net',format:'Try',href:'https://www.musictheory.net/exercises'},
 rhythm:{title:'Learning Music',provider:'Ableton',format:'Try',href:'https://learningmusic.ableton.com/'}
};
const werner = (title, path) => ({title,provider:'Bradford Werner',format:'Lesson',href:'https://www.thisisclassicalguitar.com/'+path+'/'});
Object.assign(resources,{
  posture:werner('Sitting position','basic-posture-and-sitting-position-guitar'),
  tuner:werner('Tuning the classical guitar','tuning-the-classical-guitar'),
  thumb:werner('Thumb position and movement','lesson-right-hand-thumb-position-movement'),
  names:werner('Finger names','finger-names-for-classical-guitar'),
  right:werner('Right-hand technique','basic-right-hand-technique-for-classical-guitar'),
  left:werner('Left-hand technique','left-hand-technique-tips-guitar'),
  alternate:werner('Alternating fingers','beginner-lesson-alternating-right-hand-fingers'),
  cross:werner('String crossing','beginner-string-crossing-exercise-guitar'),
  dynamics:werner('Articulation and dynamics','scale-exercise-articulation-and-dynamics'),
  tone:werner('Tone production','lesson-right-hand-tone-production-guitar'),
  chordShapes:werner('First chord shapes','first-full-chord-shape-songs-for-guitar'),
  accompaniment:werner('Fingerstyle accompaniment','beginner-method-fingerstyle-accompaniment-section'),
  balance:werner('Balancing voices','right-hand-musical-balance-classical-guitar'),
  slurs:werner('Ascending and descending slurs','lesson-slur-exercises-for-classical-guitar'),
  slurAccent:werner('Slurs and rhythmic accents','lesson-slurs-rhythmic-accents'),
  ornaments:werner('Ornamentation','ornamentation-music-classical-guitar'),
  grace:werner('Grace notes','lesson-grace-notes-on-classical-guitar'),
  memory:werner('Memorizing music','lesson-how-to-memorize-music'),
  passages:werner('Practicing difficult passages','lesson-practicing-difficult-passages-in-music'),
  record:werner('Evaluating a recording','using-video-as-a-practice-evaluation-tool'),
  arpeggios:werner('Beginner arpeggios','arpeggios-full-sequential-planting'),
  legato:werner('Connected melodies','lesson-playing-legato-musical-melodies-guitar'),
  bridge:werner('Method Vol. 2','classical-guitar-method-book-volume-2'),
  shifts:werner('Shifting positions','method-vol2-shifting-feng-yang-el-noi-canaries-captain'),
  barre:werner('Barré technique','barre-bar-capo-lesson-exercises-guitar'),
  slur:werner('Slurs and bass rests','lesson-allegro-op50-no10-giuliani'),
  vibrato:werner('Classical vibrato','vibrato-lesson-classical-guitar'),
  phrasing:werner('Phrasing and relaxation','lesson-combining-phrasing-relaxation-technique-practice'),
  tremolo:werner('Tremolo','lesson-tremolo-exercises-for-classical-guitar'),
  grade1:werner('Grade 1 repertoire','classical-guitar-repertoire-lessons-grade-1'),
  grade2:werner('Grade 2 repertoire','classical-guitar-repertoire-lessons-grade-2'),
  grade3:werner('Grade 3 repertoire','classical-guitar-repertoire-lessons-grade-3'),
  bach:werner('Prelude BWV 999','bach-prelude-d-minor-bwv-999'),
  romance:werner('Spanish Romance','spanish-romance-tab-free-pdf'),
  arranging:{provider:'Nathan Mills',format:'Lesson',title:'Your first arrangement',href:'https://www.beyondtheguitar.com/blog/how-to-make-your-first-guitar-arrangement'},
  chords:{provider:'Nathan Mills',format:'Lesson',title:'Identifying chords by ear',href:'https://www.beyondtheguitar.com/blog/ear-training-101-how-to-identify-chords-by-ear-part-1'},
  corner:{provider:'Simon Powis',format:'Reference',title:'Classical Guitar Corner · graded repertoire',href:'https://www.classicalguitarcorner.com/graded-repertoire-for-classical-guitar-tab/'},
  rcm:{provider:'Royal Conservatory of Music',format:'Syllabus',title:'Classical guitar syllabus',href:'https://teacherportal.rcmusic.com/Resources/Syllabus-Classical-Guitar'}
});
export const starterResources = {
  hold:[['beginner','Use the sitting and hand position videos.']],
  strings:[['method','Read the first open-string diagrams before fretting any notes.']],
  tune:[['method','Compare string numbers and pitch names with the tuning guide.']],
  count:[['rhythm','Tap along with the lesson on beats and tempo.']],
  play:[['method','Try the first open-string reading examples.']]
};
export const references = [
  ['method','Source for Levels 1–3. The page numbers refer to the free Volume 1 method.'],
  ['corner','Compare the technical demands of specific editions as repertoire gets harder.'],
  ['rcm','Compare your playing, reading, ear skills and technique against a formal syllabus.'],
  ['arranging','Use the arranging lesson alongside the final project.']
];
export const studyResources=Object.fromEntries(studyTracks.map(t=>[t.id,Object.fromEntries(t.lessons.map(l=>[l.id,[[{shifts:'shifts',arrangement:'arranging',rubato:'phrasing',bass:'chords'}[l.id]||{theory:'theory',ear:'ear',fretboard:'method',literacy:'method',rhythm:'rhythm'}[t.id],l.pass]]]))]));
