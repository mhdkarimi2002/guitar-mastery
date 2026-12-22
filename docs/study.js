export const stages = [
  { title: 'Find your bearings', weeks: 'Weeks 1–8', milestone: 'Play a four-bar part from a root chart at a steady pulse. Name and find its notes without a diagram.' },
  { title: 'Connect notes and beats', weeks: 'Weeks 9–16', milestone: 'Read a two-bar phrase, count its eighth notes, and move it to a second position.' },
  { title: 'Follow a progression', weeks: 'Weeks 17–24', milestone: 'Play roots, thirds and fifths over a progression. Recover beat 1 after an offbeat entrance.' },
  { title: 'Read and hear the form', weeks: 'Weeks 25–32', milestone: 'Transcribe two bars, mark the form and compare two rhythms against the same chords.' },
  { title: 'Write your own line', weeks: 'Weeks 33–40', milestone: 'Write four bars with intentional note lengths and approaches. Play them in two keys.' },
  { title: 'Make it stick', weeks: 'Weeks 41–52+', milestone: 'Read a new chart, learn a phrase by ear and record a line. Repeat with a different song each week.' }
];

export const studyRoutine = [
  { title: 'Understand the idea', minutes: 3, icon: 'guide' },
  { title: 'Work the drill', minutes: 7, icon: 'hand' },
  { title: 'Apply and check', minutes: 5, icon: 'journal' }
];

