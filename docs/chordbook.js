// Frets and fingers run from string 6 to 1. Repeated finger 1 marks a barré.
// These are standalone study shapes, independent of any particular arrangement.
const shape = (name, label, frets, fingers, tip) => ({name, label, frets, fingers, tip});
export const shapes = {
  am: shape('Am', 'A minor', 'x02210', '--231-', 'Curve finger 1 so the open high E can ring.'),
  em: shape('Em', 'E minor', '022000', '-23---', 'Keep fingers 2 and 3 close to the wire. Let the top three strings ring.'),
  a: shape('A', 'A major', 'x02220', '--123-', 'Fit three fingertips into fret 2. Listen for C♯ on string 2.'),
  c: shape('C', 'C major', 'x32010', '-32-1-', 'Reach the bass with finger 3. Check that the open G stays clear.'),
  dm: shape('Dm', 'D minor', 'xx0231', '---231', 'Start on open D. Place finger 1 close to the first fret for a clear F.'),
  d: shape('D', 'D major', 'xx0232', '---132', 'Keep the open fourth string clear. The high F♯ gives the chord its major color.'),
  g: shape('G', 'G major', '320003', '21---3', 'Sound the two outside strings separately. Keep the three middle open strings clear.'),
  e: shape('E', 'E major', '022100', '-231--', 'Check the G♯ under finger 1. Compare it with the open G in E minor.'),
  f3: shape('F', 'F major · three strings', 'xx321x', '--321-', 'Play only strings 4, 3 and 2. This gives you F, A and C without a barré.'),
  bdim: shape('Bdim', 'B diminished', 'x23x3x', '-12-3-', 'Pluck only strings 5, 4 and 2. Hear the tension between B and F.'),
  ce: shape('C/E', 'C major · first inversion', '032010', '-32-1-', 'Use the open C shape but include the low E. Listen for the change in bass.'),
  cg: shape('C/G', 'C major · second inversion', '332010', '342-1-', 'Use finger 4 on string 5 so finger 3 can reach the low G.'),
  ce3: shape('C/E', 'First inversion · three strings', 'xx201x', '--2-1-', 'Pluck strings 4 through 2. Let the open G ring between the fretted notes.'),
  cg3: shape('C/G', 'Second inversion · three strings', 'xxx010', '----1-', 'Fret C on string 2. Pluck just the top three strings and listen for G below C.'),
  e7: shape('E7', 'E dominant seventh', '020100', '-2-1--', 'Leave string 4 open. Its D gives the chord a more unsettled sound.'),
  a7: shape('A7', 'A dominant seventh', 'x02020', '--1-2-', 'Arch both fingers high enough for the open G between them.'),
  d7: shape('D7', 'D dominant seventh', 'xx0212', '---213', 'Keep finger 1 on C and let the two outer fingers frame it.'),
  f4: shape('F', 'F major · partial barré', 'xx3211', '--3211', 'Cover the two thinnest strings with finger 1. Check them one at a time.'),
  bm4: shape('Bm/F♯', 'B minor · four strings', 'xx4432', '--3421', 'Start with the three highest strings, then add F♯ on string 4. F♯ is in the bass.'),
  dm5: shape('Dm/A', 'D minor · fifth position', 'xx7765', '--3421', 'Move the four-string minor shape as a unit. The lowest note is A.'),
  e4: shape('E/B', 'E major · upper triad', 'xxx454', '---121', 'Bar strings 3 through 1 at fret 4. Add E at fret 5 on string 2.'),
  b7: shape('B7', 'B dominant seventh', 'x21202', '-213-4', 'Leave string 2 open. Listen for D♯ on string 4 before adding the little finger.'),
  f: shape('F', 'F major · full barré', '133211', '134211', 'Finger 1 stops strings 6, 2 and 1. Let the other fingers do the work in between.'),
  bm: shape('Bm', 'B minor · fifth-string root', 'x24432', '-13421', 'Bar from string 5. Check the B in the bass and F♯ at the top separately.'),
  fs7: shape('F♯7', 'F♯ dominant seventh', '242322', '131211', 'Bar fret 2. Listen for E on string 4 underneath the other fingers.'),
  fsm: shape('F♯m', 'F♯ minor', '244222', '134111', 'Check the A on string 3 under the index before you add fingers 3 and 4.'),
  csm: shape('C♯m', 'C♯ minor', 'x46654', '-13421', 'Place the index at fret 4 from string 5 and listen for E on string 2.'),
  am5: shape('Am', 'A minor · fifth position', '577555', '134111', 'Find A on string 6 first. Compare the high A here with the open E on the first shape.'),
  em7pos: shape('Em', 'E minor · seventh position', 'x79987', '-13421', 'Set the index at fret 7. Check the melody on the first string before filling the grip.'),
  e7pos: shape('E', 'E major · seventh position', 'x79997', '-12341', 'Use separate fingers at fret 9 and leave the high B clear under the index.'),
  g7: shape('G7', 'G dominant seventh', '320001', '32---1', 'Listen to F on string 1 against the open B. Keep both voices clear.'),
  cmaj7: shape('Cmaj7', 'C major seventh', 'x32000', '-32---', 'Leave the second string open. Hear the B just below the root C.'),
  gmaj7: shape('Gmaj7', 'G major seventh', '320002', '31---2', 'Keep the B string open and listen for F♯ on the first string.'),
  am7: shape('Am7', 'A minor seventh', 'x02010', '--2-1-', 'Let the open G ring. Keep the C on string 2 lighter than your top voice.'),
  dm7: shape('Dm7', 'D minor seventh', 'xx0211', '---211', 'Use a short barré for C and F. Release unused pressure after testing each note.'),
  gm: shape('Gm', 'G minor', '355333', '134111', 'Bar at fret 3. Make sure the B♭ on string 3 speaks evenly.'),
  em7: shape('Em7', 'E minor seventh', '020000', '-2----', 'Use just finger 2. Balance the open D against the G above it.'),
  ds2: shape('Dsus2', 'D suspended second', 'xx0230', '---13-', 'Leave string 1 open. Listen for the space created by E instead of the third.'),
  ds4: shape('Dsus4', 'D suspended fourth', 'xx0233', '---134', 'Place the little finger on the high G. Compare the tension with an isolated D major.'),
  as2: shape('Asus2', 'A suspended second', 'x02200', '--12--', 'Leave the B and high E open. Keep both audible over the bass.'),
  cadd9: shape('Cadd9', 'C major with added ninth', 'x32033', '-21-34', 'Listen for D on string 2 and E on string 4. Both belong in this color.'),
  gB: shape('G/B', 'G major · first inversion', 'x20033', '-1--34', 'Start with B on string 5. Leave the low E out so the bass stays clear.'),
  dFs: shape('D/F♯', 'D major · first inversion', '2x0232', '2--143', 'Reach string 6 with finger 2. Skip string 5 with your thumb and keep the open D.')
};

