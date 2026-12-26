export const pitchNames = ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
export const tuning = { nylon: {label:'Standard tuning', strings:[40,45,50,55,59,64]} };
export const pitchName = midi => pitchNames[(midi%12+12)%12];
export const openReferenceStrings = () => tuning.nylon.strings.map((midi,i)=>({midi,number:6-i,name:pitchName(midi),label:pitchName(midi)+(Math.floor(midi/12)-1)}));
export const routine = [{title:'Understand the idea',minutes:3,icon:'ear'},{title:'Apply the skill',minutes:7,icon:'hand'},{title:'Play and review',minutes:5,icon:'journal'}];
export const patterns = {'All notes':[0,1,2,3,4,5,6,7,8,9,10,11],'Root & fifth':[0,7],'Major triad':[0,4,7],'Minor triad':[0,3,7],'Major scale':[0,2,4,5,7,9,11],'Natural minor':[0,2,3,5,7,8,10],'Minor pentatonic':[0,3,5,7,10],'Major seventh':[0,4,7,11],'Dominant seventh':[0,4,7,10]};
Object.assign(patterns, {'Major pentatonic':[0,2,4,7,9], 'Blues':[0,3,5,6,7,10], 'Minor seventh':[0,3,7,10]});
export const lessonKey = lesson => 'foundation-v2-'+lesson.id;
export const grades = [
  {title:'Year 1 · Foundations',levels:[0,1,2,3,4],goal:'Play a complete song in time, keep unused strings quiet and learn a melody by ear.'},
  {title:'Year 2 · Blues & jazz',levels:[5,6],goal:'Keep a blues shuffle going, then accompany and solo on a jazz standard.'},
  {title:'Electric & live',levels:[7,8],goal:'Control pitch and amplified tone. React to real musicians and prepare a working set.'}
];
// Listening references grouped by level.
const repertoire = [
 ['Hot Cross Buns','Traditional','Three pitches','Complete melody','Hum each phrase. Find its pitches on one string and count the longer notes.','Play through with no extra pauses.'],
 ['Mary Had a Little Lamb','Traditional','Steady pulse','Complete melody','Clap each phrase and then pick it. Keep the pulse steady when notes repeat.','Use a count-in and hold the ending.'],
 ['Twinkle Twinkle Little Star','Traditional','String changes','Complete melody','Map the repeated sections. Choose a comfortable spot for the largest jump.','Mute the previous string on each crossing.'],
 ['Frère Jacques','Traditional','Alternate picking','Complete melody','Keep down and up motion small. Repeat each phrase at the same volume.','Maintain even attacks.'],
 ['Row Row Row Your Boat','Traditional','Subdivisions','Complete melody','Sing the faster syllables against the main beat, then pick them.','Hold tempo as note lengths change.'],
 ['Oh Susanna','Stephen Foster','Position changes','Verse and chorus','Work the jump between sections slowly, then add a count-in.','Shift without a break in time.'],
 ['Amazing Grace','Traditional','Intervals','One complete verse','Sing the first interval and find it in two places. Write the melody from memory.','Check your transcription by playing it back.'],
 ['Scarborough Fair','Traditional','Tonal center','One complete verse','Hum the home note. Compare it to the last note and listen for modal color.','Explain which pitch feels like home.'],
 ['Auld Lang Syne','Traditional','Transposition','Verse and refrain','Learn the pickup and form. Move the melody to a second key.','Perform it in both keys.'],
 ['When the Saints Go Marching In','Traditional','Phrasing','One full statement and variation','Record a simple chord backing. Play the tune then vary the rhythm of one idea.','Rejoin the backing without stopping.'],
 ['Sweet Little Angel','B.B. King','Call and response','First vocal verse','Count through a vocal line. Answer in the gap with two notes of your own.','Stop before the next vocal entry.'],
 ['Every Day I Have the Blues','B.B. King','Shuffle time','First chorus','Count the changes, then practice your own shuffle in E away from the recording.','Keep the shuffle going at the turnaround.'],
 ['Chains and Things','B.B. King','Melodic replies','First two guitar replies','Compare their starting beats. Answer each with your own idea in a comfortable key.','Make two different replies from three notes.'],
 ['Stormy Monday','T-Bone Walker','Backing a singer','First verse','Follow a chart for the chosen version. Play small chords in the spaces around the voice.','Stay under the vocal and catch the turnaround.'],
 ['The Thrill Is Gone','B.B. King','Minor blues','One verse and turnaround','Mark where the minor blues differs from the E practice chart. Play roots, then short chord accents.','Follow the actual last four bars without drifting.'],
 ['Need Your Love So Bad','Fleetwood Mac','Slow blues dynamics','One vocal section','Give each vocal line room. Use short slides on nylon and listen for changes in intensity.','Make one reply noticeably quieter without losing pulse.'],
 ['Idle Moments','Grant Green','Space and pulse','Opening melody','Tap through the sustained notes. Hum a phrase and find its starting pitch on one string.','Keep tapping through every rest.'],
 ['Autumn Leaves','Cannonball Adderley','Melody from memory','One complete statement','Choose an easy lead sheet. Sing each phrase, pick it slowly and join phrases in pairs.','Return to the first bar without a prompt.'],
 ['Midnight Blue','Kenny Burrell','Attack and decay','Opening guitar phrases','Compare picking near the neck and bridge. Leave a full breath between ideas.','Play a soft line with clear note endings.'],
 ['Blue Bossa','Kenny Dorham','Straight eighths','First theme','Mark the key change on your chart. Practice the roots before adding short chord strokes.','Keep the rhythm even across both keys.'],
 ['C Jam Blues','Duke Ellington','Jazz blues','Head and first chorus','Use the changes on your chosen chart. Trade four bars with a partner or recording.','Return to the theme together.'],
 ['Misty','Erroll Garner','Ballad phrasing','First A section, then bridge','Pick the melody separately from your backing. Let the final note of each phrase breathe.','Find the bridge by ear and return on time.'],
 ['Sweet Sixteen','B.B. King','Bend accuracy','One live vocal response','Sing the arrival pitch. Practice a bend to that pitch separately on electric and mute the release.','Match the intended pitch before adding vibrato.'],
 ['In a Sentimental Mood','Duke Ellington & John Coltrane','Electric ballad tone','Opening statement','Try the neck pickup and a clean amp. Play a single-note melody over soft backing.','Keep long notes steady without stray strings.'],
 ['The Supernatural','Peter Green','Controlled sustain','Opening instrumental passage','Compare picked attacks and muted endings at comfortable volume. Create an original reply.','End every sustained note on purpose.'],
 ['Still Got the Blues','Gary Moore','Long solo arc','A contrasting solo section','Map the dynamic peak. Practice reaching your own target notes with bends or slides.','Build intensity without rushing.'],
 ['My Funny Valentine','Jim Hall & Bill Evans','Duo communication','First exchange','Trade melody and backing roles with a partner. Respond to one change in dynamics.','Leave room for the other player.'],
 ['Round Midnight','Thelonious Monk','After-hours set','Full form','Rehearse a count-in, theme, improvisation and cued ending with a rhythm section.','Recover from a missed change at the next section.']
];
const ids = ['pulse','technique','musicianship','integration','blues','jazz','electric','stage'];
const offsets=[0,3,6,8,10,16,22,24,28];
export const songSets = ids.map((level,i)=>({level,songs:repertoire.slice(offsets[i],offsets[i+1]).map(([title,artist,focus,section,play,check],j)=>{
 const id=title.toLowerCase().replaceAll(' ','-');
 return {id,title,artist,focus,section,play,check,listen:i===7?['Decay and silence','Arc of the solo','Space between players','Cadence and release'][j]:j?'Notice the note lengths and how the melody relates to the beat.':'Notice the gaps between phrases and where each reply lands.',label:'Find recording on YouTube',recording:'https://www.youtube.com/results?search_query='+encodeURIComponent(artist+' '+title),number:offsets[i]+j+1};
})}));
export const alternateScores = {};
export const firstPass = [];

