export const pitchNames = ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
export const tuning = { nylon: {label:'Standard tuning', strings:[40,45,50,55,59,64]} };
export const pitchName = midi => pitchNames[(midi%12+12)%12];
export const openReferenceStrings = () => tuning.nylon.strings.map((midi,i)=>({midi,number:6-i,name:pitchName(midi),label:pitchName(midi)+(Math.floor(midi/12)-1)}));
export const routine = [{title:'Pick technique',minutes:3,icon:'ear'},{title:'Blues',minutes:7,icon:'hand'},{title:'Jazz',minutes:5,icon:'journal'}];
export const patterns = {'All notes':[0,1,2,3,4,5,6,7,8,9,10,11],'Root & fifth':[0,7],'Major triad':[0,4,7],'Minor triad':[0,3,7],'Major scale':[0,2,4,5,7,9,11],'Natural minor':[0,2,3,5,7,8,10],'Minor pentatonic':[0,3,5,7,10],'Major seventh':[0,4,7,11],'Dominant seventh':[0,4,7,10]};
Object.assign(patterns, {'Major pentatonic':[0,2,4,7,9], 'Blues':[0,3,5,6,7,10], 'Minor seventh':[0,3,7,10]});
export const lessonKey = lesson => 'midnight-v1-'+lesson.id;
export const grades = [
  {title:'Pick & pulse',levels:[0,1,2],goal:'Use a pick on nylon. Keep time through a 12-bar blues and play a jazz melody.'},
  {title:'Jazz & blues on nylon',levels:[3,4,5,6],goal:'Follow the harmony, accompany a soloist and lead a 15-minute set.'},
  {title:'Electric & live',levels:[7,8],goal:'Control pitch and amplified tone. React to real musicians and prepare a working set.'}
];
export const firstSessionSteps = [
 ['hold','Grip','Hold your pick','Start with a comfortable seat and a relaxed shoulder.',['Rest the guitar securely so the fretting hand can move freely.','Hold a rounded pick lightly between thumb and curled index. Expose just a small tip.','Move from the wrist across one string. Keep the pick clear of the soundboard.'],'Can you make four quiet attacks without squeezing?'],
 ['strings','Strings','Find open A','The thickest string is number 6. Open means no fret is pressed.',['Find the second thickest string, number 5.','Pick down through A, then back up. Stop it with the edge of your picking hand.'],'Can you pick A without hitting a neighbor?'],
 ['tune','Tune','Match the reference','Use a tuner for all six strings.',['Pick one string and compare its pitch with the reference.','Adjust in small steps. Stop if the string feels unusually tight. Check E A D G B E from thick to thin.'],'Does your tuner show A2 on string 5?'],
 ['count','Count','Feel four beats','One click is one beat. Four clicks make a bar here.',['Count 1, 2, 3, 4 out loud. Tap a foot on every click.','Keep tapping while counting silently for a bar.'],'Can you return on beat one?'],
 ['play','Play','Play and leave space','Stay with the click even when the guitar is silent.',['Pick A on 1 and 3. Mute it on 2 and 4.','Repeat for four bars, then try alternating down and up on every click.','On the thinnest string try frets 0, 3 and 5. Sing a question and play your own answer.'],'Keep 16 bars in time, including a bar of silence. Match the volume of down and up strokes.']
].map(([id,label,title,intro,tasks,check])=>({id,label,title,intro,tasks,check}));