// A level introduces each shape once. Reviews refer back to the same entry.
export const chordLevels = [
  {
    title: 'Find the open strings', learn: [], review: [], preview: ['em', 'am'],
    focus: 'No chords required yet. Learn to read the chart and locate open strings. The first shapes below are a preview for Level 2.',
    study: 'fretboard/open'
  },
  {
    title: 'Keep the melody clear', learn: [], review: [], preview: ['am', 'em', 'a', 'c'],
    focus: 'Your student parts use single notes. No chord changes are required. If you feel ready, preview the fretting fingers one at a time.',
    study: 'literacy/tab'
  },
  {
    title: 'Open chords', learn: ['am', 'em', 'a', 'c'], review: [],
    focus: 'Start with the two minor shapes for the accompaniment task. Compare major and minor by ear, then name the three different notes in C. Pick each string separately.',
    study: 'theory/triads', song: 'scarborough'
  },
  {
    title: 'Bass and melody together', learn: ['dm', 'd', 'g', 'e'], review: ['am', 'em', 'c'],
    focus: 'Use each shape to practice two voices. Sound the lowest and highest strings marked to play. Keep one ringing while you stop the other, then try the same control in the study.',
    study: 'literacy/voices', song: 'fir'
  },
  {
    title: 'Triads and inversions', learn: ['f3', 'bdim', 'ce', 'cg', 'ce3', 'cg3', 'e7', 'a7', 'd7'],
    review: ['c', 'dm', 'em', 'g', 'am', 'd', 'a', 'e'],
    focus: 'Find the seven triads in C major. Compare the bass of each C shape, then bring out its top note. A slash names the bass note. Try the dominant sevenths as separate examples of tension.',
    study: 'theory/inversions', song: 'mertz-roman'
  },
  {
    title: 'Partial barrés and shifts', learn: ['f4', 'bm4', 'dm5', 'e4', 'b7'], review: ['f3', 'dm', 'e', 'e7'],
    focus: 'Start with two strings under the index. Compare the four-string minor grips in different positions. Release pressure before shifting and keep the first attack after the move soft.',
    study: 'fretboard/shifts', song: 'sagreras-86'
  },
  {
    title: 'Full barrés and upper positions', learn: ['f', 'bm', 'fs7', 'fsm', 'csm', 'am5', 'em7pos', 'e7pos'],
    review: ['bm4', 'b7', 'e', 'em', 'a', 'am', 'e4'],
    focus: 'Use short, relaxed attempts. Check the bass and melody first, then add only the inner notes you need. Compare the open and upper E shapes. Stop if anything hurts.',
    study: 'fretboard/register', song: 'sor-35'
  },
  {
    title: 'Seventh chords and moving voices', learn: ['g7', 'cmaj7', 'gmaj7', 'am7', 'dm7', 'gm', 'em7'],
    review: ['d7', 'e7', 'a7', 'b7', 'fs7', 'dm', 'am', 'em', 'c', 'g'],
    focus: 'Compare the seventh in G7 and Gmaj7. Play each grip as a block before separating its voices. These charts use standard tuning. Recheck string 6 if your edition uses drop D.',
    study: 'theory/sevenths', song: 'merry-go-round'
  },
  {
    title: 'Color under a vocal melody', learn: ['ds2', 'ds4', 'as2', 'cadd9', 'gB', 'dFs'],
    review: ['d', 'a', 'g', 'c', 'ce', 'cg', 'am7', 'cmaj7', 'em7', 'dm7'],
    focus: 'Explore these colors as separate shapes. A suspended chord replaces the third. An added ninth keeps it. Choose voicings that leave the melody free. Follow the shapes, tuning and capo in your chosen solo version.',
    study: 'theory/arrangement', song: 'nothing-else-matters'
  }
];