// Stable skill IDs keep progress independent of display order.
const plan = [
  ["Weeks 1–2", "Your first session", "Tune the guitar and pick one clear note on each click for four bars.", "", "", [
    ["s0-0", "Know the parts of your guitar", "fretboard/open"],
    ["posture", "Hold the guitar comfortably", "fretboard/open"],
    ["s0-1", "Hold a pick", "fretboard/open"],
    ["strings", "Name the open strings", "fretboard/open"],
    ["tune", "Tune all six strings", "fretboard/open"],
    ["s1-0", "Fret a clear note", "fretboard/open"],
    ["pulse", "Keep time with a metronome", "rhythm/pulse"],
  ]],
  ["Weeks 3–13", "First chords and clean changes", "Change between D and A for eight bars without pausing or sounding unwanted strings.", "What does an X above a chord diagram mean?", "Leave that string silent.", [
    ["boxes", "Read a chord diagram", "fretboard/open"],
    ["open-d", "D major", "fretboard/open"],
    ["open-a", "A major", "fretboard/open"],
    ["changes", "Change between D and A", "rhythm/pulse"],
    ["down", "Strum steady downstrokes", "rhythm/pulse"],
    ["two", "Play a two-chord song", "rhythm/pulse"],
    ["open-e", "E major", "rhythm/pulse"],
    ["mute", "Mute unused strings", "rhythm/pulse"],
  ]],
  ["Months 4–6", "Rhythm and chord control", "Switch between major and minor chords, keep the upstrokes even and stop on cue.", "Where does the upstroke fall in even eighths?", "Halfway between beats.", [
    ["open-em", "E minor", "ear/quality"],
    ["open-am", "A minor", "ear/quality"],
    ["open-dm", "D minor", "ear/quality"],
    ["open-c", "C major", "ear/quality"],
    ["open-g", "G major", "ear/quality"],
    ["eighths", "Count eighth notes", "rhythm/eighths"],
    ["up", "Add upstrokes", "rhythm/eighths"],
    ["stop", "Stop all strings on cue", "rhythm/eighths"],
    ["s2-3", "F major and the first barre", "fretboard/shapes"],
  ]],
  ["Months 7–9", "Melody, picking and ear", "Play a short melody by ear with even pick strokes and a deliberate change in volume.", "What does zero mean in tab?", "Play the open string.", [
    ["tab", "Read guitar tab", "literacy/tab"],
    ["s2-0", "Alternate picking across strings", "rhythm/eighths"],
    ["notes", "Find notes in the first five frets", "fretboard/open"],
    ["ear", "Match a melody by ear", "ear/direction"],
    ["volume", "Control volume with the pick", "ear/rhythm"],
  ]],
  ["Months 10–12", "Keys, chords and a complete song", "Name the key and play one complete song from memory without losing the beat.", "Which notes form a major triad?", "The root, major third and perfect fifth.", [
    ["major", "Play a major scale", "fretboard/scale"],
    ["triads", "Find major and minor triads", "theory/triads"],
    ["key", "Identify the key of a song", "theory/keys"],
    ["transcribe", "Work out a song by ear", "ear/form"],
    ["memory", "Play a complete song from memory", "ear/form"],
  ]],
  ["Months 13–18", "Blues rhythm and lead", "Keep a 12-bar shuffle going, then play short replies in the gaps. Recognize a minor blues ending.", "Where does the IV chord first enter a standard 12-bar blues without a quick change?", "Bar five. In E, that chord is A7.", [
    ["dom", "Dominant seventh chords", "theory/sevenths"],
    ["s5-0", "Follow a 12-bar blues in I, IV and V", "theory/keys"],
    ["s5-1", "Play a shuffle rhythm", "rhythm/eighths"],
    ["pent", "Minor pentatonic in one position", "fretboard/scale"],
    ["solo", "Play a first blues solo", "fretboard/scale"],
    ["s5-3", "B.B. King phrasing and space", "ear/rhythm"],
    ["s5-4", "Follow a minor blues", "ear/bass"],
  ]],
  ["Months 19–24", "Jazz rhythm and improvisation", "Play a standard’s melody, comp for one chorus, solo for one and return to the melody in time.", "What makes a shell chord?", "Root, third and seventh. A bassist can cover the root.", [
    ["s6-0", "Feel the swing pulse", "rhythm/pulse"],
    ["jchords", "Major, minor and dominant sevenths", "theory/sevenths"],
    ["s6-1", "Connect shell chords in a ii–V–I", "theory/inversions"],
    ["s6-2", "Comp behind a melody", "theory/inversions"],
    ["arp", "Outline chords with arpeggios", "theory/triads"],
    ["s6-3", "Solo through chord changes", "ear/bass"],
    ["s6-4", "Phrase a slow jazz ballad", "ear/rhythm"],
  ]],
  ["Year 3 · Electric", "Blues bends and clean jazz tone", "Match a bend to its target pitch, add vibrato and leave the other strings silent. Play clean jazz chords at the same volume.", "When should vibrato begin on a bent note?", "Once the pitch is stable.", [
    ["amp", "Set a clean amp tone", "fretboard/register"],
    ["s7-0", "Silence string noise under amplification", "fretboard/register"],
    ["s7-1", "Bend to a target pitch", "ear/intervals"],
    ["vibrato", "Control blues vibrato", "ear/intervals"],
  ]],
  ["Year 4 onward", "Blues and jazz with a band", "Count in a blues and a jazz standard. Trade backing and lead, follow the form and cue both endings.", "What do you agree on before a tune?", "Key, feel, tempo, form, solo order and ending.", [
    ["jam", "Keep time with another player", "rhythm/gap"],
    ["jblues", "Follow jazz blues changes", "theory/keys"],
    ["s8-2", "Accompany a jazz soloist and trade roles", "ear/form"],
  ]],
];
export const modules = [], levelSkills = {}, exercises = [];
plan.forEach(([period,title,checkpoint,recall,answer,rows],i)=>{
 const id=ids[i-1] || 0;
 levelSkills[id]=rows.map(([id,title,lesson])=>({id,title,lesson}));
 modules.push(rows.map(([id,title],n)=>({id,title,skills:[n+1]})));
 if(i) exercises.push({id,title,period,summary:period+' · '+checkpoint,entry:period,checkpoint,recall,answer,
   study:[...new Set(rows.map(r=>r[2]))],bpm:60,
   nylon:i<7?'Use a pick on nylon.':'Use electric guitar and check the noise between phrases.'});
});
export const firstSessionSteps = modules[0].map(m=>({...m,check:plan[0][2]}));