// Each pair gives a blues task and a jazz task for the same level.
const repertoire = [
 ['Sweet Little Angel','B.B. King','Call and response','First vocal verse','Count through a vocal line. Answer in the gap with two notes of your own.','Stop before the next vocal entry.'],
 ['Idle Moments','Grant Green','Space and pulse','Opening melody','Tap through the sustained notes. Hum a phrase and find its starting pitch on one string.','Keep tapping through every rest.'],
 ['Every Day I Have the Blues','B.B. King','Shuffle time','First chorus','Count the changes, then practice your own shuffle in E away from the recording.','Keep the shuffle going at the turnaround.'],
 ['Autumn Leaves','Cannonball Adderley','Melody from memory','One complete statement','Choose an easy lead sheet. Sing each phrase, pick it slowly and join phrases in pairs.','Return to the first bar without a prompt.'],
 ['Chains and Things','B.B. King','Melodic replies','First two guitar replies','Compare their starting beats. Answer each with your own idea in a comfortable key.','Make two different replies from three notes.'],
 ['Midnight Blue','Kenny Burrell','Attack and decay','Opening guitar phrases','Compare picking near the neck and bridge. Leave a full breath between ideas.','Play a soft line with clear note endings.'],
 ['Stormy Monday','T-Bone Walker','Backing a singer','First verse','Follow a chart for the chosen version. Play small chords in the spaces around the voice.','Stay under the vocal and catch the turnaround.'],
 ['Blue Bossa','Kenny Dorham','Straight eighths','First theme','Mark the key change on your chart. Practice the roots before adding short chord strokes.','Keep the rhythm even across both keys.'],
 ['The Thrill Is Gone','B.B. King','Minor blues','One verse and turnaround','Mark where the minor blues differs from the E practice chart. Play roots, then short chord accents.','Follow the actual last four bars without drifting.'],
 ['C Jam Blues','Duke Ellington','Jazz blues','Head and first chorus','Use the changes on your chosen chart. Trade four bars with a partner or recording.','Return to the theme together.'],
 ['Need Your Love So Bad','Fleetwood Mac','Slow blues dynamics','One vocal section','Give each vocal line room. Use short slides on nylon and listen for changes in intensity.','Make one reply noticeably quieter without losing pulse.'],
 ['Misty','Erroll Garner','Ballad phrasing','First A section, then bridge','Pick the melody separately from your backing. Let the final note of each phrase breathe.','Find the bridge by ear and return on time.'],
 ['Sweet Sixteen','B.B. King','Bend accuracy','One live vocal response','Sing the arrival pitch. Practice a bend to that pitch separately on electric and mute the release.','Match the intended pitch before adding vibrato.'],
 ['In a Sentimental Mood','Duke Ellington & John Coltrane','Electric ballad tone','Opening statement','Try the neck pickup and a clean amp. Play a single-note melody over soft backing.','Keep long notes steady without stray strings.'],
 ['The Supernatural','Peter Green','Controlled sustain','Opening instrumental passage','Compare picked attacks and muted endings at comfortable volume. Create an original reply.','End every sustained note on purpose.'],
 ['Still Got the Blues','Gary Moore','Long solo arc','A contrasting solo section','Map the dynamic peak. Practice reaching your own target notes with bends or slides.','Build intensity without rushing.'],
 ['My Funny Valentine','Jim Hall & Bill Evans','Duo communication','First exchange','Trade melody and backing roles with a partner. Respond to one change in dynamics.','Leave room for the other player.'],
 ['Round Midnight','Thelonious Monk','After-hours set','Full form','Rehearse a count-in, theme, improvisation and cued ending with a rhythm section.','Recover from a missed change at the next section.']
];
const ids = ['pulse','shuffle','replies','comping','changes','set','electric','stage'];
export const songSets = ids.map((level,i)=>({level,songs:repertoire.slice(i*2,i===7?undefined:i*2+2).map(([title,artist,focus,section,play,check],j)=>{
 const id=title.toLowerCase().replaceAll(' ','-');
 return {id,title,artist,focus,section,play,check,listen:i===7?['Decay and silence','Arc of the solo','Space between players','Cadence and release'][j]:j?'Notice the note lengths and how the melody relates to the beat.':'Notice the gaps between phrases and where each reply lands.',label:'Find recording on YouTube',recording:'https://www.youtube.com/results?search_query='+encodeURIComponent(artist+' '+title),number:i*2+j+1};
})}));
export const alternateScores = {};
export const firstPass = [];

