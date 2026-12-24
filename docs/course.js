// Skill numbers are one-based within the existing level. The order here is the
// teaching sequence. Module IDs remain stable when a lesson moves.
const unit = (id, title, skills, practice, pass, song, optional = false) =>
  ({id, title, skills, practice, pass, song, optional});

export const grades = [
  { title: 'Foundations', levels: [0,1,2], goal: 'Tune up, play a tune and accompany a singer with open chords.' },
  { title: 'Solo fingerstyle', levels: [3,4,5], goal: 'Play a melody and bass together, then add chords, slurs and shifts.' },
  { title: 'Expressive fingerstyle', levels: [6,7,8], goal: 'Play Married Life and Merry-Go-Round of Life, then perform The Last of Us and Nothing Else Matters in full.' }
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
    unit('light-waltz','Married Life · Make the accompaniment dance',[1,2,3,4],
      'Play one phrase with the tune alone. Add the bass, then a short, light accompaniment. Record a bright first statement and a gentler return.',
      'The upper line sings through each release. The return sounds more tender at the same pace.', 'married-life'),
    unit('dance','Adelita · Place an ornament in time',[5,6],
      'Play a plain version in three. Restore the grace notes one by one while tapping the main beats.',
      'The next downbeat falls in the same place with or without the ornament.', 'adelita',true),
    unit('howl','Merry-Go-Round of Life · Carry a long phrase',[7,8,9,10],
      'Play across the most difficult chord change slowly. Choose one high point several changes away, then build to it and come back down.',
      'You can hear the melody through every change. The peak lands where you intended, even without watching your hands.', 'merry-go-round')
  ],
  [
    unit('stillness','The Last of Us · Let silence carry the feeling',[1,2,3,4],
      'Play one phrase twice, changing only when you release the bass. Choose the clearer take. Keep that timing as you join the complete theme.',
      'Your pauses are repeatable, quiet notes speak clearly and the final sound fades cleanly.', 'last-of-us'),
    unit('voice','Nothing Else Matters · Make the guitar sing',[5,6,7,8,9],
      'Hum the vocal line, then play it with quiet support. Connect the intro to the first sung section. Build the full solo, including the ending.',
      'At low playback volume you can follow the vocal melody through the changes and hear a clear lift without rushing.', 'nothing-else-matters'),
    unit('two-solos','Perform both pieces from start to finish',[10,11,12],
      'Record both complete solos without edits. Listen away from the screen. Mark the moment that moved you and the first place the feeling broke. Change one thing and repeat a week later.',
      'Both performances hold together on different days. A listener can describe the contrast, the strongest moment and the ending without seeing your notes.')
  ]
];

// The full solos come later. A first encounter is deliberately small.
export const firstPass = [
  null,
  ['last-of-us','Listen to one phrase and hum it. On one open string, imitate how the sound begins and fades. Decide when the silence should start.'],
  ['nothing-else-matters','Take only the opening motion from the lesson. Try it slowly on the indicated open strings. Keep the thumb quiet enough to hear the highest note.'],
  ['married-life','Tap three gentle beats and hum the tune. Play one short melody fragment alone, then try a single bass entry beneath it.'],
  ['merry-go-round','Find a comfortable phrase in the lesson. Learn just the melody and its bass landing. Save the inner notes for later.'],
  ['nothing-else-matters','Find one slur or shift in your version. Practice through it at half speed, then remove any extra accent on landing.'],
  ['last-of-us','Record the same phrase with a still ending and with delayed vibrato. Keep the one that sounds more exposed and honest.']
];