const tracks = [
  {
    id: 'theory', title: 'Music theory', icon: 'theory', summary: 'Understand why bass notes fit chords, and choose your own parts.', tool: 'tools/fretboard',
    lessons: [
      {
        id: 'roots', title: 'Note names and chord roots',
        learn: 'Pitch names repeat every octave. The chord symbol names the root first: C, Cm and C7 all have C as the root. A root on beat 1 is a clear starting point for a bass line.',
        drill: 'Say the roots of C–F–G–C before touching the guitar. Play A-string fret 3, D-string fret 3, E-string fret 3 and A-string fret 3. Count a full bar over each root.',
        apply: 'Write the roots of Am–G–F–E and play them with one note per bar. Away from the guitar, point to each chord and say its root on the click.',
        pass: 'Name and play the roots of both progressions without pausing between bars.',
        recall: 'What root do C, Cm and C7 share?', answer: 'C. The letters and numbers following C describe chord quality and added notes.'
      },
      {
        id: 'intervals', title: 'Semitones and intervals',
        learn: 'Each fret is one semitone. Two semitones are a whole step. A perfect fifth spans seven semitones and an octave spans twelve. Count from the starting note as zero.',
        drill: 'On A, play open A, B♭ at fret 1, B at fret 2, E at fret 7 and A at fret 12. Count the semitones, then find E in a nearby position at D-string fret 2.',
        apply: 'Build root–fifth–octave from G on low E fret 3. Say each interval. Try it from C before opening the fretboard explorer.',
        pass: 'Find a fifth and an octave from A, G and C, and explain how many semitones each spans.',
        recall: 'How many frets make a fifth on one string?', answer: 'Seven. Moving seven frets up one string raises the pitch by a perfect fifth.'
      },
      {
        id: 'triads', title: 'Major and minor triads',
        learn: 'A triad has a root, third and fifth. From the root, a major triad uses offsets 0–4–7 and a minor triad uses 0–3–7. Playing those notes one at a time gives you an arpeggio.',
        drill: 'Play A–C♯–E, then A–C–E. Use open A, fret 4 or 3 on A, and fret 2 on D. Keep the rhythm identical so you can hear what the third changes.',
        apply: 'Build C major (C–E–G) and A minor (A–C–E) from memory. Write a two-bar line over C–Am using only chord tones and starting each bar on its root.',
        pass: 'Explain the difference between the two triads and play a line whose thirds match the chord symbols.',
        recall: 'Which interval changes when a major triad becomes minor?', answer: 'The third becomes one semitone lower. The root and perfect fifth stay in place.'
      },
      {
        id: 'keys', title: 'Major keys and chord numbers',
        learn: 'Number the major scale from 1 to 7. A semitone map from the tonic is 0–2–4–5–7–9–11. Roman numerals describe chords built from those degrees: I, IV and V are major, and vi is minor in a major key.',
        drill: 'Write C D E F G A B and circle degrees 1, 4, 5 and 6. Play the roots for I–V–vi–IV as C–G–A–F. Repeat the same reasoning in G major.',
        apply: 'Write I–V–vi–IV in two keys, then play two bars per chord with a metronome. Say the chord function or number during a rest.',
        pass: 'Write and play C–G–Am–F and G–D–Em–C from their Roman numerals, with no lookup for the roots.',
        recall: 'What chords are I–V–vi–IV in D major?', answer: 'D–A–Bm–G. Those are built on degrees 1, 5, 6 and 4 of D major.'
      },
      {
        id: 'approaches', title: 'Sevenths and approach notes', tool: 'repertoire/ear',
        learn: 'A seventh extends a triad. G7 is G–B–D–F, with a minor seventh above G. A brief note can lead into the next root by step even when it falls outside the current chord.',
        drill: 'Play G–B–D–F and then C. Next play two bars over G7–C. In the first bar, use B or D♭ on the “&” of 4 and resolve to C on the next beat 1.',
        apply: 'Record a roots-only line and a second take with one approach. Compare whether the approach makes the next root easier to hear. Try approaching the same C from below and above.',
        pass: 'Build G7 from its symbol and improvise two short approaches that resolve on time.',
        recall: 'Which note is a semitone above C, and where should it move in this drill?', answer: 'D♭. Resolve it down to C on the next beat 1.'
      },
      {
        id: 'arrange', title: 'Inversions and harmonic choices', tool: 'repertoire/band',
        learn: 'A slash chord specifies the bass note after the slash. In C/E the chord is C major and E is in the bass. In C–C/E–F, that E helps connect the harmony to F by semitone.',
        drill: 'Play one bar per chord for C–C/E–F–G, using C–E–F–G below the chords. Compare it with twice playing C before F. Listen to the approach into F.',
        apply: 'Write four bars from a song or an original chord sequence. Make one roots-only take and a second take with one inversion or approach. Keep the note lengths deliberate.',
        pass: 'Read a slash-chord chart and explain two note choices in your recorded part.',
        recall: 'What should the bass play as the written bass note in D/F♯?', answer: 'F♯, the major third of D. The chord over that bass note is D major.'
      }
    ]
  },
  {
    id: 'ear', title: 'Ear training', icon: 'ear', summary: 'Hear direction, recognize relationships and learn bass lines by listening.', tool: 'tools/ear',
    lessons: [
      {
        id: 'direction', title: 'Higher, lower and the same',
        learn: 'Pitch direction is the first clue when learning a line. Use a hum, whistle or comfortable octave to match the sound. Tapping the beat is a separate job.',
        drill: 'Use Pitch direction in the ear trainer. Pause after each pair and describe the second note. Play two nearby frets on one string and compare them yourself.',
        apply: 'Listen to a short bass phrase from any track. Say its first three pitch movements as higher, lower or same. Sketch an arrow for each movement.',
        pass: 'Identify at least 8 of 10 pitch-direction pairs before looking at the answer.',
        recall: 'If you match a low note in a higher octave, what relationship are you practicing?', answer: 'You preserve its note name and contour. An octave changes the register.'
      },
      {
        id: 'intervals', title: 'Hear fourths, fifths and octaves',
        learn: 'Intervals describe relative distance. Sliding the entire example to another starting note keeps that relationship. Compare the same, then practice with varied starting notes.',
        drill: 'Use Intervals in the ear trainer. Hear the example buttons first, then answer a short set. On the guitar, compare open A to D (fourth), E (fifth) and higher A (octave).',
        apply: 'Start on G instead of A and build those same intervals. Hum or imagine the second note before playing it to check.',
        pass: 'Identify 8 of 10 trainer examples and find the three intervals from two different roots.',
        recall: 'Why can two fifths sound alike even with different starting notes?', answer: 'Both span seven semitones. The pitch distance is the same.'
      },
      {
        id: 'quality', title: 'Hear major and minor',
        learn: 'The third provides the strongest clue to a triad’s major or minor quality. Compare examples with the same root and fifth first so the third is the only change.',
        drill: 'Use Chord quality in the ear trainer. Hear major and minor on one root, then try mixed questions. Play A–C♯–E and A–C–E one note at a time on the guitar.',
        apply: 'Choose a few chord symbols from a song you know. Predict the quality from the chart, then listen to the chord. Check by singing or finding the third.',
        pass: 'Identify at least 8 of 10 triads and play the thirds for A major and A minor.',
        recall: 'How can you check if what you hear over an A root is A major or A minor?', answer: 'Find the third. C♯ supports A major and C supports A minor.'
      },
      {
        id: 'rhythm', title: 'Hear entrances and rests', tool: 'repertoire/pocket',
        learn: 'A rhythm transcription starts with the grid. Mark the beat and subdivisions, then locate the note starts and releases. Keep counting through the rests.',
        drill: 'Listen to Leave a little space with the note grid hidden. Tap the beat for two passes. On the next pass, clap only the bass attacks and say the eighth-note counts.',
        apply: 'Sketch the attack counts for one bar. Reveal the grid and add the releases. Repeat the process with a one-bar fragment from a recording.',
        pass: 'Write the first bar’s starts and mark which parts are held or silent before revealing the grid.',
        recall: 'What do you listen for after identifying a note’s start?', answer: 'Listen for where it stops. Its duration determines whether the following subdivision is held or silent.'
      },
      {
        id: 'transcribe', title: 'Transcribe two bars', tool: 'repertoire/ear',
        learn: 'Separate pulse, rhythm and pitch. First identify the barline and tap the attacks. Find one anchor note with your instrument and use pitch direction and intervals to solve the rest.',
        drill: 'Loop A line to work out with its grid hidden. Clap the rhythm, find the first root and work on two or three notes at a time. Use fretboard audio when you are away from the guitar.',
        apply: 'Write the notes as pitch names and TAB, then reveal the grid to compare. Try a short phrase from another recording and record your version.',
        pass: 'Work out two bars and play them with the demo, including the offbeat entrances.',
        recall: 'What can you do when a fast phrase is hard to identify?', answer: 'Isolate one beat or two notes, slow the loop if you can, and find an anchor pitch before extending it.'
      },
      {
        id: 'harmony', title: 'Follow the bass through a song', tool: 'repertoire/band',
        learn: 'The bass often announces chord changes with a root, but it can use an inversion or a connecting tone. Compare strong beats, repetition and the sound of the chords together.',
        drill: 'Pick a song with a clearly audible bass part. Mark where verse and chorus begin. Hum the first bass note of each bar and find it on the guitar or fretboard tool.',
        apply: 'Write a roots-only sketch for one section. Check it with a chart if you have one, and mark any places where the recorded bass uses a different note.',
        pass: 'Transcribe the main notes of a section and identify at least one place the bass changes register, rhythm or function.',
        recall: 'If the bass plays a note different from the chord root, what should you check?', answer: 'Check the surrounding chord tones, whether it is an inversion, and where the note resolves.'
      }
    ]
  },
  {
    id: 'fretboard', title: 'Fretboard knowledge', icon: 'fretboard', summary: 'Find notes across E–A–D–G and choose positions with purpose.', tool: 'tools/fretboard',
    lessons: [
      {
        id: 'open', title: 'Open strings and first landmarks',
        learn: 'The four thickest nylon strings are E–A–D–G, low to high. They match the note names and positions on a standard bass, an octave higher. Fret 0 means the open string.',
        drill: 'Say and play E–A–D–G without looking. Find the third fret on each: G, C, F and B♭. Use the explorer to check the notes.',
        apply: 'Mix up E, A, D, G, C and F on slips of paper. Find the named note in frets 0–5 and say the string and fret before playing it.',
        pass: 'Name the open strings in both directions and find C on A and F on D without counting every fret.',
        recall: 'Which nylon string matches the note name of bass string 4?', answer: 'The thickest nylon string, string 6. Both are E.'
      },
      {
        id: 'naturals', title: 'Natural notes in frets 0–5',
        learn: 'The natural-note gaps B–C and E–F are one fret. The other neighboring natural notes are two frets apart. Names such as F♯ and G♭ can share a pitch.',
        drill: 'Say the natural notes on each string from fret 0 to fret 5. On E, name E, F, G and A at frets 0, 1, 3 and 5. Check every string with the explorer.',
        apply: 'Name a target in the first five frets, find it without a chart, then verify using the note quiz. Repeat the same notes backward tomorrow.',
        pass: 'Find eight randomly chosen natural notes in frets 0–5 and explain the two natural semitone gaps.',
        recall: 'What is one fret above open E?', answer: 'F. E and F are adjacent natural notes.'
      },
      {
        id: 'shapes', title: 'Octaves, fifths and repeated notes',
        learn: 'The E–A–D–G strings are tuned in perfect fourths. Two strings higher and two frets higher is an octave shape for notes on E and A. Different positions can also produce the exact same pitch.',
        drill: 'Play G on E fret 3 and the higher G at D fret 5. Compare A at low E fret 5 with open A. Find a matched unison for open D on the A string.',
        apply: 'Use the octave shape from C at A fret 3. Then try G in at least two positions and decide which makes your next note easier to reach.',
        pass: 'Show two octave shapes and two unisons. Explain the difference between an octave and a unison.',
        recall: 'Which A-string fret gives the same pitch as open D?', answer: 'Fret 5. A to D is a perfect fourth, or five semitones.'
      },
      {
        id: 'positions', title: 'Map the whole octave',
        learn: 'At fret 12 the open note name repeats one octave higher. Frets 5, 7 and 12 make useful landmarks. Build the map from both ends of a string to reduce counting.',
        drill: 'Name frets 5, 7 and 12 on E and A before checking. Pick a note in frets 6–11 and locate it by moving from the nearest landmark.',
        apply: 'Move a two-bar root pattern between a low position and a higher position. Record both. Listen for changes in register and check that every named root stays the same.',
        pass: 'Name a random fret from 0 to 12 on each string and find three roots in two different places.',
        recall: 'What note name is at fret 12 on the D string?', answer: 'D, an octave above that open string.'
      },
      {
        id: 'keys', title: 'Move lines into new keys',
        learn: 'Moving an interval pattern by the same number of frets transposes it. Open strings can require a new fingering when you shift. Predict the target notes before you move.',
        drill: 'Play G–D–G from E fret 3, A fret 5 and D fret 5. Move the shape up two frets to A–E–A. Name all notes before playing them.',
        apply: 'Choose a two-bar groove in the library. Write the new root and interval offsets for transposing it a whole step up. Find a workable string and fret for each note.',
        pass: 'Play one groove in two keys with the same intervals and rhythm, without relying on an open-string shape.',
        recall: 'How many frets do you move to transpose a line up a whole step?', answer: 'Two frets up for each pitch when you stay on the same strings.'
      },
      {
        id: 'navigation', title: 'Navigate without a diagram', tool: 'repertoire/band',
        learn: 'A useful position keeps the next note within comfortable reach and sets up clean muting. Choose where to play using the upcoming phrase, register and open-string sound.',
        drill: 'Take a four-bar progression. Find every root below fret 5, then try another route that stays around frets 5–9. Shift the hand instead of stretching.',
        apply: 'Play both routes on separate recordings. Choose the route that makes shifts and releases cleaner. Away from the guitar, write two string-and-fret plans for the same phrase.',
        pass: 'Play a new four-bar chart in two positions, name your shifts and explain your preferred route.',
        recall: 'When might a fretted A be easier to use than open A?', answer: 'When it is closer to the next note, gives you easier control of the release, or fits the tone you want.'
      }
    ]
  },
  {
    id: 'literacy', title: 'Music literacy', icon: 'literacy', summary: 'Read bass clef, TAB, rhythm, chord charts and song form.', tool: 'tools/reading',
    lessons: [
      {
        id: 'clef', title: 'Read bass clef',
        learn: 'The bass clef’s dots straddle the F line. Staff lines from bottom to top are G–B–D–F–A, and spaces are A–C–E–G. In standard electric-bass notation, the low open E is written one ledger line below the staff and sounds one octave lower.',
        drill: 'In the Reading lab, identify notes using the F line as a guide. Count up or down by letter with every line or space. Speak each answer before choosing it.',
        apply: 'Write the four open notes E2, A2, D3 and G3 on staff paper or find them in the lab. Say which string you would use for each note.',
        pass: 'Name eight of ten written notes and locate all four open-string notes by sight.',
        recall: 'What do the two dots of a bass clef surround?', answer: 'The F line, the second line from the top.'
      },
      {
        id: 'tab', title: 'Read TAB and note values', tool: 'repertoire/touch',
        learn: 'Four-line bass TAB shows G–D–A–E from top to bottom. A number is a fret and 0 is open. Plain fret numbers tell you where to play. Standard notation or explicit beat counts tell you when to start and stop.',
        drill: 'Read the note-grid positions in Touch and release. Write the same positions as four-line TAB. Count each note duration aloud, including the two-beat hold.',
        apply: 'Write one bar containing an open A quarter note, a C half note and a quarter rest. Play from that written bar the next day without looking at your earlier example.',
        pass: 'Read a note as both a string/fret and a pitch, and distinguish one- and two-beat notes.',
        recall: 'What does 3 on the A line of bass TAB tell you?', answer: 'Play fret 3 on the A string, which is C. Look at rhythm markings or listen to learn its timing.'
      },
      {
        id: 'durations', title: 'Read rests, eighths and ties',
        learn: 'In 4/4 a quarter note or rest occupies one beat, an eighth occupies half a beat and a half note occupies two. A tie joins two notes of the same pitch into one longer sound. A dot adds half the original duration.',
        drill: 'In the Reading lab, count the eighth notes and rests. Tap a quarter-note pulse while saying “1 & 2 & 3 & 4 &”. Try a dotted quarter followed by an eighth and a half note, totaling four beats.',
        apply: 'Write a two-bar rhythm where one note starts on the last “&” and ties over the barline. Clap the rhythm and then play it on open A. Keep the attack on the “&”.',
        pass: 'Read a bar with eighth notes and rests and demonstrate a tie without re-attacking the second written note.',
        recall: 'How long is a dotted quarter in 4/4?', answer: 'One and a half beats. The dot adds an eighth note’s worth of time.'
      },
      {
        id: 'chart', title: 'Read a chord chart and repeats', tool: 'repertoire/roots',
        learn: 'Chord charts give the harmony and form. Bar lines divide the counts. Two chords in one bar need agreed durations. Repeat signs send you back to a marked point. First and second endings replace the ending on the specified pass.',
        drill: 'Write four bars as | C | F | G | C |. Count one bar per chord. Play it twice and call out the bar numbers. Then mark the last bar as a first ending and write a separate G ending for pass two.',
        apply: 'Choose an eight-bar section from a chart. Circle changes, mark where you repeat, and play roots only while saying the count.',
        pass: 'Follow the chart without dropping a bar and take a different ending on the second pass.',
        recall: 'On a second pass, what do you do at a first and second ending?', answer: 'Skip the first ending and play the second ending.'
      },
      {
        id: 'lead-sheet', title: 'Read key signatures and lead sheets',
        learn: 'A key signature applies to the named pitches in every octave until it changes. An accidental alters that line or space within the measure unless canceled. A lead sheet gives melody and chord symbols; you can build a bass part from the symbols.',
        drill: 'Write a G major key signature with F♯ and play G–A–B–C–D–E–F♯–G. Compare a written F natural in one bar with F♯ in the next.',
        apply: 'Sketch a four-bar G–D–Em–C lead sheet with chord symbols and a simple rhythm. Write a separate bass part and check F pitches against the signature.',
        pass: 'Read a short example in G major and play a bass part aligned with the chord symbols.',
        recall: 'What F do you play if G major is written and the note has no accidental?', answer: 'F♯. The key signature supplies the sharp.'
      },
      {
        id: 'write', title: 'Write a part someone can read',
        learn: 'A usable part includes key or accidentals, meter, bar lines, enough rhythm to show releases and a clear form. Align chord symbols above the count where the harmony changes.',
        drill: 'Write four bars of bass in standard notation or rhythm plus TAB. Include a rest, offbeat entrance and held note. Check that the values in each measure add up.',
        apply: 'Set the page aside. Read it the next day as if someone else wrote it, then record a take. Compare the recording with what you intended and edit any ambiguous marks.',
        pass: 'Read your written part cold and play the intended pitches, rhythms and form.',
        recall: 'How do you check that a measure in 4/4 is complete?', answer: 'Add the written note and rest values. Together they occupy four quarter-note beats.'
      }
    ]
  },
  {
    id: 'rhythm', title: 'Rhythm & timing', icon: 'tools', summary: 'Build a steady internal pulse, control note lengths and lock in with drums.', tool: 'tools/practice',
    lessons: [
      {
        id: 'pulse', title: 'Pulse, bar and beat 1',
        learn: 'The beat is the steady pulse. Meter groups beats into bars. In 4/4, count four quarter-note beats and return to 1 without losing the underlying pulse.',
        drill: 'Set the metronome to 60 BPM and four beats. Tap every click and say the four counts. Clap beat 1 only. Then play open A on beats 1 and 3.',
        apply: 'Record four bars. Listen only for how beat 1 lands. Try a bar of silence followed by a bar of playing while you keep tapping the beat.',
        pass: 'Keep four bars at 60 BPM, returning to beat 1 on every bar even after a silent bar.',
        recall: 'What continues while you rest?', answer: 'The pulse and count continue. The instrument is silent.'
      },
      {
        id: 'eighths', title: 'Subdivide and place rests',
        learn: 'Straight eighths divide every beat in half. The numbers are downbeats and each “&” is halfway to the next beat. Subdividing helps time both attacks and releases.',
        drill: 'Use the metronome’s eighth-note setting, then switch to quarter clicks while continuing to count “1 & 2 & 3 & 4 &”. Clap every “&” while tapping the beat with your foot.',
        apply: 'Play open A on 1, the “&” of 2 and 3. First hold until the next attack. Then shorten each note to one eighth. Keep the starts in the same places.',
        pass: 'Play four repeated bars with accurate attacks and two distinct choices of note length.',
        recall: 'Where is the “&” of 3?', answer: 'Halfway between beats 3 and 4.'
      },
      {
        id: 'syncopation', title: 'Syncopation and the backbeat', tool: 'repertoire/pocket',
        learn: 'Syncopation emphasizes a place the listener might expect to be weaker, such as an eighth-note offbeat. A common backbeat is a snare accent on 2 and 4. The kick pattern can vary.',
        drill: 'Use Leave a little space with drums only. Tap beats 2 and 4 with the snare. Clap the “&” of 2 and the “&” of 4 while keeping your foot on the main beats.',
        apply: 'Play a two-bar loop. In bar 1, enter on 1. In bar 2, enter on the “&” of 1. Record it and check that the offbeat falls in the middle of the beat.',
        pass: 'Alternate on-beat and offbeat entrances for four loops without shifting beat 1.',
        recall: 'Where is the usual backbeat in a straight 4/4 rock groove?', answer: 'On beats 2 and 4.'
      },
      {
        id: 'meter', title: 'Three, six and triplets',
        learn: 'In 3/4, three quarter-note beats fill a bar. In common 6/8, six eighths group into two dotted-quarter beats, felt as ONE-two-three FOUR-five-six. A triplet splits one beat into three equal parts.',
        drill: 'Set three beats and quarter clicks for 3/4. Then set two beats and triplet subdivisions to model the two main pulses and their three subdivisions in 6/8. Accent the two pulses.',
        apply: 'Make a two-bar open-note pattern in each meter. Say the main beats while your hand plays subdivisions. For a swing feel in 4/4, try the first and third triplet slots as a starting approximation.',
        pass: 'Clap a bar of 3/4 and a bar of 6/8 with clearly different accent groupings.',
        recall: 'How many main beats do you usually feel in one bar of 6/8?', answer: 'Two. Each main beat contains three eighth-note subdivisions.'
      },
      {
        id: 'sixteenths', title: 'Sixteenths, accents and space',
        learn: 'Sixteenths split each quarter beat into four equal slots, counted “1 e & a”. Playing a few of those slots accurately gives the line motion while leaving space.',
        drill: 'Set the metronome to 50 BPM and sixteenth subdivisions. Count “1 e & a”, then play only 1 and “a” on open A. Move the second attack to “e” and compare.',
        apply: 'Write one bar with a sixteenth pickup into beat 1 of the next bar. Combine it with a sparse roots-only first bar. Record and listen for a rushed pickup.',
        pass: 'Place a pickup and return to beat 1 through four loops at a comfortable tempo.',
        recall: 'Which sixteenth comes one slot before beat 2?', answer: 'The “a” of beat 1.'
      },
      {
        id: 'gap', title: 'Keep time through silence',
        learn: 'An external click gives feedback about your internal pulse. A gap exposes drift. When the click returns, compare where you landed before changing the tempo or rhythm.',
        drill: 'At 60 BPM, set Gap practice to two bars on, two off. Tap quarters through the gaps. Repeat with roots on beats 1 and 3 and listen for where you land when the click returns.',
        apply: 'Try a familiar groove with the same gap. Record the click and your part together if possible. Test a slower tempo or a simpler line and compare the amount of drift.',
        pass: 'Rejoin beat 1 cleanly through three silent gaps and describe which tempo or subdivision helped most.',
        recall: 'What do you compare when the click comes back?', answer: 'Compare your predicted beat 1 with the returning click. If you land early or late, make a smaller adjustment on the next attempt.'
      }
    ]
  }
];

const practiceLinks = {
  'tools/fretboard': 'Open fretboard explorer',
  'tools/ear': 'Open ear trainer',
  'tools/practice': 'Open metronome',
  'tools/reading': 'Open Reading lab'
};

export const studyTracks = tracks.map(track => ({
  ...track,
  lessons: track.lessons.map((lesson, index) => {
    const tool = lesson.tool || track.tool;
    return {
      ...lesson,
      key: 'bass-study-' + track.id + '-' + lesson.id,
      stage: index,
      path: 'study/' + track.id + '/' + lesson.id,
      track: track.id,
      tool,
      toolLabel: practiceLinks[tool] || 'Open practice groove',
      steps: [lesson.learn, lesson.drill, lesson.apply]
    };
  })
}));

export const studyLessons = studyTracks.flatMap(track => track.lessons);