// Period, outcome, performance test, recall, then hands / blues / jazz.
const plan = [
 ['Weeks 1–2','First notes with a pick',firstSessionSteps[4].check,'How do you stop a note?','Touch the string lightly with the picking hand.',[
 ['Pick grip','fretboard/open','Leave only a small tip exposed. Play open A with gentle downstrokes.','Alternate down and up without moving your elbow.','Eight even attacks without gripping harder.'],
 ['Blues pulse','rhythm/pulse','Count four beats per bar. Pick one root on beat one.','Follow the E blues chart below with open E, open A and fret 2 on A for B.','Find bar 9 on two rounds.'],
 ['Jazz listening','ear/direction','Tap along to Idle Moments, including the long notes.','Hum a short phrase. Search for its first note on one string.','Sing the pitch before picking it.']]],
 ['Weeks 3–8','Your first 12 bars','Record a rhythm chorus, a lead chorus and a jazz melody excerpt. Keep going through mistakes.','Where does the IV chord enter in the practice chart?','Bar 5, with A7.',[
 ['String crossing and rests','literacy/durations','Play one note on each of the thickest three strings. Stop the old string as you cross.','Use downstrokes first, then alternate. Record and listen for overlap.','Four bars without extra ringing.'],
 ['E7, A7 and B7','rhythm/pulse','Open the chordbook. Play each string separately, then brush the chord once per bar.','Play bars 9–12 into bar 1 slowly. Record the full chart and answer with E, G and A on string 1 at frets 0, 3 and 5.','Switch back to E7 on time without restarting.'],
 ['Sing before you pick','ear/direction','Hum a phrase from Idle Moments. Clap just its rhythm.','Pick the rhythm on one pitch, then search for the changing pitches. Try the same process on Autumn Leaves.','Repeat a phrase from memory with a deliberate rest.']]],
 ['Months 3–6','Shuffle and swing','Play rhythm, lead and rhythm for three consecutive choruses. Play a complete jazz melody from memory.','How does a shuffle differ from even eighths?','The first part of the pair lasts longer. Practice the outer parts of a triplet.',[
 ['Minor pentatonic and legato','fretboard/scale','Highlight E minor pentatonic on the fretboard. Find E G A B D across the first three frets.','Pick a note, then hammer onto a higher fret without picking again. Reverse with a light pull-off. Try sliding between two fretted notes.','Make picked and slurred notes equally clear.'],
 ['Shuffle and 12/8','rhythm/eighths','Divide each click into three syllables. Play the first and third, then compare with two equal strokes.','In slow 12/8 feel four groups of three. Alternate a shuffle chorus with space for a lead. Add B-flat as a passing tone between A and B.','Keep the four main beats steady through a turnaround.'],
 ['Learn a whole melody','literacy/form','Mark the repeats on an Autumn Leaves chart. Learn a phrase a day in one key.','Record roots separately, then play the melody over them. Compare straight and swung eighths.','Reach the last bar and return without looking up the form.']]],
 ['Months 7–9','Make the changes audible','Solo in E and A. Land on a chord tone at bars 5 and 9 and vary one idea across three phrases.','How can C-sharp lead from A7 to D7?','C-sharp is the third of A7. Lower it a fret to C, the flat seventh of D7.',[
 ['Roots and thirds','theory/triads','Locate E, A, B and D roots on strings 6 and 5. Find the major third four frets higher.','Move that third to an adjacent string using the fretboard map. Sing it first.','Find the third of A7, D7 and E7 without the map.'],
 ['Major against minor','ear/quality','Compare A major and minor pentatonic over a recorded A7. Listen for C-sharp and C.','Use A7, D7 and E7 in the same form as your E blues. Move C-sharp to C as D7 begins.','Make the chord change audible with a single-note line.'],
 ['Develop a motif','ear/rhythm','Choose three pitches from the current chord. Play a short question.','Keep its rhythm and change the last note. Then keep the notes and move the entry later.','A listener can recognize the original idea in the reply.']]],
 ['Months 10–12','Support a soloist','Record a full chorus of soft chords and play the melody over it. Follow the same form from a chart.','Which notes define a shell chord?','Root, third and seventh. A bassist can cover the root.',[
 ['Guide tones and shells','theory/sevenths','Play Dm7, G7 and Cmaj7. On strings 4 and 3 alone pick fret pairs 3/5, 3/4 and 2/4.','Record the roots D, G and C underneath. Hear C fall to B, then F to E.','Move only one note at each change.'],
 ['Behind a singer','rhythm/gap','Play one quiet stroke on beat one. Listen for gaps between vocal lines.','Replace one sustained chord with a short response. Release pressure to stop the sound.','Never cover the next vocal entry.'],
 ['Jazz comping','theory/inversions','Play brief supporting chords on beats 2 and 4. Leave out every second stroke.','Try this behind a swing melody, then switch to an even Latin feel for Blue Bossa.','Keep the melody easy to hear throughout.']]],
 ['Months 13–18','Minor blues to jazz blues','Play a theme, improvise a full chorus and return to the theme. Recognize each form by its changes.','How can you connect two positions?','Find a shared chord tone and arrive on it by a slide or position shift.',[
 ['Connect positions','fretboard/shifts','Find a triad on the top three strings. Move the lowest pitch up an octave to make an inversion.','Add the seventh to your single-note arpeggio. Approach a target from one fret above or below.','Resolve to a chord tone on the new downbeat.'],
 ['Minor blues','ear/bass','Follow a chart of The Thrill Is Gone. Label each root and chord quality.','Compare its last four bars with your E blues. Sing the roots before playing them.','Play the correct ending twice from memory.'],
 ['Jazz turnarounds','theory/keys','Mark the ii–V movements in your jazz blues chart. Practice the final four bars separately.','Compare with a minor ii–V–i such as Dm7♭5, G7, Cm7. Add a ninth only where it suits the melody.','Return to the head after trading four bars each.']]],
 ['Months 19–24','A 15-minute set','Keep six tunes ready. Record a slow blues, a swing tune and a ballad with backing or other players.','What should you do after losing the form?','Keep counting, listen for a familiar landmark and rejoin at the next section.',[
 ['Count-ins and cues','ear/form','Say the tempo, feel and key. Count the band in and give a clear closing signal.','Deliberately drop out for two bars. Listen to the bass and re-enter at a landmark.','Recover without stopping the group.'],
 ['Transpose for a singer','theory/keys','Replace chord names with I, IV and V. Find those roots in a requested key.','Move the fills too. Test the first verse with a singer or a new backing track.','Start cleanly in two keys without a long pause.'],
 ['Ballad control','rhythm/rubato','Play the melody of Misty alone, then accompany it in a separate pass.','Add a two-note accent on adjacent strings. Delay one entry slightly without shifting the next beat.','Reach the bridge at the same time as the backing.']]],
 ['Year 3 · Electric','Bends, vibrato and tone','Match eight of ten bend targets by ear. Play a 25-minute set, trade solos and finish together.','When should vibrato begin on a bent note?','First arrive at the target pitch and stabilize it.',[
 ['Month 1 · Amplified touch','fretboard/register','Replay your easiest tune on a clean amp. Reduce fretting pressure until attacks stay in tune.','Mute lower strings with the picking hand and unused upper strings with light fretting-hand contact.','Every rest sounds quiet at normal playing volume.'],
 ['Months 2–3 · Bend to pitch','ear/intervals','On electric, play a target, then bend from one fret below to match. Support the bending finger with its neighbors. Check with a tuner.','Add whole steps gradually. Mute before releasing, then try a pre-bend. Practice small wrist vibrato on a steady note before adding it to bends. Stop if anything hurts.','Reach pitch without overshooting or sounding the return.'],
 ['Months 4–12 · Two tones','ear/rhythm','Try a clean neck pickup for jazz and a lightly driven blues sound at matched volume.','Compare controlled sustain, clipped double stops and a muted rake into one accented pitch. Record both sounds.','Change tone between songs without a volume jump.']]],
 ['Year 4 onward','On the bandstand','Play two contrasting 45-minute sets. Record a blues, a ballad and a swing tune for a demo. Get feedback from working players.','What do you agree on before a tune?','Key, feel, tempo, form, solo order and ending.',[
 ['Rehearsal and stagecraft','literacy/form','Prepare charts with key, tempo, count-in and ending. Check your cables, tuning and stage volume.','Have a partner call tunes at random. Rehearse a shortened ending and one unexpected key change.','Follow a new cue without losing the groove.'],
 ['Build a blues set','rhythm/gap','Contrast slow blues with a shuffle. Plan where to stop behind the singer and where to take a solo.','Record a rehearsal with permission. Check whether each solo has space, contrast and one clear peak.','Keep time through stops and bring the band back together.'],
 ['Lead a jazz trio','theory/arrangement','Read a new lead sheet. State the melody, comp under the bassist and trade fours with the drummer.','Try one altered dominant or substitute over a cadence. Check it against the melody and agree on it with the band.','Play a ballad and swing tune at different tempos and cue both endings.']]]
];
export const modules = [], levelSkills = {}, exercises = [];
plan.forEach(([period,title,checkpoint,recall,answer,rows],i)=>{
 const id=ids[i-1] || 0;
 const tracks=songSets[Math.max(i-1,0)].songs;
 levelSkills[id]=rows.map(([title,lesson,start,apply,check],n)=>({title,lesson,start,apply,check,song:n?tracks[n===2?tracks.length-1:0].id:null}));
 modules.push(levelSkills[id].map((s,n)=>({id:'s'+i+'-'+n,title:s.title,skills:[n+1],song:s.song,practice:s.apply,pass:s.check})));
 if(i) exercises.push({id,title,period,summary:period+' · '+checkpoint,entry:period,checkpoint,recall,answer,
   steps:rows.map((r,n)=>n?r[3]:r[2]),study:rows.map(r=>r[1]),bpm:60,
   expression:rows[1][3],arrange:rows[2][3],nylon:i<7?'Use a pick on nylon. Substitute a slide for a wide bend.':'Use electric guitar and check the noise between phrases.'});
});
