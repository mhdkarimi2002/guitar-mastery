export const firstSessionSteps = [
  {
    id: 'hold', label: 'Get comfortable', title: 'Hold the instrument',
    intro: 'Sit on a steady chair and let the instrument rest against your body.',
    tasks: [
      'Put both feet on the floor. Rest the body of the instrument on a thigh and angle the neck slightly upward. The neck is the long part with the strings and metal strips.',
      'Let your shoulders drop. Leave your wrists in a comfortable position and keep the hand on the neck loose. Reposition the instrument if you feel yourself reaching or squeezing.',
      'Find the tuning pegs at the end of the neck. Each string runs to one peg. You’ll use them in the tuning step.'
    ],
    check: 'Loosen your grip while keeping a light hand on the neck. Your leg and body can support the instrument so your hands stay free to play.'
  },
  {
    id: 'strings', label: 'Find open A', title: 'Make your first sound',
    intro: 'The second-thickest string is A. Start at the thickest string and move one string toward the thinner ones.',
    tasks: [
      'Find A using the string map. For a standard nylon guitar it’s string 5. On a four-string bass it’s string 3.',
      'Leave the string unpressed along the neck. Gently brush across it once with the tip of your index finger. Listen to the sound ring. Playing a string without pressing the neck is called playing it open.',
      'Touch that same string lightly with your fingertip to stop it. Play and stop it a few times. On a chart, fret 0 means you play the string open.'
    ],
    check: 'Find A again without looking at the map. Play it once, let it ring, then stop it.'
  },
  {
    id: 'tune', label: 'Tune your A', title: 'Match the pitch',
    intro: 'Start by tuning only A. Pitch is how high or low a note sounds.',
    tasks: [
      'Pluck the open A gently and let it ring. Use a clip-on tuner or a phone tuner app set to standard tuning for your instrument. If you have a chromatic tuner, it can read any note.',
      'Follow the A string to its tuning peg. If the tuner shows A and says flat, raise the pitch a little. If it says sharp, lower it a little. Turn the peg a tiny amount and pluck again. If the reading moves farther from the center, turn it the other way.',
      'Play the reference A on this page to hear the target. You can compare it by ear or use your tuner’s display. If the tuner shows a different note and you are unsure how far away you are, use the standard instrument preset or get help before turning the peg further.'
    ],
    check: 'Play A again. With a tuner, look for a centered reading on A. You can do the counting exercise while you arrange help with tuning.'
  },
  {
    id: 'count', label: 'Count four beats', title: 'Find the beat',
    intro: 'A beat is a steady pulse you can tap along with. Here, the metronome makes one click per second.',
    tasks: [
      'Set the instrument down for this step. Start the clicks and listen for the higher click. That marks beat 1.',
      'Say “1, 2, 3, 4” with the clicks. Tap one foot gently on every number. Each group of four beats is called a bar.',
      'Keep counting when the next higher click comes. Return to 1 without adding an extra pause. Try four bars.'
    ],
    check: 'Can you tell where the next 1 will land before you hear it? Repeat this step if you lose count.'
  },
  {
    id: 'play', label: 'Play and leave space', title: 'Play your first bass exercise',
    intro: 'Keep counting with the click. You’ll play A twice in each group of four and leave the other two beats silent.',
    tasks: [
      'On beat 1, play open A. On beat 2, touch the string to stop it. Keep saying every number out loud.',
      'On beat 3, play open A again. On beat 4, touch the string to stop it. A beat where you leave silence is a rest.',
      'Start the pattern again on the next 1. Try four bars. If you lose your place, set the instrument down and count a bar before joining in again.'
    ],
    check: 'Finish when you can find A, play it on 1 and 3, and keep counting through 2 and 4 for four bars.'
  }
];
