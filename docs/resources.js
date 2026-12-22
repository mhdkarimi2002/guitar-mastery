// Publisher pages keep the videos, diagrams and interactive examples together.
const studyBass = (title, path, format = 'Read') =>
  ({ title, provider: 'StudyBass', format, href: 'https://www.studybass.com/lessons/' + path + '/' });
const ableton = (title, path) =>
  ({ title, provider: 'Ableton Learning Music', format: 'Try', href: 'https://learningmusic.ableton.com/' + path + '.html' });
const musicTheory = (title, path, format = 'Read') =>
  ({ title, provider: 'musictheory.net', format, href: 'https://www.musictheory.net/' + path });

export const resources = {
  guitarHold: {
    title: 'Sitting and guitar position', provider: 'This is Classical Guitar', format: 'Watch',
    href: 'https://www.thisisclassicalguitar.com/basic-posture-and-sitting-position-guitar/'
  },
  bassHold: studyBass('Holding the bass', 'bass-technique/holding-the-bass', 'Watch'),
  bassTune: studyBass('How to tune your bass', 'basics/how-to-tune-your-bass', 'Watch'),
  firstBass: {
    title: 'First bass lesson', provider: 'BassBuzz', format: 'Read',
    href: 'https://www.bassbuzz.com/lessons/first-bass-lesson'
  },
  fretboardBasics: {
    title: 'Learn your bass fretboard notes', provider: 'BassBuzz', format: 'Read',
    href: 'https://www.bassbuzz.com/lessons/learn-fretboard'
  },
  pluck: studyBass('Plucking', 'bass-technique/plucking', 'Watch'),
  fret: studyBass('Fretting', 'bass-technique/fretting', 'Watch'),
  mute: studyBass('Open-string muting', 'bass-technique/open-string-muting'),
  crossing: studyBass('String crossing', 'bass-technique/string-crossing'),
  length: studyBass('Legato and staccato', 'bass-technique/legato-and-staccato'),
  role: studyBass('The role of the bass', 'basics/the-role-of-the-bass', 'Watch'),
  alphabet: studyBass('The musical alphabet', 'basics/the-musical-alphabet', 'Watch'),
  pitch: studyBass('Up and down', 'basics/up-and-down', 'Watch'),
  pulse: ableton('Beat and tempo', 'make-beats/beat-and-tempo'),
  bars: ableton('Bars', 'make-beats/bars'),
  time: studyBass('Playing a steady pulse', 'rhythm/playing-a-steady-pulse'),
  eighths: studyBass('The eighth-note subdivision', 'rhythm/the-eighth-note-subdivision'),
  backbeat: ableton('Backbeats', 'make-beats/backbeats'),
  triplets: studyBass('The eighth-note triplet subdivision', 'rhythm/the-eighth-note-triplet-subdivision'),
  meters: studyBass('Simple and compound meters', 'meter/simple-and-compound-meters-duple-and-triple-meters', 'Watch'),
  metronome: studyBass('Metronomes', 'rhythm/metronomes'),
  noteMap: studyBass('Note name memorization method', 'fretboard-notes/studybass-note-name-memorization-method'),
  chromatic: studyBass('The one-octave chromatic scale', 'bass-scales/one-octave-chromatic-scale'),
  roots: studyBass('Roots to chords', 'common-bass-patterns/roots-to-chords'),
  fifths: studyBass('Roots and fifths', 'common-bass-patterns/roots-and-fifths'),
  octaves: studyBass('Octaves', 'common-bass-patterns/octaves'),
  intervals: studyBass('Basic intervals', 'intervals/basic-intervals'),
  intervalsEar: musicTheory('Interval ear training', 'exercises/ear-interval', 'Try'),
  chordEar: musicTheory('Chord ear training', 'exercises/ear-chord', 'Try'),
  triads: musicTheory('Introduction to chords', 'lessons/40'),
  keys: ableton('The I–V–vi–IV progression', 'chords/1-5-6-4'),
  numerals: studyBass('What are major scale diatonic chords?', 'harmony/what-are-major-scale-diatonic-chords'),
  seventh: ableton('Seventh chords', 'advanced-topics/seventh-chords'),
  approach: studyBass('Chromatic approach notes', 'common-bass-patterns/chromatic-approach-notes'),
  slash: studyBass('Slash chords', 'reading-music/slash-chords'),
  form: ableton('Song structure', 'song-structure/song-structure'),
  basslines: ableton('Play with basslines', 'make-basslines/play-with-basslines'),
  rhythmWeight: studyBass('Rhythmic weight', 'harmony/rhythmic-weight'),
  clef: studyBass('Bass clef fretboard notes', 'reading-music/bass-clef-fretboard-notes'),
  tab: studyBass('How to read bass TAB', 'reading-music/how-to-read-bass-tab'),
  values: studyBass('Rhythmic notation', 'reading-music/rhythmic-notation'),
  count: studyBass('How to count rhythms', 'rhythm/how-to-count-rhythms'),
  ties: studyBass('Tied notes', 'reading-music/tied-notes'),
  repeats: studyBass('Repeats and endings', 'reading-music/repeats-and-endings'),
  symbols: studyBass('Reading chord symbols', 'reading-music/reading-chord-symbols'),
  signatures: studyBass('Key signatures', 'reading-music/key-signatures'),
  reading: studyBass('Reading standard notation', 'reading-music/reading-standard-notation')
};

