// Each assignment targets the linked edition and scope. Artwork indices point to local illustrations.
const werner = slug => 'https://www.thisisclassicalguitar.com/' + slug + '/';
const method = page => ['Free method · p. ' + page, 'https://www.thisisclassicalguitar.com/wp-content/uploads/2024/11/Classical-Guitar-Method-Vol1-Werner.pdf#page=' + page];
const video = slug => ['Video lesson', werner(slug)];
const score = slug => ['Score & lesson', werner(slug)];
const manual = werner('free-classical-guitar-method-book-pdf');
function piece(id, art, title, artist, source, section, focus, play, listen, check) {
  const [label, recording] = source;
  return {id, cover:'art/'+String(art).padStart(2,'0')+'.webp', title, artist, label, recording, section, focus, play, listen, check};
}
function set(level, name, credit, listen, copy, songs) {
  return {level, player:{name, credit, listen, copy}, songs};
}
export const songSets = [
  set('pulse','Bradford Werner',manual,
    'Watch the plucking hand in the first melody lessons. Notice how close the fingertips stay to the strings.',
    'Play one line twice. On the second take let the last sound fade until you can hear the room again.',[
    piece('ode-joy',0,'Ode to Joy','Beethoven · student part',method(26),
      'First line of the upper part, then the whole student melody. Leave the duet accompaniment to the teacher.',
      'Alternating fingers','Read the rhythm aloud. Alternate index and middle even on repeated pitches. Let each fingertip come back close to the string.',
      'Imagine singing to someone across the room. Build gently toward the middle of the line and let the last note settle.',
      'One complete line with an even pulse and no extra accent on repeated notes.'),
    piece('twinkle',3,'Twinkle, Twinkle, Little Star','Traditional · melody',method(30),
      'First phrase, then its return. Follow the notes above the words.',
      'String crossings','Look at the next string while the current note sounds. Move the next finger over it without touching it early.',
      'Make the return sound like a familiar voice. Try it a little softer with the same pace.',
      'Cross strings without a gap or a louder first note on the new string.'),
    piece('au-clair',2,'Au clair de la lune','Traditional · melody',method(33),
      'Student melody through the first change in dynamics, then the entire tune.',
      'Loud and soft','Mark the volume changes. Play one open string at two volumes by changing how far you displace it before release.',
      'Think of a quiet question and a confident reply. Keep the tempo identical so the change comes from your touch.',
      'A listener can tell where the volume changes without looking at the page.')
  ]),
  set('arpeggios','Bradford Werner',manual,
    'Watch the lesson on études 5–8. Follow the thumb once, then listen only to the highest notes.',
    'Record at low volume. If the thumb swallows the tune, move the bass string less before releasing it.',[
    piece('waltz-5',7,'Waltz · Étude 5','Bradford Werner',method(39),
      'First line in three, with the printed open bass notes.',
      'Quiet thumb','Count three steady beats. Play the upper notes alone, then touch the correct low string with the thumb before adding sound.',
      'Give the first beat weight without making it heavy. Keep the top note alive above the lighter following beats.',
      'Two passes where the upper notes ring to their written ends.'),
    piece('dogwood',17,'The Lonely Dogwood · Étude 7','Bradford Werner',method(41),
      'First two patterns, then a complete line.',
      'Ring finger control','Set the thumb and three fingers over the indicated strings. Release each toward the palm and leave the fretting fingers in place while notes overlap.',
      'Let the highest note glow above the others. If it jumps out harshly, relax the hand before the ring finger plays.',
      'A full line with even spacing and a clear ring finger attack.'),
    piece('scarborough',5,'Scarborough Fair','Traditional · accompaniment',method(84),
      'Opening chord change in the fingerstyle TAB version. This is accompaniment only.',
      'Changing chords','Read the six lines from high string at the top to low at the bottom. Form only the indicated fretted notes. Rehearse the move silently, then count two plucks per beat.',
      'Hum over the accompaniment. Let the notes blend until the harmony changes and keep space for the voice.',
      'The first change returns three times without an extra beat or a clipped final pluck.')
  ]),
  set('melody','Bradford Werner',werner('lesson-playing-legato-musical-melodies-guitar'),
    'Listen to how long the notes last. The connection between attacks makes short guitar sounds seem to sing.',
    'Hum the melody as you play only the bass. If you lose the tune, simplify to one phrase.',[
    piece('swan',9,'The Swan · Étude 10','Bradford Werner',method(55),
      'Opening phrase of the two-voice study.',
      'Connected voices','Follow upward stems for the melody and downward stems for the lower voice. Retain the old fingertip until the next fretted note speaks when the strings allow it.',
      'Keep the surface smooth. Listen for little pockets of silence immediately before a crossing.',
      'Two passes with connected melody and bass releases at their own written times.'),
    piece('fir',11,'The Old Douglas Fir · Étude 11','Bradford Werner',method(56),
      'First eight bars, then the second phrase.',
      'Simultaneous attacks','Prepare both fingertips on the two strings before a shared attack. Release them together, giving slightly more weight to the melody finger.',
      'Give the arrival room to resonate. Keep counting while both notes ring.',
      'The two voices meet cleanly without a stagger or rushed approach.'),
    piece('birch',20,'Little Birch Tree in the Field','Russian folk song',method(58),
      'First complete phrase in two, then the whole short solo.',
      'Dotted rhythm','Tap two beats per bar. Divide each beat into halves and give a dotted quarter three eighth-note slots. Add the thumb only when the rhythm is secure.',
      'Let the longer note lean toward the next one. Play the repeat as a softer echo without stretching the count.',
      'Keep the pulse in two while the upper rhythm changes over the bass.')
  ]),
  set('polyphony','Simon Powis','https://www.classicalguitarcorner.com/graded-repertoire-for-classical-guitar-tab/',
    'Compare the first few graded studies. Listen for the move from one connected line to several notes sounding together.',
    'Mark one place where keeping a finger down improves the connection. Test both versions at the same tempo.',[
    piece('carulli-241',4,'Andantino · Op. 241 No. 5','Ferdinando Carulli',video('lesson-andantino-op241-no5-carulli'),
      'Opening phrase in Werner’s Grade 1 lesson, then the repeat.',
      'Broken-chord bass','Block each accompaniment shape by playing its notes together. Keep the hand in that shape as you separate the attacks. Reintroduce the top voice last.',
      'Make the moving accompaniment feel like a quiet turning wheel. Aim the melody at one destination across the whole phrase.',
      'You can hum the top line while the accompaniment stays even.'),
    piece('carcassi-59',10,'Andantino in A minor · Op. 59','Matteo Carcassi',video('grade-2-lesson-andantino-by-carcassi'),
      'First phrase in each mode in the Grade 2 edition.',
      'Minor to major','Find the changed accidentals. Compare the major and minor third in isolation, then rehearse the chord on each side of the change with the lightest pressure that stays clear.',
      'Try a rounder sound near the fingerboard for minor and move slightly toward the bridge for major. Match volume to isolate the color change.',
      'The mode changes clearly without a pause or a sudden increase in volume.'),
    piece('mertz-roman',6,'Romanze','Johann Kaspar Mertz',video('grade-2-lesson-romanze-mertz'),
      'First full melodic sentence in the Grade 2 lesson.',
      'Inner voice balance','Play only the outside voices. Put the inner chord tones back at half the perceived volume of the melody. Lift only the fingers that must change.',
      'Choose a single peak, then let the answering notes recede. Check the tune on a quiet phone speaker.',
      'The top voice remains identifiable through every change in the phrase.')
  ]),
  set('expression','Bradford Werner',werner('classical-guitar-repertoire-lessons-grade-3'),
    'Compare the right-hand choices in Sor with the left-hand movement in Giuliani and Sagreras.',
    'Circle a spot where physical effort creates an unwanted accent. Rehearse the movement silently before recording.',[
    piece('sor-44',12,'Andantino · Op. 44 No. 3','Fernando Sor',video('lesson-andantino-op44-no3-sor'),
      'First two phrases in Werner’s Grade 3 edition.',
      'Independent releases','Mark a separate end for each voice. Assign the thumb to the lower line and pencil in alternating treble fingers before bringing both parts together.',
      'Let one phrase ask and the other answer. Match the first note of each phrase, then change how far the volume grows.',
      'Each line keeps its own duration even when the other line moves.'),
    piece('giuliani-50',1,'Allegro · Op. 50 No. 10','Mauro Giuliani',video('lesson-allegro-op50-no10-giuliani'),
      'First slurred figure and the next bass rest, then the first section.',
      'Slurs and muting','For a hammer-on, land the second fingertip close behind its fret. For a pull-off, prepare the lower note and brush inward gently. Return the thumb to the bass string exactly at its rest.',
      'Keep the second sound light and clear. Make the short silence below it part of the dance.',
      'Both slur directions speak cleanly and the bass stops on time.'),
    piece('sagreras-86',13,'Lección 86','Julio Sagreras',video('lesson-leccion-no86-sagreras'),
      'One position change with a barré, then the enclosing phrase.',
      'Barré and shifts','Lay the index just behind the wire over the required strings. Test each contact, relax pressure before moving, look at the landing fret and let your arm carry the hand.',
      'Listen for an accent after the move. Keep the arrival soft enough that a listener cannot locate the shift.',
      'Three relaxed landings with each required note clear. Stop and reset if the thumb starts squeezing.')
  ]),
  set('phrasing','Francisco Tárrega',werner('vibrato-lesson-classical-guitar'),
    'Compare a sustained melody in Lágrima with the repeating accompaniment of Romance. Follow the line that you could sing.',
    'Take an exposed long note and compare stillness with a small delayed vibrato. Keep the version that suits the phrase.',[
    piece('lagrima',14,'Lágrima','Francisco Tárrega',score('lagrima-by-tarrega-free-pdf'),
      'First section, then connect both contrasting sections.',
      'Shifts and vibrato','Find the upper-position destination before releasing the previous shape. On a long fretted note, gently rock the hand along the string with the fingertip planted. Begin with a still attack.',
      'Let the two sections feel like different memories. Record a warm take and a more distant, quieter one. Choose the contrast you can hear most clearly.',
      'Keep the melody connected through the shifts and use vibrato on selected notes only.'),
    piece('sor-35',15,'Study in B minor · Op. 35 No. 22','Fernando Sor',video('lesson-study-in-b-minor-no-22-op-35-by-sor'),
      'Opening broken chords through the first resting point.',
      'Sustained harmony','Play the required chord contacts together, checking each string under the index. While the harmony rings, prepare the moving fingertip and let the other contacts stay light.',
      'Treat the repeated motion as a background pulse. Let the changing top notes draw attention without increasing speed.',
      'Play the phrase twice with clear inner notes and a melody you can sing back.'),
    piece('spanish-romance',18,'Spanish Romance','Anonymous',score('spanish-romance-tab-free-pdf'),
      'Minor section first. Add the major section only after its stretches and barrés feel comfortable.',
      'Projecting the top line','Play the first-string melody alone using the ring finger. Add quiet inner fingers and then thumb. Test each larger grip separately and release pressure between attempts.',
      'Aim for one long arc through the repeated texture. Try a brighter color at the change of mode and keep the pulse flowing.',
      'A complete minor section with even inner voices and no gaps before barrés.')
  ]),
  set('waltzes','Michael Giacchino and Joe Hisaishi',werner('lesson-combining-phrasing-relaxation-technique-practice'),
    'Hum both melodies. Where does one feel playful and the other feel as if it is reaching for something? Listen for how long the supporting notes stay in the air.',
    'Keep the melody connected. Compare a short, light accompaniment with a longer, warmer one at the same speed.',[
    piece('married-life','married-life','Married Life','Michael Giacchino · Up',['NBN Guitar · Lesson 1 of 3','https://www.youtube.com/watch?v=9WUPOoLtXsg'],
      'Begin with the melody from one short phrase of the lesson. Add the bass before the remaining notes. Join the three lessons for the complete solo.',
      'A light waltz pulse','Feel three beats with one gentle landing. Shorten supporting notes by touching only those strings. Let the top line continue through the gaps.',
      'Play the first statement as a smile. On its return try a softer thumb and let the last melody note linger, as if you were remembering the moment.',
      'The melody stays connected above light, separated support. A listener hears a change of mood without a change of basic pace.'),
    piece('adelita',8,'Adelita','Francisco Tárrega · optional classical study',score('adelita-mazurca-tarrega-free-pdf-or-tab'),
      'Choose a decorated phrase as a short study in timing. Skip this if the two waltzes already feel effortless.',
      'Ornaments and time','Count in three. Leave out ornaments on the first pass, then fit them inside the existing pulse. Prepare the receiving finger for each descending slur.',
      'Let a small hesitation at a phrase end resolve into a clear next beat. Avoid slowing down only at hard grips.',
      'The dance pulse remains audible with and without ornamentation.'),
    piece('merry-go-round','merry-go-round','Merry-Go-Round of Life','Joe Hisaishi · Howl’s Moving Castle',['Everything Guitar · Lesson','https://www.youtube.com/watch?v=yG8_djLQKt4'],
      'Choose one version. Check its tuning and capo. Learn the main theme alone, then its accompaniment, then join the contrasting sections.',
      'Long phrases over moving chords','Play the outside voices slowly. Find the next melody note before moving your hand, keep common fingers down and soften the inner notes.',
      'Imagine one long breath over several changes. Let the sound grow toward one chosen arrival, then draw the hand toward the fingerboard for a warmer reply.',
      'The dance continues through shifts. A listener can identify the peak and hear the energy subside.')
  ]),
  set('performance','Two ways to tell a story',werner('using-video-as-a-practice-evaluation-tool'),
    'In The Last of Us, notice what happens after a note. In Nothing Else Matters, follow the vocal line and listen for the moment the whole sound grows.',
    'Record two takes from the same distance. In one change only the length of the bass. In the other change only how strongly the melody projects. Keep the choice you can hear with your eyes closed.',[
    piece('last-of-us','last-of-us','The Last of Us','Gustavo Santaolalla · main theme',['Soviet Guitar · Lesson','https://www.youtube.com/watch?v=Ou8zCdy49LE'],
      'Learn one exposed phrase, then its return. Connect each section of your chosen solo version, including the ending.',
      'Space, decay and restraint','Play the melody alone. Mark the ends of bass notes and stop them with the thumb while allowing a treble note to fade. Join each transition from a beat before it.',
      'Start close and intimate near the soundhole. Leave one deliberate breath before a return. Try a still note first, then a trace of late vibrato. Choose the one that sounds more vulnerable.',
      'Record the complete theme twice on different days. The silences sound deliberate, the melody stays clear and the ending fades without hand noise.'),
    piece('nothing-else-matters','nothing-else-matters','Nothing Else Matters','Metallica · solo fingerstyle',['Fingerstyle Club · Lesson','https://www.youtube.com/watch?v=omNGbYyEK1g'],
      'Choose a complete solo version that carries the sung line. Learn the introduction, voice-led sections, transitions and ending. Work past the intro from the first week.',
      'A singing melody over arpeggios','Keep a broad pulse while the fingers subdivide it. Hum the vocal part, play it alone, then add a small thumb stroke and quiet inner notes. Rehearse each change of texture across the join.',
      'Make the opening feel private. Keep a little volume in reserve until the strongest vocal arrival. Try opening the tone and lengthening the melody there before you play any louder. Let the ending settle.',
      'Two complete unedited takes a week apart. You can hum the vocal line from playback, feel the build and hear a controlled release without rushing.')
  ])
];

export const alternateScores = {
  'merry-go-round': 'https://www.sheetmusicplus.com/en/product/merry-go-round-of-life-24122458.html',
  'last-of-us': 'https://www.sheetmusicplus.com/en/product/the-last-of-us-22455832.html',
  'nothing-else-matters': 'https://www.sheetmusicplus.com/en/product/nothing-else-matters-22553431.html'
};
