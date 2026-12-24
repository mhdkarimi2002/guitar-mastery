export const pitchNames = ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
export const tuning = { nylon: {label:'Nylon-string guitar', strings:[40,45,50,55,59,64]} };
export const pitchName = midi => pitchNames[(midi%12+12)%12];
export const openReferenceStrings = () => tuning.nylon.strings.map((midi,i)=>({midi,number:6-i,name:pitchName(midi),label:pitchName(midi)+(Math.floor(midi/12)-1)}));
export const routine = [{title:'Understand & warm up',minutes:3,icon:'ear'},{title:'Slow deliberate practice',minutes:7,icon:'hand'},{title:'Apply & record',minutes:5,icon:'journal'}];
export const patterns = {'All notes':[0,1,2,3,4,5,6,7,8,9,10,11],'Root & fifth':[0,7],'Major triad':[0,4,7],'Minor triad':[0,3,7],'Major scale':[0,2,4,5,7,9,11],'Natural minor':[0,2,3,5,7,8,10],'Minor pentatonic':[0,3,5,7,10],'Major seventh':[0,4,7,11],'Dominant seventh':[0,4,7,10]};
export const lessonKey = lesson => 'fingerstyle-v1-'+(lesson.id === 'phrasing' ? 'cinematic' : lesson.id);

