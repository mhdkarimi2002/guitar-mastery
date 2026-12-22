export const writtenNotes = [
  ['E2', 40], ['F2', 41], ['G2', 43], ['A2', 45], ['B2', 47], ['C3', 48], ['D3', 50],
  ['E3', 52], ['F3', 53], ['G3', 55], ['A3', 57], ['B3', 59], ['C4', 60]
];

export const readingBars = [
  { title: 'Quarters and a half note', events: [
    { note: 'A2', length: 1 }, { note: 'C3', length: 1 }, { note: 'D3', length: 2 }
  ] },
  { title: 'Eighth notes and a rest', events: [
    { note: 'E2', length: .5 }, { note: 'G2', length: .5 }, { length: 1 },
    { note: 'A2', length: 1 }, { note: 'C3', length: .5 }, { note: 'D3', length: .5 }
  ] },
  { title: 'An offbeat tied into beat 3', events: [
    { note: 'A2', length: 1 }, { length: .5 }, { note: 'B2', length: .5, tie: true },
    { note: 'B2', length: 1 }, { note: 'D3', length: 1 }
  ] }
];

export function readingTimeline(events) {
  let beat = 0;
  let previousTied = false;
  const attacks = [];
  for (const { note, length, tie } of events) {
    if (note) {
      if (previousTied) attacks.at(-1).length += length;
      else attacks.push({ beat, midi: writtenNotes.find(([name]) => name === note)[1], length });
    }
    beat += length;
    previousTied = tie;
  }
  return attacks;
}

function pitchY(note) {
  return 92 - 6 * writtenNotes.findIndex(([name]) => name === note);
}

function noteShape({ note, length }, x) {
  if (!note) {
    if (length === .5) return `<path d="M${x - 2} 51q9 7 15-3l-9 24" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${x - 3}" cy="50" r="3" fill="currentColor"/>`;
    return `<path d="M${x + 1} 40l8 13-7-7 6 13-8 4 5 10c-12-5-8-13-2-12l-7-10 7 2Z" fill="currentColor"/>`;
  }

  const y = pitchY(note);
  const up = y >= 56;
  const stemX = x + (up ? 7 : -7);
  const stemEnd = y + (up ? -31 : 31);
  const ledger = y <= 20 || y >= 92 ? `<path d="M${x - 12} ${y}h24" stroke="currentColor" stroke-width="1.25"/>` : '';
  const flag = length === .5 ? `<path d="M${stemX} ${stemEnd}q12 ${up ? 7 : -7} 11 ${up ? 18 : -18}" fill="none" stroke="currentColor" stroke-width="2.4"/>` : '';
  return ledger +
    `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="5" transform="rotate(-17 ${x} ${y})" fill="${length === 2 ? 'var(--surface)' : 'currentColor'}" stroke="currentColor" stroke-width="2"/>` +
    `<path d="M${stemX} ${y}V${stemEnd}" stroke="currentColor" stroke-width="1.6"/>` + flag;
}

export function staff(events, { quiz = false, counts = false, reveal = false } = {}) {
  const width = quiz ? 190 : 485;
  const positions = quiz ? [114] : [109, 156, 203, 250, 297, 344, 391, 438];
  let slot = 0;
  const marks = events.map(event => {
    const x = positions[slot];
    let tie = '';
    if (event.tie) {
      const y = pitchY(event.note) + 8;
      tie = `<path d="M${x + 3} ${y}q24 15 ${positions[slot + 1] - x - 5} 0" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
    }
    slot += event.length * 2;
    return noteShape(event, x) + tie;
  }).join('');
  const text = events.map(({ note, length, tie }) => {
    const value = length === .5 ? 'eighth' : length === 1 ? 'quarter' : 'half';
    return [note || 'rest', value, tie ? 'tied to next note' : ''].filter(Boolean).join(' ');
  }).join(', ');
  return `<svg class="staff ${quiz ? 'single' : ''}" viewBox="0 0 ${width} ${counts ? 126 : 109}" role="img"
    aria-label="${quiz && !reveal ? 'A single note on a bass clef staff. Identify its pitch.' : 'Bass clef staff. ' + text}">
    <path d="${[32, 44, 56, 68, 80].map(y => `M10 ${y}H${width - 11}`).join('')} M${width - 11} 32V80" fill="none" stroke="currentColor" stroke-width="1"/>
    <path d="M19 48c-1-8 5-15 13-15 8 0 14 5 14 13 0 10-12 21-27 26 11-7 20-17 20-27 0-5-3-9-8-9-5 0-8 5-6 10Z" fill="currentColor"/>
    <circle cx="23" cy="46" r="4.3" fill="currentColor"/><circle cx="53" cy="38" r="2.2" fill="currentColor"/><circle cx="53" cy="50" r="2.2" fill="currentColor"/>
    ${quiz ? '' : '<text x="79" y="53" font-size="24" font-weight="700" fill="currentColor">4</text><text x="79" y="77" font-size="24" font-weight="700" fill="currentColor">4</text>'}
    ${marks}
    ${counts ? ['1', '&amp;', '2', '&amp;', '3', '&amp;', '4', '&amp;'].map((count, i) =>
      `<text x="${positions[i]}" y="112" text-anchor="middle" fill="currentColor" font-size="13">${count}</text>`
    ).join('') : ''}
  </svg>`;
}
