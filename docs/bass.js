export const pitchNames = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];

export const tuning = {
  nylon: { label: 'Nylon guitar', strings: [40, 45, 50, 55] },
  bass: { label: '4-string bass', strings: [28, 33, 38, 43] }
};

export function pitchName(midi) {
  return pitchNames[midi % 12];
}

export function openReferenceStrings(mode) {
  const nylon = mode === 'nylon';
  const lowStrings = tuning[mode].strings;
  const notes = nylon ? [...lowStrings, 59, 64] : lowStrings;
  return notes.map((midi, i) => ({
    midi,
    number: notes.length - i,
    name: pitchName(midi),
    label: pitchName(midi) + (Math.floor(midi / 12) - 1)
  }));
}

export const exercises = [
  {
    id: 'pulse', title: 'Find the pulse', focus: 'Timing & clean notes', icon: 'tools', bpm: 60,
    summary: 'Play a single note in time, then make the silence just as intentional.',
    theory: 'A beat is the steady pulse. Four beats make one bar in 4/4. The groove gives beat 1 a low kick and beats 2 and 4 a sharper backbeat. A rest occupies time just like a note.',
    steps: [
      'Put the instrument down. At 60 BPM, say “1, 2, 3, 4” and tap once on each beat. Keep counting when you stop tapping.',
      'Play the open A string on every click, first with just your index finger. Pluck gently across the string. Lightly touch it again halfway to the next click to hear the note end.',
      'Play the two-bar groove. In bar 2, play on 1 and 3 and stay silent on 2 and 4. Record four loops and listen for notes that rush or spill into the rests.'
    ],
    nylon: 'Use the second-thickest string. On guitar it is string 5. Tune the guitar normally to E–A–D–G–B–E. The thickest four strings are your practice set.',
    bass: 'The same open A and rhythm transfer directly. A is string 3 on bass and sounds an octave lower. Start with a light touch and listen for unused strings ringing.',
    checkpoint: 'Play the two bars four times at 60 BPM without losing the count or filling a rest.',
    recall: 'During a rest on beat 2, what is your foot doing?',
    answer: 'It still taps the beat. Silence changes what you play and the pulse stays steady.',
    groove: 'One-note pocket',
    bars: [{ chord: 'A', hits: [[0, 1, 0, .5], [1, 1, 0, .5], [2, 1, 0, .5], [3, 1, 0, .5]] }, { chord: 'A', hits: [[0, 1, 0, .5], [2, 1, 0, .5]] }]
  },
  {
    id: 'touch', title: 'Clean action & muting', focus: 'Plucking & fretting', icon: 'hand', bpm: 60,
    summary: 'Alternate index and middle fingers, fret lightly, and stop notes on purpose.',
    theory: 'The fret fixes the vibrating length of the string. Put your fingertip just behind the metal fret toward the headstock. Extra pressure adds tension and can pull the pitch sharp.',
    steps: [
      'Fret C at fret 3 on A. Press just hard enough to get a clean note. Release pressure while keeping contact, then listen for a clean stop.',
      'Name your plucking fingers i and m. Alternate i–m on one string at 60 BPM. Listen for a matching volume. Move only as much as you need for each note.',
      'Loop the muting drill. Compare the open A and fretted C. Stop the open string with a light touch and test that the low E stays silent when you switch notes.'
    ],
    nylon: 'Keep your plucking wrist neutral. Let your thumb rest lightly if that feels natural. Use fingertip contact to stop open strings and relaxed fretting-hand contact to release fretted notes.',
    bass: 'The heavier strings take longer to settle. Let the plucking thumb damp the lower strings and use the fretting hand to quiet idle higher strings. Use your ears to decide which string needs muting.',
    checkpoint: 'Play four loops at 60 BPM with even i–m attacks, clean fretted notes and quiet rests.',
    recall: 'How do you stop a fretted note without accidentally sounding the open string?',
    answer: 'Release the fretting pressure and keep a light touch on the string.',
    groove: 'Touch and release',
    bars: [{ chord: 'Am', hits: [[0, 1, 0], [1, 1, 3], [2, 1, 0], [3, 1, 3]] }, { chord: 'Am', hits: [[0, 1, 3, 2], [3, 1, 0]] }]
  },
  {
    id: 'roots', title: 'Follow the roots', focus: 'Fretboard & harmony', icon: 'fretboard', bpm: 66,
    summary: 'Locate E, A, D and G, then lead the ear through a chord progression.',
    theory: 'The root gives a chord its name. An Am chord has root A. Play its root as the harmony changes so the listener feels where the chord progression moves.',
    steps: [
      'Say E–A–D–G low to high. Play each open string. Find C on A fret 3, F on D fret 3 and G on low E fret 3.',
      'Read C–F–G–C aloud while clapping the beats. Then play each root on beat 1, hold for two beats and count the two beats of silence.',
      'Play with the groove. Mute between bars. When the loop feels steady, choose a second position for F, such as low E fret 1, and check if it fits the same harmony.'
    ],
    nylon: 'Stay on the four thickest strings and say the root before you play. Look for natural notes first and use a shift if a position feels cramped.',
    bass: 'The C–F–G locations stay the same. Use position shifts instead of stretching across wide low frets. A low root and the same root an octave higher have different weight in the groove.',
    checkpoint: 'Play C–F–G–C from memory and land each root on beat 1 for four loops.',
    recall: 'What root could you play on beat 1 of an F minor chord?',
    answer: 'F. Major and minor change the chord quality. Both F major and F minor have the root F.',
    groove: 'Four-bar roots',
    bars: [{ chord: 'C', hits: [[0, 1, 3, 2]] }, { chord: 'F', hits: [[0, 2, 3, 2]] }, { chord: 'G', hits: [[0, 0, 3, 2]] }, { chord: 'C', hits: [[0, 1, 3, 2]] }]
  },
  {
    id: 'pocket', title: 'Lock in with drums', focus: 'Subdivision & note length', icon: 'tools', bpm: 68,
    summary: 'Count eighth notes, leave space and hear where your attack meets the kick.',
    theory: 'An eighth note splits each beat into two equal parts. Say “1 & 2 & 3 & 4 &”. The ampersand is halfway to the next number. An offbeat entry stays in time when you can still feel the numbered beats.',
    steps: [
      'Clap beats 1 and 3 while saying every “&”. Then clap only the “&” after 2 and keep your foot marking the main beats.',
      'Play the open A on beat 1 and the “&” of beat 2. Compare letting each note ring with stopping it after one eighth note. Keep the starts in the same place.',
      'Play the loop with drums only. Listen to the kick on 1 and 3. Record one take and pick one recurring attack or release to tighten.'
    ],
    nylon: 'Make short notes with light contact rather than a hard slap. The groove comes from steady starts and clear endings, even at low acoustic volume.',
    bass: 'Use a clean amplified sound. Match the kick’s placement at first. Once your timing is reliable, compare longer and shorter releases with the same drum loop.',
    checkpoint: 'Loop the offbeat figure four times at 68 BPM while keeping beat 1 and the rests clear.',
    recall: 'Where does the “&” of 2 fall?',
    answer: 'Exactly halfway between beats 2 and 3 in straight eighths.',
    groove: 'Leave a little space',
    bars: [{ chord: 'Am', hits: [[0, 1, 0, .5], [1.5, 1, 0, .5], [2, 1, 0, 1.5]] }, { chord: 'Am', hits: [[0, 1, 0, 1], [1.5, 1, 0, .5], [2.5, 1, 3, .5], [3, 1, 0, .5]] }]
  },
  {
    id: 'intervals', title: 'Roots, fifths & octaves', focus: 'Shapes & chord tones', icon: 'fretboard', bpm: 66,
    summary: 'Build a bass line from intervals and learn which note makes a chord major or minor.',
    theory: 'One fret is one semitone. A fifth is 7 semitones above the root and an octave is 12. A major third is 4 and a minor third is 3. Root and fifth alone leave the chord’s major/minor quality open.',
    steps: [
      'Play G at low E fret 3, D at A fret 5 and G at D fret 5. Say “root, fifth, octave”. Hear the final G as the same note name higher up.',
      'Try a G major arpeggio as single notes: E-string fret 3, A-string fret 2, A-string fret 5. Lower the B at A fret 2 to B♭ at fret 1 and compare the mood.',
      'Play the groove. Move the root from G to A and find its fifth E and octave A. Shift your hand between positions so it stays relaxed.'
    ],
    nylon: 'Use the four low strings, all tuned a fourth apart. Play arpeggios one note at a time. Keep track of which note is the root as you move the shape.',
    bass: 'The interval shapes transfer exactly in these four strings. The physical distances get bigger. Shift cleanly, mute through the shift and keep ringing notes deliberate.',
    checkpoint: 'Play the groove, then find a root, fifth and octave for both G and A from memory.',
    recall: 'Which interval makes the difference between a major and minor triad?',
    answer: 'The third. The major third is four semitones above the root and the minor third is three.',
    groove: 'Root to octave',
    bars: [{ chord: 'G', hits: [[0, 0, 3], [1, 1, 5], [2, 2, 5], [3, 1, 5]] }, { chord: 'Am', hits: [[0, 0, 5], [1, 1, 7], [2, 2, 7], [3, 1, 7]] }]
  },
  {
    id: 'ear', title: 'Transcribe & create', focus: 'Listening & bass lines', icon: 'ear', bpm: 72,
    summary: 'Hear a short line, find it by ear, then write a variation for the same chords.',
    theory: 'Transcription has two jobs: find where the notes start and end, then identify their pitches. A passing or approach note is brief and leads into the next target. A half-step move creates a clear pull into that target.',
    steps: [
      'Play the demo without watching the grid. Tap beat 1, say the counts and hum the lowest or clearest notes. Work one bar at a time.',
      'Find the first root by trying notes on E and A. Work out the next note by deciding whether the line moves up, down or repeats. Then reveal the grid to compare.',
      'Write a two-bar variation over Am–G. Start each bar on its root. Try replacing one repeated note with an approach note just before the next bar. Record and compare two versions.'
    ],
    nylon: 'Use the notes you already know. Transcribe a bass line up an octave when you need to. Check which notes belong to the bass before trying to match the singer or lead.',
    bass: 'Match the pitch register where possible. Record with clean tone and compare the length and timing of your notes with the demo as well as their pitch.',
    checkpoint: 'Work out one bar by ear and record a two-bar variation whose roots land on beat 1.',
    recall: 'Why can tapping the rhythm first make transcription easier?',
    answer: 'It gives you a map of note starts and rests so you can solve for pitch one event at a time.',
    groove: 'A line to work out',
    bars: [{ chord: 'Am', hits: [[0, 1, 0, 1.5], [2, 1, 3, .5], [2.5, 1, 0, .5], [3.5, 0, 4, .5]] }, { chord: 'G', hits: [[0, 0, 3, 1.5], [2, 1, 5, 1], [3.5, 0, 4, .5]] }]
  },
  {
    id: 'switch', title: 'First week on bass', focus: 'Setup, reach & tone', icon: 'hand', bpm: 60, bassOnly: true,
    summary: 'Set up your bass for a relaxed reach and rebuild familiar drills through a clean amp.',
    theory: 'Electric bass pickups sense string motion. An amp or headphone setup lets you hear sympathetic vibration, changes in attack and uneven note length that are easier to miss acoustically.',
    steps: [
      'With the amp volume low, connect and tune E1–A1–D2–G2. Adjust the strap so you can reach the low frets without bending either wrist deeply. Begin with a clean sound and a low listening volume.',
      'Replay the One-note pocket and the muting drill. Let your plucking thumb rest on a pickup or a lower string. Shift into wider fret positions and release pressure between notes.',
      'Record the groove. Listen for a ringing string during each rest. Isolate that crossing and use the nearest relaxed hand to damp the string. Compare plucking in two locations at the same volume.'
    ],
    preview: 'On nylon, revisit the muting drill. Listen for buzzes, even finger attacks and deliberate releases. Return to this assessment with a four-string bass and a clean amp or headphone setup.',
    bass: 'Use a standard four-string setup. If shopping on a budget, check comfort, tuning stability and whether all frets sound cleanly through an amp. A used bass plus a basic headphone setup can cover these drills.',
    checkpoint: 'Record four loops on bass at 60 BPM with quiet string crossings and a comfortable reach.',
    recall: 'When an unused low string rings after crossing to a higher string, what can you change?',
    answer: 'Try resting your plucking thumb on the low string, keeping the fingers and wrist relaxed.',
    groove: 'Crossing cleanly',
    bars: [{ chord: 'Am', hits: [[0, 1, 0], [1, 2, 2], [2, 1, 3], [3, 1, 0]] }, { chord: 'G', hits: [[0, 0, 3], [1.5, 1, 5, .5], [2, 0, 3]] }]
  },
  {
    id: 'band', title: 'Play for the song', focus: 'Arrangement & musicianship', icon: 'repertoire', bpm: 78, bassOnly: true,
    summary: 'Carry a form, support the chord changes and make dynamic choices with the drums.',
    theory: 'A bass part links rhythm and harmony. A simpler verse can make a busier chorus feel bigger. Clear roots and consistent time matter most when the band relies on your part to hear the form.',
    steps: [
      'Count through the four-bar form. Play only the roots on beat 1 until you can name the next chord without reading.',
      'Make a sparse verse using long roots and a chorus using a few fifths or eighth notes. Lock in with the drums. Leave the last beat clear when a change needs room.',
      'Record two passes of the whole form. Listen for quiet notes, early fills and phrase endings. Change one thing, then retest the next day on a different progression.'
    ],
    preview: 'On nylon, sketch both versions and practice counting the form. Use the same part on bass to compare note length, dynamics and how the instrument fills the low end.',
    bass: 'Keep the amp clean for your first recording. Then rehearse with a drummer or drum track and check whether your line supports the kick and leaves room for the rest of the arrangement.',
    checkpoint: 'Record a full form twice through with distinct verse and chorus parts and reliable downbeats.',
    recall: 'What can you change to make a chorus feel bigger when the chords stay the same?',
    answer: 'Try longer notes, stronger attacks, a higher register or a few more eighth notes. Change one element and listen to the result.',
    groove: 'Under the band',
    bars: [{ chord: 'Am', hits: [[0, 1, 0, 2], [2, 2, 2, 1.5]] }, { chord: 'F', hits: [[0, 0, 1, 2], [2, 1, 3, 1.5]] }, { chord: 'C', hits: [[0, 1, 3, 1.5], [1.5, 2, 5, .5], [2, 3, 0, 1], [3.5, 0, 2, .5]] }, { chord: 'G', hits: [[0, 0, 3, 1], [1, 1, 5, .5], [1.5, 0, 3, .5], [2, 1, 2, 1]] }]
  }
];

export const routine = [
  { title: 'Listen & count', minutes: 3, icon: 'ear' },
  { title: 'Slow technique', minutes: 7, icon: 'hand' },
  { title: 'Play & reflect', minutes: 5, icon: 'journal' }
];

export const lessonKey = lesson => 'bass-' + lesson.id;

export const patterns = {
  'All notes': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  'Root & fifth': [0, 7],
  'Major triad': [0, 4, 7],
  'Minor triad': [0, 3, 7],
  'Major scale': [0, 2, 4, 5, 7, 9, 11],
  'Minor pentatonic': [0, 3, 5, 7, 10]
};