// Each pair specifies a resource and the part to use for the current exercise.
export const starterResources = {
  hold: {
    nylon: [['guitarHold', 'Watch how the body of the guitar is supported and how the neck is angled.']],
    bass: [['bassHold', 'Start with the seated position and check that both wrists feel relaxed.']]
  },
  strings: [
    ['pluck', 'Watch the fingers move across a string, then try a single gentle stroke on open A.']
  ],
  tune: {
    nylon: [['bassTune', 'Watch how the tuner shows sharp or flat. Use the nylon reference A on this page for your target pitch.']],
    bass: [['bassTune', 'Watch the tuner as each string is adjusted. Then use the same method for your open A.']]
  },
  count: [['bars', 'Count along with the four-beat bar before you start the clicks here.']],
  play: [['time', 'Copy the steady pulse, then keep it going during beats 2 and 4 when your guitar is silent.']]
};

// The groups match the three practice steps in each roadmap lesson.
export const levelResources = {
  pulse: [
    [['pulse', 'Tap the beat at a comfortable tempo before you add the note.']],
    [['pluck', 'Copy the gentle stroke with your index finger on open A.']],
    [['length', 'Compare long and short notes, then make the ends of your notes clear in the groove.']]
  ],
  touch: [
    [['fret', 'Watch where the fingertip lands and try it on A-string fret 3.']],
    [['pluck', 'Look for index–middle alternation and listen for equal volume.']],
    [['mute', 'Try the open-string examples slowly and listen for unused strings.']]
  ],
  roots: [
    [['fretboardBasics', 'Use Open Strings and The Money Notes to find C, F and G on the four low strings.']],
    [['roots', 'Follow the roots in the examples, then apply the idea to C–F–G–C.']],
    [['octaves', 'Compare the same note name in two registers before choosing where to play F.']]
  ],
  pocket: [
    [['eighths', 'Clap the examples and keep your foot on the numbered beats.']],
    [['length', 'Compare sustained and short notes with the same attack time.']],
    [['backbeat', 'Hear the kick and snare separately, then locate both in the drums-only loop.']]
  ],
  intervals: [
    [['fifths', 'Find G and its fifth D. Then add the higher G two strings and two frets away.']],
    [['triads', 'Compare the major and minor examples. Play each note separately on your instrument.']],
    [['octaves', 'Move the same shape from G to A and name the notes before playing.']]
  ],
  ear: [
    [['count', 'Use the counting examples to write the attacks before guessing pitches.']],
    [['pitch', 'Watch how pitch moves on a string. Use up, down or same as clues when you find the next note.']],
    [['approach', 'Borrow one half-step approach for the last eighth note before the next root.']]
  ],
  switch: [
    [['firstBass', 'Read Plugging In and Assume the Position before trying the strap and a clean amp sound.']],
    [['crossing', 'Follow the string-crossing examples slowly and listen for extra ringing.']],
    [['mute', 'Try the muting examples before recording the checkpoint through your amp.']]
  ],
  band: [
    [['form', 'Follow the section labels while listening. Then count the bars of your own form.']],
    [['basslines', 'Compare a sparse line and a busier one over the same loop.'],
      ['role', 'Listen for how the bass links the drums to the chord changes.']],
    [['rhythmWeight', 'Listen to how note placement changes the feel. Use one change when you compare your recordings.']]
  ]
};