// Stage names describe the work here. They are independent of examination grades.
export const exercises = [
  {
    id:'pulse', title:'Your first melody', stage:'First position', bpm:50,
    focus:'Alternation and tone',
    entry:'Tune all six strings and play open A on the beat. Review Level 0 if you need help finding it.',
    summary:'Play a simple melody and explore how a single note fades in The Last of Us.',
    steps:[
      'Start with Werner’s pages 12–25. Locate strings 1, 2 and 3. Count quarters aloud and hold a half note for two beats. Tap the rhythm of the upper part before playing.',
      'Curve the fingertip just behind the fret wire toward the guitar body. Ease off until it buzzes, then add only enough pressure to clear it. Alternate i and m from the large knuckle, releasing toward your palm without landing on another string.',
      'Take one line of the student melody. Repeat with a softer ending, then listen back for a change in loudness without a change in pulse.'
    ],
    nylon:'If the second finger sounds louder, compare i and m on one open string. Equalize their starting distance from the string.',
    expression:'Sing before you pluck. Mark where you naturally take a breath and let the note before it taper.',
    arrange:'Hum the main theme of The Last of Us and trace its rise and fall with your hand. Follow that voice when the accompaniment enters.',
    checkpoint:'Read a new line in first position, then perform one student melody twice on different days. Keep an even beat through crossings and make one clear change in volume.',
    recall:'How can you make a repeated phrase sound more distant without slowing down?',
    answer:'Displace the string a little less, keep the same beat and listen for a softer attack.',
    study:['fretboard/open','literacy/clef','literacy/durations','rhythm/pulse','ear/direction']
  },
  {
    id:'arpeggios', title:'Thumb, fingers and chords', stage:'Foundations', bpm:50,
    focus:'Arpeggios and chord changes',
    entry:'Alternate i and m through a short melody without catching adjacent strings.',
    summary:'Learn four open chords and try the opening finger movement of Nothing Else Matters.',
    steps:[
      'Learn open strings 6, 5 and 4 by touch. Set p above a low string and i, m, a over 3, 2, 1. Let the thumb travel past the index without colliding. Review Werner’s pages 38–41.',
      'For Waltz, keep the thumb quiet in three. For Dogwood, add a without stiffening the little finger. For Scarborough Fair, check Am (x02210) and Em (022000) separately. Place only the notes you need. Move silently between shapes before sounding the change.',
      'Pick one passage and count its meter. Keep the notes ringing within each shape. Stop old bass notes with the thumb when the harmony changes. Record the change from one beat before it.'
    ],
    nylon:'If a treble note is dead, check the side of the neighboring fretting finger. Curve it a little more before adding pressure.',
    expression:'Try humming over the accompaniment. If the thumb keeps pulling your attention away, let it travel through a smaller distance.',
    arrange:'Listen twice to Nothing Else Matters. First follow its low pulse, then its melody. Describe when they move together.',
    checkpoint:'Play a waltz phrase with a quieter thumb, then sustain a broken chord through a clean change in the fingerstyle accompaniment. Repeat both tomorrow.',
    recall:'Why would preparing every finger on the strings at once spoil a ringing chord?',
    answer:'Touching a vibrating string stops it. Prepare each finger just in time when you need overlap.',
    study:['literacy/tab','rhythm/eighths','theory/notes','theory/triads','ear/quality']
  },
  {
    id:'melody', title:'Two independent voices', stage:'Early solo playing', bpm:50,
    focus:'Sustain and balance',
    entry:'Keep a quiet thumb under moving fingers and read simple treble melodies.',
    summary:'Keep the melody ringing while the bass releases. Try it in Married Life.',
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
    id:'polyphony', title:'Chord melody and color', stage:'Developing soloist', bpm:52,
    focus:'Voicings and transitions',
    entry:'Read two voices, find the natural notes on all six strings and change open chords without pausing. Use Werner’s pp. 60–72 and the Volume 2 lessons to fill gaps before graded repertoire.',
    summary:'Balance the outer voices in a short passage of Merry-Go-Round of Life.',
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
    id:'expression', title:'Slurs, shifts and barrés', stage:'Intermediate', bpm:48,
    focus:'Clean articulation',
    entry:'Maintain a melody over broken chords and identify fingerings, accidentals and rests in both voices.',
    summary:'Make a change in Nothing Else Matters sound as smooth as the notes around it.',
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
    id:'phrasing', title:'A singing melody', stage:'Interpretation', bpm:48,
    focus:'Vibrato and dynamics',
    entry:'Shift into upper positions, hold a comfortable barré and keep the upper voice clear while the inner fingers move.',
    summary:'Shape the decay of a note in The Last of Us. Compare stillness with gentle vibrato.',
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
    id:'waltzes', title:'Two waltzes, two moods', stage:'Interpretation', bpm:45,
    focus:'Lift, color and direction',
    entry:'Play a singing melody over soft moving notes. Choose one lesson per song and check its tuning and capo before playing.',
    summary:'Give Married Life a light step and carry a longer, sweeping line through Merry-Go-Round of Life.',
    steps:[
      'Start with Married Life. Tap three, hum a short phrase and make the bass land gently. Keep the tune ringing while the other fingers release.',
      'In Merry-Go-Round of Life, play only the melody and bass. Add the inner voices quietly and let the phrase grow across the changes. Use Adelita only if you want extra work on ornament timing.',
      'Record the same length of each piece. Ask someone which sounds playful and which feels like it is reaching for something. Adjust attack or note length before changing speed.'
    ],
    nylon:'Try a slightly firmer fingertip release for a light bounce. For a rounder answer, move closer to the fingerboard and listen to the decay.',
    expression:'Give the two waltzes different characters. Keep the pulse steady and change the length of the supporting notes first.',
    arrange:'Hum the part you want a listener to remember. On playback, check that it stays audible when the accompaniment gets busier.',
    checkpoint:'Play both waltzes from beginning to end in your chosen versions. Keep a light pulse in Married Life and make one long build and release in Merry-Go-Round of Life. Adelita is optional.',
    recall:'How can you make a waltz feel lighter without speeding up?',
    answer:'Shorten the supporting notes and keep the melody connected over the same pulse.',
    study:['theory/sevenths']
  },
  {
    id:'performance', title:'The Last of Us & Nothing Else Matters', stage:'Solo performance', bpm:50,
    focus:'Restraint, vocal phrasing and dynamics',
    entry:'Choose one complete solo version of each piece. Follow its tuning, capo and fingering. The goal is to make both pieces sound like you.',
    summary:'Perform The Last of Us with space and restraint. Bring the vocal line and full dynamic range to Nothing Else Matters.',
    steps:[
      'The Last of Us · Start with a sparse phrase. Mark the moment each bass note ends. Keep the melody alive, then let the silence last exactly as long as you intend.',
      'Nothing Else Matters · Start beyond the intro. Sing the vocal line and play it alone. Add the bass and inner notes at a lower volume. Join the surrounding sections.',
      'Make a complete take of one piece. Listen without watching. Mark one beautiful moment and one distraction. Repair only that transition and repeat the take. Alternate pieces between sessions.'
    ],
    nylon:'Bring out the melody by softening your thumb first. If you want more intensity, move a little toward the bridge and use a firmer release. Keep the wrist relaxed.',
    expression:'For The Last of Us, try saying less. For Nothing Else Matters, imagine a singer taking a breath before the loudest line. Keep the beginning soft enough to make room for that lift.',
    arrange:'Play your recording quietly. Can you follow the tune, feel the pulse across the pauses and tell where the energy changes?',
    checkpoint:'Record two complete, unedited performances of each piece a week apart. Keep the tune clear, the joins quiet, the timing deliberate and the ending controlled. Ask a listener where the emotion changed and compare their answer with your plan.',
    recall:'Does the listener hear the emotional peak where you intended it?',
    answer:'Compare two takes at equal volume. If the peak comes at a difficult grip, reduce that accent and prepare the change sooner.',
    study:['theory/arrangement']
  }
];