const names = ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','B♭','B'];
const tuning = [4, 9, 2, 7, 11, 4];
export function notesFor({name, frets}) {
  return [...frets].map((f,i) => {
    if (f === 'x') return '×';
    const note = names[(tuning[i] + Number(f)) % 12];
    return note === 'B♭' && name === 'F♯7' ? 'A♯' : note;
  });
}

export function diagram(chord) {
  const frets = [...chord.frets].map(Number);
  const fingers = [...chord.fingers];
  const notes = notesFor(chord);
  const first = Math.max(...frets.filter(Boolean)) <= 4 ? 1 : Math.min(...frets.filter(Boolean));
  const x = i => 32 + 28 * i;
  const y = fret => 44 + 26 * (fret - first);
  const left = fingers.indexOf('1'), right = fingers.lastIndexOf('1');
  const label = frets.map((f,i) => 'String ' + (6-i) + (Number.isNaN(f) ? ' skip' :
    (f ? ' fret ' + f + ' finger ' + fingers[i] : ' open') + ' ' + notes[i])).join('. ');
  return `<svg class="chord-chart" role="img" aria-label="${chord.name}. ${label}" viewBox="0 0 204 165">
    <g class="chart-lines">
      ${frets.map((_,i)=>`<path d="M${x(i)} 31v104" stroke-width="${2-i*.23}"/>`).join('')}
      ${[0,1,2,3,4].map(i=>`<path d="M32 ${31+26*i}h140"/>`).join('')}
    </g>
    ${first === 1 ? '<path d="M30 31h144" stroke="currentColor" stroke-width="4"/>' :
      `<text class="fret-offset" x="13" y="48">${first}fr</text>`}
    ${right > left ? `<path class="chart-bar" stroke-linecap="round" stroke-width="17" d="M${x(left)} ${y(frets[left])}H${x(right)}"/>` : ''}
    ${frets.map((f,i) => f ? `<circle class="chart-dot" cx="${x(i)}" cy="${y(f)}" r="10.6"/>
      <text class="chart-finger" x="${x(i)}" y="${y(f)+4.3}">${fingers[i]}</text>` :
      `<text x="${x(i)}" y="19">${f===0?'○':'×'}</text>`).join('')}
    ${notes.map((n,i)=>`<text class="chart-note" x="${x(i)}" y="156">${n}</text>`).join('')}
  </svg>`;
}
