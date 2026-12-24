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
const steps = (...entries) => entries.map(pair=>[pair]);
export const levelResources = {
  pulse:steps(['method','Start with the three open treble strings.'],['beginner','Compare your fingertips with the right-hand photos.'],['legato','Listen to the ends of the notes.']),
  arpeggios:steps(['method','Use the open bass introduction on page 38.'],['arpeggios','Compare preparing fingers together and one at a time.'],['method','Find fingerstyle accompaniment on page 84.']),
  melody:steps(['method','Read the two-voice introduction on page 54.'],['legato','Watch how one note connects to the next.'],['phrasing','Match the breath to the release.']),
  polyphony:steps(['bridge','Fill any gaps in reading, chords or accidentals first.'],['grade1','Follow Carulli’s accompaniment.'],['grade2','Compare Carcassi and Mertz.']),
  expression:steps(['grade3','Start with Sor’s two voices.'],['slur','Look at how the thumb stops a bass note.'],['barre','Check each string before moving.']),
  cinematic:steps(['vibrato','Compare a straight attack with delayed vibrato.'],['romance','Study how the top line is projected.'],['phrasing','Plan one arrival per phrase.']),
  technique:steps(['corner','Use the Grade 6 examples to compare ornaments.'],['bach','Check the tuning and harmonic changes.'],['tremolo','Optional extension for Recuerdos.']),
  arranging:steps(['arranging','Follow the order of decisions in the tutorial.'],['chords','Test the bass against a few chord options.'],['channel','Trace the arc of one performance.'])
};
export const references = [
  ['method','Source for Levels 1–3. The page numbers refer to the free Volume 1 method.'],
  ['corner','Compare the technical demands of specific editions as repertoire gets harder.'],
  ['rcm','Compare your playing, reading, ear skills and technique against a formal syllabus.'],
  ['arranging','Use the arranging lesson alongside the final project.']
];
export const studyResources=Object.fromEntries(studyTracks.map(t=>[t.id,Object.fromEntries(t.lessons.map(l=>[l.id,[[{shifts:'shifts',arrangement:'arranging',rubato:'phrasing',bass:'chords'}[l.id]||{theory:'theory',ear:'ear',fretboard:'method',literacy:'method',rhythm:'rhythm'}[t.id],l.pass]]]))]));
