// Skill numbers are one-based within the existing level. The order here is the
// teaching sequence. Module IDs remain stable when a lesson moves.
const unit = (id, title, skills, practice, pass, song, optional = false) =>
  ({id, title, skills, practice, pass, song, optional});

export const grades = [
  { title: 'Foundations', levels: [0,1,2], goal: 'Tune up, play a tune and accompany a singer with open chords.' },
  { title: 'Solo fingerstyle', levels: [3,4,5], goal: 'Play a melody and bass together, then add chords, slurs and shifts.' },
  { title: 'Cinematic performance', levels: [6,7,8], goal: 'Shape a solo performance and arrange a theme for one guitar.' }
];

export const modules = [
  [
    unit('setup','Set up, tune and play your first note',[1,2,3,4],
      'Sit down with the guitar, find string 5 by touch and play it with your thumb. Tune all six strings and check them again.',
      'You can find and tune open A without gripping the neck for support.'),
    unit('time','Play in time and leave space',[5,6,7],
      'Count aloud at 60 bpm. Play open A on beats one and three and stop it on two and four. Repeat for four bars.',
      'The rests are quiet and you can predict the next downbeat.')
  ],
  [
    unit('touch','Get an even sound with two fingers',[1,7,8,2],
      'Start on one open string. Alternate index and middle, then point to the three open treble notes in the student part.',
      'The two fingers sound equally clear and you can find all three strings.'),
    unit('first-tune','Learn your first melody',[3,4,5,6],
      'Tap the rhythm of the upper line first. Find its fretted notes, count in and play one line slowly.',
      'You finish a line on the beat without adding an accent on repeated notes.', 'ode-joy'),
    unit('cross','Connect a tune across strings',[13,9,10],
      'Sing the first phrase. Isolate one crossing, then play into it from a few notes earlier.',
      'The next note arrives without a gap or an overlap.', 'twinkle'),
    unit('answer','Make the second phrase an answer',[11,12],
      'Record the same phrase twice. Make the second take softer and let its last note fade.',
      'You can hear a clear answer while tapping the same pulse through both takes.', 'au-clair')
  ],
  [
    unit('waltz','Give your thumb a steady pulse',[6,7,8],
      'Count three beats. Play the upper notes first, then add the printed open bass quietly.',
      'The bass supports the waltz without cutting the top notes short.', 'waltz-5'),
    unit('ring','Let a broken chord ring',[9,10,11],
      'Place each finger just before its attack. Count the smaller beats and listen for overlap.',
      'The ring finger stays relaxed and the upper note blends into the pattern.', 'dogwood'),
    unit('open','Build your first four open chords',[2,3,4,5],
      'Open the chordbook and try Am, Em, A and C separately. Name the third of each and check every string.',
      'You can rebuild the grips and hear what makes A major different from A minor.'),
    unit('accompany','Change chords under a voice',[1,12,13,14],
      'Read the opening change in the accompaniment tab. Change silently first, then pluck in time while humming.',
      'Three clean attempts keep the same beat and leave room for the voice.', 'scarborough')
  ],
  [
    unit('hold','Hold one voice while another moves',[1,2,3,4],
      'Trace the two voices separately. Hold the longer sound while adding the moving part.',
      'The long note rings to its written end on two passes.', 'swan'),
    unit('together','Start together and finish separately',[5,6,7],
      'Isolate a shared attack and decide which voice ends first. Record the phrase and listen at low volume.',
      'You hear one attack, two distinct releases and a clear upper line.', 'fir'),
    unit('dots','Fit a dotted rhythm over the bass',[8,9,10],
      'Count the phrase in two. Sing over the bass, then play both parts and try starting halfway through.',
      'The short note fits before the next beat without rushing the bass.', 'birch')
  ],
  [
    unit('broken','Turn a chord into accompaniment',[1,2,7],
      'Check the key. Block the accompaniment notes together, separate them, then bring back the top line.',
      'You can hum the melody while the lower part keeps moving.', 'carulli-241'),
    unit('contrast','Make a change of key audible',[3,4,8,11],
      'Find the changed third and choose a different color for each section. Compare both at equal volume.',
      'The contrast is clear and the transition stays in time.', 'carcassi-59'),
    unit('inner','Fit harmony underneath a tune',[5,6,9,10],
      'Play the outer voices first. Retain shared notes and add one inner pitch at a time.',
      'The top line remains easy to follow after you add the inner notes.', 'mertz-roman')
  ],
  [
    unit('space','Give each voice its own ending',[1,2,3],
      'Mark the last instant of each bass note. Practice the release alone, then add the upper voice.',
      'You can hear the bass rests without gaps in the melody.', 'sor-44'),
    unit('slurs','Connect notes with the fretting hand',[4,5,6],
      'Choose a slur in each direction and prepare the receiving finger. Add the next bass rest.',
      'Both notes speak clearly after one pluck and the thumb stops on time.', 'giuliani-50'),
    unit('move','Move a barré without losing time',[7,8,9,10],
      'Check the small barré one string at a time. Look ahead, release pressure and shift through the phrase.',
      'The landing is quiet, comfortable and on the beat.', 'sagreras-86')
  ],
  [
    unit('sing','Make a high note sing',[1,2,7,8],
      'Record a steady phrase first. Add one delayed vibrato and one deliberate breath at the arrival.',
      'You can repeat the expressive timing and recover the pulse.', 'lagrima'),
    unit('sustain','Keep harmony alive under a moving finger',[3,4],
      'Check the full grip in short attempts. Move one fingertip while keeping the other notes ringing.',
      'No note disappears early and your hand relaxes between changes.', 'sor-35'),
    unit('project','Project the melody above triplets',[5,6,9],
      'Play the melody alone with the ring finger. Add the quieter inner notes and compare the two sections.',
      'The three subdivisions stay even and the tune is clear from a quiet recording.', 'spanish-romance')
  ],
  [
    unit('dance','Decorate a melody without disturbing the dance',[1,2],
      'Play a plain version in three. Restore the grace notes one by one while tapping the main beats.',
      'The next downbeat falls in the same place with or without the ornament.', 'adelita'),
    unit('direction','Build tension across several harmonies',[3,4,5,6,7,10],
      'Check the tuning. Follow the bass, name the changing harmonies and prepare three places to restart.',
      'The phrase builds to one planned peak and you can recover from any landmark.', 'bach-999'),
    unit('tremolo','Explore a sustained tremolo line',[8,9],
      'Keep the three treble contacts even on open strings. Add an easy grip and a single bass change.',
      'The upper voice stays even as the thumb moves. Skip this module if tremolo is outside your goal.', 'recuerdos', true)
  ],
  [
    unit('outline','Find the melody and its bass by ear',[1,2,3,4,5],
      'Use a familiar traditional melody or a film study you own. Map the form, compare two keys and play only the outer parts.',
      'The theme is recognizable with melody and bass alone.', 'oogway'),
    unit('layers','Build a more expressive return',[6,7,8],
      'Add an inner voice to your own arrangement. Decide which low notes should ring and which should leave silence.',
      'The return has more depth and the extra voice leaves the melody clear.', 'fairytale'),
    unit('perform','Arrange and record a complete solo',[9,10,11,12],
      'Plan the peak of your arrangement. Record a complete take, revise one transition and perform it with two other pieces.',
      'You can repeat the set a week later and arrange a second tune without following a tutorial.', 'romantic-flight')
  ]
];