export const nylonPreviewResources = {
  switch: [
    [['fret', 'Copy the light fretting and release on nylon.']],
    [['alphabet', 'Review E–A–D–G and name those strings before playing.']],
    [['mute', 'Use light fingertip contact while you play the nylon demo.']]
  ],
  band: [
    [['form', 'Count the bars in a verse and a chorus, then sketch your own sections.']],
    [['roots', 'Play just the roots on nylon before adding a fuller chorus part.']],
    [['basslines', 'Try changing the density of the line and listen for how the two versions feel.']]
  ]
};

export const studyResources = {
  theory: {
    roots: [
      ['alphabet', 'Learn the repeating note names and say them before finding each root.'],
      ['roots', 'Use the root examples before playing C–F–G–C.']
    ],
    intervals: [['intervals', 'Find the semitone, fifth and octave in the examples. Count frets from your starting note.']],
    triads: [['triads', 'Compare the major and minor thirds over the same root.']],
    keys: [
      ['numerals', 'See how chords are numbered from the major scale.'],
      ['keys', 'Listen to I–V–vi–IV before playing the roots in C and G.']
    ],
    approaches: [
      ['seventh', 'Find the dominant seventh example and compare it with G–B–D–F.'],
      ['approach', 'Try a half-step above and below the next root.']
    ],
    arrange: [['slash', 'Read the note after the slash as the bass note and try C–E–F–G.']]
  },
  ear: {
    direction: [['pitch', 'Watch how pitch changes on a string, then use Pitch direction in the ear trainer.']],
    intervals: [['intervalsEar', 'In settings, choose perfect fourths, fifths and octaves for a focused drill.']],
    quality: [['chordEar', 'In settings, choose major and minor triads for a focused drill.']],
    rhythm: [['count', 'Use the spoken grid to mark where you hear attacks and silence.']],
    transcribe: [['pitch', 'Review how pitch moves. In the groove demo, find one note first and use direction to work outward.']],
    harmony: [['form', 'Mark the sections in the listening example, then try marking them in your chosen song.']]
  },
  fretboard: {
    open: [['fretboardBasics', 'Use the open-string examples before finding fret 3 on the four thickest strings.']],
    naturals: [['alphabet', 'Watch for the E–F and B–C gaps, then find those pairs in frets 0–5.']],
    shapes: [
      ['octaves', 'Compare the octave shapes on the low strings.'],
      ['fifths', 'Find the fifth from the same root and compare the two shapes.']
    ],
    positions: [['chromatic', 'Trace every fret between open and fret 12, using frets 5 and 7 as landmarks.']],
    keys: [['keys', 'Hear how a progression keeps its relationships, then move your fret pattern two frets.']],
    navigation: [['noteMap', 'Find each root on two strings and compare which route makes the next note easier to reach.']]
  },
  literacy: {
    clef: [['clef', 'Match each open string to its written staff position before using the Reading lab.']],
    tab: [
      ['tab', 'Read which string and fret to play.'],
      ['values', 'Use the note values to work out how long each note lasts.']
    ],
    durations: [
      ['values', 'Compare each note value with its matching rest.'],
      ['ties', 'Read the examples across a barline without attacking a tied note twice.']
    ],
    chart: [
      ['symbols', 'Name the roots before playing the chart.'],
      ['repeats', 'Follow the first and second endings on different passes.']
    ],
    'lead-sheet': [
      ['signatures', 'Find G major and see how its key signature supplies F♯.'],
      ['symbols', 'Read the chord symbols above the melody and sketch the bass roots.']
    ],
    write: [['reading', 'Use the pitch and rhythm examples as a reference. Check that the beats in each bar add up.']]
  },
  rhythm: {
    pulse: [['bars', 'Count the repeating groups of four and listen for where beat 1 returns.']],
    eighths: [['eighths', 'Say every “&” while tapping the numbered beats.']],
    syncopation: [['backbeat', 'Find the snare on 2 and 4, then clap an offbeat against it.']],
    meter: [
      ['meters', 'Compare the main pulses of 3/4 and 6/8.'],
      ['triplets', 'Count each set of three subdivisions evenly.']
    ],
    sixteenths: [['count', 'Use the sixteenth-note counting examples before trying the pickup.']],
    gap: [['metronome', 'Review how to use the click, then turn on Gap practice in Stillnote to check your internal pulse.']]
  }
};
