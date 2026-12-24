export const pitchNames = ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
export const tuning = { nylon: {label:'Nylon-string guitar', strings:[40,45,50,55,59,64]} };
export const pitchName = midi => pitchNames[(midi%12+12)%12];
export const openReferenceStrings = () => tuning.nylon.strings.map((midi,i)=>({midi,number:6-i,name:pitchName(midi),label:pitchName(midi)+(Math.floor(midi/12)-1)}));
export const routine = [{title:'Understand & warm up',minutes:3,icon:'ear'},{title:'Slow deliberate practice',minutes:7,icon:'hand'},{title:'Apply & record',minutes:5,icon:'journal'}];
export const patterns = {'All notes':[0,1,2,3,4,5,6,7,8,9,10,11],'Root & fifth':[0,7],'Major triad':[0,4,7],'Minor triad':[0,3,7],'Major scale':[0,2,4,5,7,9,11],'Natural minor':[0,2,3,5,7,8,10],'Minor pentatonic':[0,3,5,7,10],'Major seventh':[0,4,7,11],'Dominant seventh':[0,4,7,10]};
export const lessonKey = lesson => 'fingerstyle-v1-'+lesson.id;

// Stage names describe the work here. They are independent of examination grades.
export const exercises = [
  {
    topics:["Guitar notation and finger names", "Find the first three strings and count the beat", "Fret cleanly and alternate i and m", "Play a melody at two volumes", "Shape the end of a phrase", "Follow a tune by ear"],
    id:'pulse', title:'Your first melody', stage:'First position', bpm:50,
    focus:'Alternation and tone',
    entry:'Tune all six strings and play open A on the beat. Review Level 0 if you need help finding it.',
    summary:'Read a melody on the first three strings and shape a quiet answer.',
    theory:'In guitar notation the top three open strings read E5, B4 and G4, from thinnest to thickest. Finger numbers 1 to 4 refer to index through little finger on the fretting hand. On the plucking hand, p is thumb, i index, m middle and a ring.',
    steps:[
      'Start with Werner’s pages 12–25. Locate strings 1, 2 and 3. Count quarters aloud and hold a half note for two beats. Tap the rhythm of the upper part before playing.',
      'Curve the fingertip just behind the fret wire toward the guitar body. Ease off until it buzzes, then add only enough pressure to clear it. Alternate i and m from the large knuckle, releasing toward your palm without landing on another string.',
      'Take one line of the student melody. Repeat with a softer ending, then listen back for a change in loudness without a change in pulse.'
    ],
    nylon:'If the second finger sounds louder, compare i and m on one open string. Equalize their starting distance from the string.',
    expression:'Sing before you pluck. Mark where you naturally take a breath and let the note before it taper.',
    arrange:'Hum the main tune of a favorite film theme and trace its rise and fall with your hand. Follow that voice when the accompaniment enters.',
    checkpoint:'Read a new line in first position, then perform one student melody twice on different days. Keep an even beat through crossings and make one clear change in volume.',
    recall:'How can you make a repeated phrase sound more distant without slowing down?',
    answer:'Displace the string a little less, keep the same beat and listen for a softer attack.',
    study:['fretboard/open','literacy/clef','literacy/durations','rhythm/pulse','ear/direction']
  },
  {
    topics:["Read chord shapes and arpeggios", "Coordinate thumb and fingers", "Change chords without breaking the pulse", "Control ringing notes", "Balance accompaniment against a voice", "Hear the bass and melody separately"],
    id:'arpeggios', title:'Thumb, fingers and chords', stage:'Foundations', bpm:50,
    focus:'Arpeggios and chord changes',
    entry:'Alternate i and m through a short melody without catching adjacent strings.',
    summary:'Support a melody with the thumb, then let a broken chord ring beneath a voice.',
    theory:'A chord sounds several notes together. An arpeggio spreads those same notes over time. In a chord diagram read strings 6 to 1 from left to right. A zero is an open string and x means skip that string.',
    steps:[
      'Learn open strings 6, 5 and 4 by touch. Set p above a low string and i, m, a over 3, 2, 1. Let the thumb travel past the index without colliding. Review Werner’s pages 38–41.',
      'For Waltz, keep the thumb quiet in three. For Dogwood, add a without stiffening the little finger. For Scarborough Fair, check Am (x02210) and Em (022000) separately. Place only the notes you need. Move silently between shapes before sounding the change.',
      'Pick one passage and count its meter. Keep the notes ringing within each shape. Stop old bass notes with the thumb when the harmony changes. Record the change from one beat before it.'
    ],
    nylon:'If a treble note is dead, check the side of the neighboring fretting finger. Curve it a little more before adding pressure.',
    expression:'Try humming over the accompaniment. If the thumb keeps pulling your attention away, let it travel through a smaller distance.',
    arrange:'Listen twice to a soundtrack. First follow its low pulse, then its melody. Describe when they move together.',
    checkpoint:'Play a waltz phrase with a quieter thumb, then sustain a broken chord through a clean change in the fingerstyle accompaniment. Repeat both tomorrow.',
    recall:'Why would preparing every finger on the strings at once spoil a ringing chord?',
    answer:'Touching a vibrating string stops it. Prepare each finger just in time when you need overlap.',
    study:['literacy/tab','rhythm/eighths','theory/notes','theory/triads','ear/quality']
  },
  {
    topics:["Read two voices and dotted notes", "Track independent note lengths", "Play simultaneous attacks and releases", "Balance the thumb with the melody", "Connect notes across strings", "Map the two voices by ear"],
    id:'melody', title:'Two independent voices', stage:'Early solo playing', bpm:50,
    focus:'Sustain and balance',
    entry:'Keep a quiet thumb under moving fingers and read simple treble melodies.',
    summary:'Keep two different note lengths alive with one pair of hands.',
    theory:'Stem directions help separate voices. A sustained note in one part can continue through several attacks in the other. A dot adds half the original duration.',
    steps:[
      'Read Werner’s pages 42–54 for fourth-string notes, eighths and two-part notation. Mark the ends of the bass notes. Tap one hand for each part before you combine them.',
      'Play the melody alone with i and m. Add p silently by touching the correct low string at each entry. Sound it softly on the next pass. Pluck shared attacks together, then stop only the voice whose time has ended.',
      'Read the dotted rhythm on page 57. Record the same phrase with the thumb deliberately too loud, then again with it barely audible. Settle between the two extremes.'
    ],
    nylon:'If the melody stops when the thumb plays, look for a treble finger landing too early or a fretting finger lifting with the bass.',
    expression:'Sing over a recording of your lower part. Place the same breaths and emphasis into your upper line when playing both.',
    arrange:'Map the melody and bass entries in one phrase of a familiar public-domain tune. Mark where the lower part can stay still.',
    checkpoint:'Record one complete two-part study twice, with a clearly singable top line. Enter again from the middle and sustain one voice while stopping the other.',
    recall:'What should happen when a bass rest sits under a held melody note?',
    answer:'Damp only the bass string with the thumb and leave the treble contact undisturbed.',
    study:['literacy/voices','rhythm/independence','rhythm/meter','ear/bass','ear/rhythm']
  },
  {
    topics:["Chord voicings and accidentals", "Identify the melody and bass in a chord", "Move between chords with common fingers", "Join phrases and change tone color", "Bring out a change in harmony", "Choose a playable melody position"],
    id:'polyphony', title:'Chord melody and color', stage:'Developing soloist', bpm:52,
    focus:'Voicings and transitions',
    entry:'Read two voices, find the natural notes on all six strings and change open chords without pausing. Use Werner’s pp. 60–72 and the Volume 2 lessons to fill gaps before graded repertoire.',
    summary:'Carry a tune over changing chords while keeping the inner notes quiet.',
    theory:'The same chord can have several voicings. The highest note can carry the tune even as the lowest note changes. A sharp raises a pitch by one fret, a flat lowers it by one. Check the key signature and local accidentals before choosing fingers.',
    steps:[
      'Study a single chord from the edition. Name its lowest and highest notes. Play them together, then touch the inner strings lightly to hear how much support the melody needs.',
      'Use Carulli to move from blocked chords to broken accompaniment. For Carcassi, compare the third of the parallel major and minor shapes. In Mertz, keep common notes down and prepare only the moving fingers.',
      'Join two small groups by practicing the last change of one into the first of the next. Record one take near the soundhole and another closer to the bridge. Match loudness.'
    ],
    nylon:'When a change breaks the line, find a common finger to retain. If the position changes, release pressure while keeping light directional contact.',
    expression:'Use a round tone for intimacy and a brighter one for clarity. Give a change in harmony a reason to sound different.',
    arrange:'Find two positions for the same melody pitch. Compare which leaves room for a useful bass note and a quiet inner chord tone.',
    checkpoint:'Play one complete graded piece and one contrasting passage. Demonstrate a retained note, a change in tone color and a melody that survives the added harmony.',
    recall:'Why test a voicing with only its outer notes?',
    answer:'You can hear whether the tune and harmonic movement work before inner notes complicate the grip.',
    study:['theory/keys','theory/inversions','fretboard/octaves','fretboard/scale','fretboard/shapes','literacy/signatures']
  },
  {
    topics:["Distinguish slurs, ties and barrés", "Mute bass notes independently", "Hammer-ons, pull-offs and partial barrés", "Shift positions without an accent", "Shape the arrival after a slur", "Find an easier voicing"],
    id:'expression', title:'Slurs, shifts and barrés', stage:'Intermediate', bpm:48,
    focus:'Clean articulation',
    entry:'Maintain a melody over broken chords and identify fingerings, accidentals and rests in both voices.',
    summary:'Move around the neck without letting the hard spots decide your phrasing.',
    theory:'A slur between different pitches asks the fretting hand to produce the next sound. A tie connects the same pitch without a new attack. A barré lets one finger stop several strings at one fret.',
    steps:[
      'In Sor, mark which voice needs to release. Play each separately. For a bass rest, let p return to the vibrating string while the upper voice continues.',
      'For Giuliani, hammer a fingertip close behind its fret without re-plucking. For a descending slur, hold the receiving finger first and release the higher one with a small inward brush. For Sagreras, cover two strings with the side of the index before extending the grip to only the required strings.',
      'Release pressure, look at the new fret, then move the forearm and hand together. Test each contact briefly and let go. Record the shift from a beat before it and compare the volume on both sides.'
    ],
    nylon:'If a barré buzzes, move the index slightly to avoid a joint crease. Use short attempts and rest between them. Stop if anything hurts.',
    expression:'Keep the fast slurred note light. Lean into a meaningful arrival and let the following note relax, even when it needs a harder grip.',
    arrange:'Try two places for an important chord. Which position lets the melody continue through the next change without a leap?',
    checkpoint:'Demonstrate both slur directions, a clean bass rest and a relaxed barré change in the assigned passages. Record one complete study without pausing at the hard spot.',
    recall:'What can make a position change sound like an unwanted accent?',
    answer:'Extra pressure or a harder pluck on landing. Prepare the move sooner and compare the attack with the previous note.',
    study:['fretboard/shifts','ear/intervals','literacy/form','rhythm/gap']
  },
  {
    topics:["Vibrato and rubato", "Prepare a shift and delay the vibrato", "Project a melody with the ring finger", "Stretch time and recover the pulse", "Give each section a distinct character", "Build a fuller return"],
    id:'cinematic', title:'A singing melody', stage:'Interpretation', bpm:48,
    focus:'Vibrato and dynamics',
    entry:'Shift into upper positions, hold a comfortable barré and keep the upper voice clear while the inner fingers move.',
    summary:'Use the color and sustain of nylon strings to give a melody a vocal quality.',
    theory:'Vibrato gently varies a sustained pitch. Rubato lets a phrase move ahead or linger around an underlying pulse. First establish a version in time so you can hear the difference.',
    steps:[
      'Sing the phrase and mark one peak. Find each high note before shifting. On one sustained fretted note, gently rock the hand parallel to the string after the attack. Keep the fingertip in contact.',
      'Learn the top voice with its performance fingering. Add a quiet thumb, then the inner notes. In Romance, isolate the ring finger on the melody. In Sor, check each held chord tone before breaking it up.',
      'Make a steady take. In a second take let one arrival linger and recover the pulse after the breath. Listen without watching. Keep the timing change only if it supports the phrase.'
    ],
    nylon:'Try a softer contact near the fingerboard for a distant sound. Move toward the bridge a little at a time until the line comes into focus.',
    expression:'Give the two sections different characters. Write one word for each, record both and ask someone to describe the change without seeing your words.',
    arrange:'Choose a melody from an earlier lesson. Compare a sparse opening with a fuller return. Keep the volume of the melody consistent.',
    checkpoint:'Play a complete intermediate miniature and a contrasting excerpt on two days. Demonstrate a quiet accompaniment, one planned change of color and a convincing return to tempo.',
    recall:'How can you tell expressive time from hesitation?',
    answer:'You can play the passage steadily first, place the breath deliberately and return to the pulse in more than one take.',
    study:['rhythm/rubato','ear/form','fretboard/register']
  },
  {
    topics:["Ornaments and tremolo", "Fit ornaments into the dance pulse", "Connect chord shapes and explore tremolo", "Restart from different points", "Shape tension over several chords", "Simplify a dense texture"],
    id:'technique', title:'Advanced textures', stage:'Advanced', bpm:45,
    focus:'Ornaments and continuity',
    entry:'Perform a complete intermediate solo with clean shifts, controlled slurs, steady broken chords and planned dynamics.',
    summary:'Sustain tension across a long passage and keep ornaments inside the pulse.',
    theory:'An ornament decorates a structural note. Tremolo creates the impression of a sustained voice through rapid, even repetitions. It is an optional specialization for this path.',
    steps:[
      'Count Adelita in three and identify the structural notes. Play without decoration, then fit each ornament back into its original space. Compare the next downbeat in both versions.',
      'For Bach, check the edition’s tuning and locate the bass movement. Prepare each chord silently. Join two changes at a time while keeping common notes. If exploring tremolo, cycle p–a–m–i slowly with three light treble contacts and a quiet thumb.',
      'Choose a destination several changes away. Make a recording and mark any places where speed or volume rises only because your hand is working harder. Rehearse starting from three different places.'
    ],
    nylon:'Keep the fingertips close to the strings. For tremolo, pause at the first sign of stiffness. Evenness comes before faster repetitions.',
    expression:'Decide which harmony needs the most intensity. Keep the neighboring attacks softer so the phrase has somewhere to grow.',
    arrange:'Test the same phrase as melody with bass and as a fuller texture. Identify one note you can omit to preserve the pulse and the tune.',
    checkpoint:'Perform a complete advanced selection and a contrasting passage. Restart from three landmarks, maintain the phrase through an ornament or chord shift and repeat the performance a week later. Tremolo is optional.',
    recall:'Why practice a decorated phrase without ornaments?',
    answer:'It reveals the pulse and structural melody so the decoration can return without delaying the next beat.',
    study:['theory/sevenths']
  },
  {
    topics:["Reduce a soundtrack to one guitar", "Map the form and choose a key", "Select bass notes and inner voices", "Rehearse, record and revise the full piece", "Create an emotional arc", "Arrange a familiar tune independently"],
    id:'arranging', title:'Cinematic arranging', stage:'Independent mastery', bpm:50,
    focus:'Arranging and performance',
    entry:'Perform contrasting pieces, recover from a missed note, identify a melody and bass by ear and find several playable chord shapes.',
    summary:'Study a film arrangement, then make and perform an independent solo version of a different tune.',
    theory:'A reduction fits the important voices into two hands. The best register leaves the melody audible and enough space below it for bass and selected harmony. The score determines tuning, capo and fingering constraints.',
    steps:[
      'Choose one film study or the free path below. Identify the main sections, sing the melody, locate its range on the guitar and mark the important bass changes. Test two keys or registers before committing.',
      'Keep the melody and a sparse bass. Add a third or seventh where the harmony is unclear. Compare inversions, try an open string for a difficult hold, and remove doubled tones if a shift interrupts the line.',
      'Perform the full form from three independent starting points. Record a complete take, mark one issue in time, balance or direction and revise. Repeat next week without the reference performance.'
    ],
    nylon:'If a stretch stops the melody, move a supporting note to another octave, change the inversion or leave out a doubling. Compare the recordings before deciding.',
    expression:'Write a mood for the opening, change and return. Choose one audible difference in register, attack or density for each. Let silence after the final note belong to the performance.',
    arrange:'Free path · Return to the traditional melody of Au clair de la lune. Work out your own bass and harmony by ear. Make two contrasting sections, document fingering and record your version. Repeat on a second familiar public-domain tune.',
    checkpoint:'Present a continuous three-piece set including a complete arrangement of your own. Explain key, voicings and emotional arc. Get a listener’s feedback, revise and perform again after a week. Transfer the process to an unfamiliar melody without a tutorial.',
    recall:'When does an inner voice earn its place?',
    answer:'When it clarifies harmony, adds meaningful motion or changes the character while the melody remains clear and playable.',
    study:['theory/arrangement']
  }
];
