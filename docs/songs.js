// Repertoire references only; no recordings or copyrighted arrangements are embedded.
const source = 'https://www.thisisclassicalguitar.com/free-classical-guitar-method-book-pdf/';
const academy = 'https://www.youtube.com/@BeyondTheGuitarAcademy';
const channel = 'https://www.youtube.com/@BeyondTheGuitar';
const score = title => 'https://www.thisisclassicalguitar.com/?s='+encodeURIComponent(title);
const song = (id,title,artist,style,section,focus,listen,play,check,recording=score(title))=>({id,title,artist,style,section,focus,listen,play,check,recording});
const set=(level,name,artist,listen,copy,credit,songs)=>({level,player:{name,artist,listen,copy,credit,feature:songs[0].id},songs});
export const songSets=[
set('pulse','Bradford Werner','Classical guitar education','Observe sitting position, relaxed hands and alternating fingers.','Match the hand movement on one open treble string.',source,[
song('method-melodies','Method Vol. 1 · first melodies','Bradford Werner','Beginner method','First single-note exercise','Clean attack','Notice the even tone.','Read from the free method; play slowly with i/m.','One clean phrase at 50 BPM.',source),
song('ode-joy','Ode to Joy','Ludwig van Beethoven','Classical melody','Opening phrase in a beginner edition','Pulse','Notice phrase endings.','Use a beginner single-note score.','Play without a pause.'),
song('au-clair','Au clair de la lune','Traditional','Folk melody','First phrase','Fret placement','Hear repeated notes.','Read an easy melody edition.','Even attacks and clean notes.')]),
set('arpeggios','Mauro Giuliani','Classical guitar composer','Notice repeated right-hand motions and how harmony sustains.','Practice one fixed chord shape with PIMA.','https://imslp.org/wiki/120_Arpeggio_Exercises%2C_Op.1_(Giuliani%2C_Mauro)',[
song('method-arps','Method Vol. 1 · arpeggios','Bradford Werner','Beginner method','First arpeggio exercises','Finger assignment','Notice each chord ringing.','Follow the method fingering.','Eight bars without tension.',source),
song('giuliani1','120 Arpeggio Exercises, Op. 1','Mauro Giuliani','Technique','Choose one early pattern','PIMA independence','Notice even subdivisions.','Practice from a historical score or legal edition.','Repeat evenly at a comfortable tempo.','https://imslp.org/wiki/120_Arpeggio_Exercises%2C_Op.1_(Giuliani%2C_Mauro)'),
song('carulli-waltz','Waltz in C','Ferdinando Carulli','Classical étude','Opening phrase','Chord changes','Hear the three-beat grouping.','Choose an easy edition with fingering.','Steady pulse through a phrase.')]),
set('melody','Francisco Tárrega','Classical guitar repertoire','Hear the independence of lower support and upper melody.','Keep the thumb softer than the singing voice.',score('Tárrega'),[
song('spanish-romance','Spanish Romance','Anonymous','Classical / traditional','First short section','Melody projection','Hear melody and accompaniment as separate layers.','Choose a simplified or licensed beginner edition; learn voices separately.','Melody remains clear.'),
song('lagrima','Lágrima','Francisco Tárrega','Classical miniature','First phrase; stretch goal','Held bass','Listen for overlapping sustain.','Read a legal score at a slow tempo.','Two voices remain distinct.'),
song('method-duet','Method Vol. 1 · two-voice pieces','Bradford Werner','Beginner method','First accessible solo with bass','Separate voices','Identify the highest note.','Work from the method.','Record four bars.',source)]),
set('polyphony','Fernando Sor','Classical guitar composer','Study economical voicings and contrasting voice lengths.','Mark the melody and bass on a historical score.',score('Fernando Sor'),[
song('sor60','Introduction to the Study of the Guitar, Op. 60','Fernando Sor','Classical study','Choose an early accessible study','Voice leading','Track the outer voices.','Follow a legal score and rehearse parts separately.','Clear note releases.'),
song('carcassi60','25 Études, Op. 60','Matteo Carcassi','Classical étude','Choose a teacher-appropriate étude','Arpeggiated harmony','Listen for phrase direction.','Learn a small section from a legal score.','Keep melody above harmony.'),
song('greensleeves','Greensleeves','Traditional','Folk / early music','An easy solo edition','Chord melody','Hear harmony under the tune.','Use an authorized or public-domain edition.','Smooth changes without dropping the tune.')]),
set('expression','Julian Bream','Classical guitar interpretation','Study changes of timbre and dynamic direction.','Record the same phrase twice with differing tone.',score('classical guitar tone'),[
song('adelita','Adelita','Francisco Tárrega','Classical miniature','First phrase','Rubato and legato','Identify phrasing and breathing.','Play from an authorized score.','Shape a phrase without disrupting pulse.'),
song('estudio-sencillo','Estudios Sencillos','Leo Brouwer','Modern classical','A suitable early study','Dynamic contrast','Observe contrasting articulation.','Use a purchased or authorized score.','Two clearly distinct dynamic levels.',source),
song('lagrima-complete','Lágrima · complete piece','Francisco Tárrega','Classical','Full piece','Musical storytelling','Compare phrase climaxes.','Practice the full score with marked dynamics.','A convincing uninterrupted recording.')]),
set('cinematic','Nathan Mills','Beyond The Guitar','Observe the melody hierarchy and changing texture in his arrangements.','Use his official tutorials and an authorized arrangement; learn one outer voice at a time.',channel,[
song('fairytale','Fairytale (Shrek)','Beyond The Guitar · inspiration','Film','Choose a playable licensed edition','Warm sustained sound','Notice contrast between sparse and dense textures.','Learn from your purchased or authorized score.','One complete accessible section.',channel),
song('oogway','Oogway Ascends','Beyond The Guitar · inspiration','Film','Choose a suitable licensed edition','Soft melody projection','Listen for space and phrasing.','Study your authorized score at slow tempo.','Melody stays audible.',channel),
song('romantic-flight','Romantic Flight','Beyond The Guitar · stretch goal','Film','Short accessible phrase','Texture and form','Observe the buildup of intensity.','Choose a legal arrangement matched to your level.','Connect two sections.',channel)]),
set('technique','Francisco Tárrega','Advanced classical technique','Study how specialized techniques serve a long melodic line.','Practice isolated technique before returning to repertoire.',score('Tárrega tremolo'),[
song('recuerdos','Recuerdos de la Alhambra','Francisco Tárrega','Advanced classical','One practice phrase','Tremolo','Hear the sustained melodic illusion.','Use a legal edition; practice tremolo slowly first.','Even soft attacks.'),
song('capricho','Capricho árabe','Francisco Tárrega','Advanced classical','An accessible small section','Slurs and tone','Listen for flexible articulation.','Learn from a legal score.','Clean transitions.'),
song('harmonics-study','Natural harmonics study','Classical guitar technique','Technique','12th-fret harmonics','Harmonics','Listen for clarity.','Follow the classical guitar lesson library.','Four clear harmonics.',source)]),
set('arranging','Nathan Mills','Beyond The Guitar Academy','Study his teaching on fretboard chord shapes, voicing and arranging.','Apply the process to a historical melody or other authorized material.',academy,[
song('arrange-folk','Traditional melody project','Your arrangement','Arranging','One public-domain tune','Playable voicing','Study its phrase shape.','Work from an identified historical score.','Explain your bass and harmony choices.',academy),
song('arrange-classical','Classical melody reduction','Your arrangement','Arranging','One historical score','Voice priority','Identify essential musical lines.','Plan a playable solo reduction from the score.','Record and revise a short section.',academy),
song('arrange-capstone','Cinematic arrangement capstone','Your project','Arranging','Authorized material','Texture and form','Compare sparse versus full textures.','Use a melody you have permission to arrange.','Complete and document a performance.',academy)])
];
