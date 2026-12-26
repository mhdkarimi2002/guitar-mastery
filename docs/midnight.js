export const pitchNames = ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
export const tuning = { nylon: {label:'Standard tuning', strings:[40,45,50,55,59,64]} };
export const pitchName = midi => pitchNames[(midi%12+12)%12];
export const openReferenceStrings = () => tuning.nylon.strings.map((midi,i)=>({midi,number:6-i,name:pitchName(midi),label:pitchName(midi)+(Math.floor(midi/12)-1)}));
export const routine = [{title:'Understand the idea',minutes:3,icon:'ear'},{title:'Apply the skill',minutes:7,icon:'hand'},{title:'Play and review',minutes:5,icon:'journal'}];
export const patterns = {'All notes':[0,1,2,3,4,5,6,7,8,9,10,11],'Root & fifth':[0,7],'Major triad':[0,4,7],'Minor triad':[0,3,7],'Major scale':[0,2,4,5,7,9,11],'Natural minor':[0,2,3,5,7,8,10],'Minor pentatonic':[0,3,5,7,10],'Major seventh':[0,4,7,11],'Dominant seventh':[0,4,7,10]};
Object.assign(patterns, {'Major pentatonic':[0,2,4,7,9], 'Blues':[0,3,5,6,7,10], 'Minor seventh':[0,3,7,10]});
export const lessonKey = lesson => 'foundation-v2-'+lesson.id;
export const grades = [
  {title:'Year 1 · Foundations',levels:[0,1,2,3,4],goal:'Learn ten tunes, read and play by ear, and connect rhythm to harmony.'},
  {title:'Year 2 · Blues & jazz',levels:[5,6],goal:'Follow the harmony, accompany a soloist and lead a 15-minute set.'},
  {title:'Electric & live',levels:[7,8],goal:'Control pitch and amplified tone. React to real musicians and prepare a working set.'}
];
export const firstSessionSteps = [
 ['hold','Grip','Hold your pick','Start with a comfortable seat and a relaxed shoulder.',['Rest the guitar securely so the fretting hand can move freely.','Hold a rounded pick lightly between thumb and curled index. Expose just a small tip.','Move from the wrist across one string. Keep the pick clear of the soundboard.'],'Can you make four quiet attacks without squeezing?'],
 ['strings','Strings','Find open A','The thickest string is number 6. Open means no fret is pressed.',['Find the second thickest string, number 5.','Pick down through A, then back up. Stop it with the edge of your picking hand.'],'Can you pick A without hitting a neighbor?'],
 ['tune','Tune','Match the reference','Use a tuner for all six strings.',['Pick one string and compare its pitch with the reference.','Adjust in small steps. Stop if the string feels unusually tight. Check E A D G B E from thick to thin.'],'Does your tuner show A2 on string 5?'],
 ['count','Count','Feel four beats','One click is one beat. Four clicks make a bar here.',['Count 1, 2, 3, 4 out loud. Tap a foot on every click.','Keep tapping while counting silently for a bar.'],'Can you return on beat one?'],
 ['play','Play','Play and leave space','Stay with the click even when the guitar is silent.',['Pick A on 1 and 3. Mute it on 2 and 4.','Repeat for four bars, then try alternating down and up on every click.','On the thinnest string try frets 0, 3 and 5. Sing a question and play your own answer.'],'Keep 16 bars in time, including a bar of silence. Match the volume of down and up strokes.']
].map(([id,label,title,intro,tasks,check])=>({id,label,title,intro,tasks,check}));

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

// Period, outcome, performance test, recall, then hands / blues / jazz.
const plan = [
 ['Week 1','Your first session',firstSessionSteps[4].check,'How do you stop the string?','Rest the edge of the picking hand lightly on it.',[
 ['Know the guitar','fretboard/open','Locate the bridge, saddle, frets, nut and tuning keys. Trace the thickest string to its key.','Tune in small steps, check again after playing and wipe down the strings. Use replacement strings intended for your nylon-string instrument.','Name the strings from thickest to thinnest.'],
 ['Relaxed pick grip','rhythm/pulse','Balance the guitar without squeezing the neck. Rest a small rounded pick between thumb and curled index.','Pick open A slowly. Stop, relax your shoulders and repeat with less force.','Play eight even notes without tension.'],
 ['Sound and silence','literacy/durations','Count to four at 60 BPM. Play on beats 1 and 3.','Touch the string lightly on 2 and 4. Count through a silent bar and rejoin.','Return on beat one three times.']]],
 ['Weeks 2–13','Clean notes and steady time','Play three complete short tunes, change open chords in time and read a simple rhythm with rests.','What do the lines and numbers on a tab mean?','Lines are strings, with the thinnest at the top. Numbers are frets, and zero means open.',[
 ['Fretting without buzz','fretboard/open','Number your fretting fingers 1 to 4 from index to little finger. Place the fingertip just behind a fret wire.','Play frets 1 to 4 in turn on string 1. Reduce pressure until it buzzes, then add only enough to clear it.','Each finger makes one clear note without a tight grip.'],
 ['Cross strings quietly','rhythm/pulse','Pick open strings 3 and 2 in turn with small downstrokes.','Stop the previous string with either hand. Add string 1 and reverse direction.','Record four bars with no neighboring strings ringing.'],
 ['Read tab and rhythm','literacy/tab','Read a fret number on a six-line tab, then find the same note in Reading lab. A quarter note lasts one beat in 4/4, a half note two.','Clap a rhythm before picking it. Count the rests aloud and stop the sound for their whole duration.','Read four unfamiliar bars without losing a beat.'],
 ['Open chords and strumming','ear/quality','Look up Em and Am in Chordbook. Sound each string in turn. Start Em on string 6 and Am on 5.','Change every four beats, brushing once on beat one. Build to four downstrokes. Add C, G and D one at a time.','Complete eight changes without pausing the strumming hand.'],
 ['Finish a simple tune','ear/direction','Hum one phrase, find its first note and decide whether the next moves up or down.','Join two short phrases at a time. Mark repeats, count in and give the last note its full length.','Record the complete melody, even if you have to slow down.']]],
 ['Months 4–6','Control both hands','Reach six tunes. Alternate pick across strings, shift cleanly and play a movable chord with relaxed hands.','What should happen just before a shift?','Release excess pressure and look at the landing fret before moving.',[
 ['Alternate picking','rhythm/eighths','Count 1 and 2 and 3 and 4 and. Pick down on numbers and up on each and.','Play one fretted note per stroke. Slow down until the pick and fingertip arrive together. Skip from string 4 to 2 and back.','Three clean passes with even accents before adding 3 BPM.'],
 ['Position shifts','fretboard/shifts','Move your index from fret 3 to 5 without squeezing. Watch the destination.','Move a two-finger shape together, then find the same target pitch on another string.','Make five quiet shifts each way.'],
 ['Slurs, slides and vibrato','ear/intervals','Pick fret 3, hammer onto 5, then pull off to the waiting finger at 3. Compare with separately picked notes.','Slide between the frets. On one sustained note gently rock along the string for a narrow vibrato. Contrast soft and strong attacks.','A listener can tell a slide from a hammer-on with eyes closed.'],
 ['Partial and full barrés','fretboard/shapes','Build F on three strings, then four. Bring your elbow into a comfortable position and use the side of your index.','Add the lower strings gradually. Release after every attempt. Use the smaller shape if a full grip causes strain.','Sound every intended string clearly and move the grip up two frets.'],
 ['Map the neck','fretboard/octaves','Name the natural notes on one string per day through fret 12. B–C and E–F are one fret apart.','Find the notes of C major on two strings. Ascend softly, descend louder and repeat with shorter notes.','Locate any named natural note on two strings without counting from the nut.']]],
 ['Months 7–9','Hear and build harmony','Reach eight tunes. Work out a melody by ear and explain its key and chords. Sight-read a short unfamiliar passage.','Why do C major and A natural minor sound different?','They share seven pitches but resolve to different home notes.',[
 ['Intervals and major scales','theory/notes','One fret is a semitone. Build a major scale by moving 2, 2, 1, 2, 2, 2, 1 frets.','Sing the root, third and fifth before checking. Repeat from G and name the changed note.','Build and sing a major scale from a new root.'],
 ['Relative minor and keys','literacy/signatures','Play the notes of C major from A to A for natural minor. Compare which note sounds settled.','Draw the circle of fifths from C. Move to G then D, adding F-sharp then C-sharp. Move toward F and add B-flat.','Name the relative minors and key signatures of C, G and F major.'],
 ['Triads and inversions','theory/triads','Stack alternate notes of a major scale. Compare C E G with C E-flat G.','Put the third, then fifth, in the bass. Find the C, C/E and C/G shapes in Chordbook.','Spell major and minor triads and identify the bass of each inversion.'],
 ['Diatonic and functional harmony','theory/keys','Build a triad on each C major scale degree. Label major, minor and diminished.','Compare the stable I, the departure to IV and the pull from V back to I. Identify these roles in a tune.','Explain the chord movements and find I, IV and V in another key.'],
 ['Transcription and reading','literacy/clef','Sing a short phrase from memory. Write its rhythm first and then pitches in tab or notation.','Check against the source. Next sight-read four new bars in Reading lab or a beginner score without stopping.','Identify the first mismatch by ear and correct it.'],
 ['Create an answer','ear/rhythm','Choose three notes of a triad. Sing a short question and leave a gap.','Answer with the same rhythm but a different ending. Try a second rhythm using the same pitches.','Keep the beat while creating two different replies.']]],
 ['Months 10–12','Connect the fretboard','Complete ten tunes. Transpose, improvise and perform without restarting. Use the foundation checklist before Level 5.','How can a solo follow a chord change?','Aim for a note in the new chord and connect it to the previous phrase by a small movement.',[
 ['CAGED and neighboring positions','fretboard/shapes','Find the roots of C in C, A, G, E and D shape families. Use fragments instead of forcing stretches.','Connect two overlapping shapes through a shared note. Map major and minor pentatonic notes around their roots in the fretboard tool.','Move between two positions while keeping the same key.'],
 ['Sevenths and arpeggios','theory/sevenths','Add a seventh to a triad. Compare major 7, minor 7 and dominant 7 by naming their thirds and sevenths.','Play one chord tone at a time, then target the nearest third of the next chord.','Hear and name the chord quality before checking the diagram.'],
 ['Voice leading and transposition','theory/inversions','Keep common notes and move other voices by the smallest practical distance.','Label the chords in a song by scale degree. Change its key and move the melody by the same interval.','Perform a verse in two keys with smooth transitions.'],
 ['Syncopation and compound time','rhythm/meter','Clap between clicks, then count three even subdivisions per beat for triplets.','Compare two groups of three in 6/8 with three groups of two in 3/4. Accentuate the group starts.','Keep the same pulse through a silent bar.'],
 ['Structure and improvisation','ear/form','Map the intro, sections, repeats and ending. Record a simple backing for one section.','Develop a short motif over it. Change one thing at a time, leave space and recover at the next section if lost.','Record a complete take. Identify one timing issue and improve it a week later.']]],
 ['Months 13–18','Blues rhythm and lead','Play three continuous 12-bar choruses in two keys, switching between backing and lead. Follow a minor blues ending.','Where does the IV chord enter in the practice chart?','Bar 5, with A7.',[
 ['12-bar blues','rhythm/pulse','Read the E chart below. Use just the roots E, A and B before adding dominant chords.','Isolate bars 9–12 into bar 1, then transpose to A using A7, D7 and E7.','Keep your place through two rounds.'],
 ['Shuffle and slow 12/8','rhythm/eighths','Play the first and third parts of each triplet. Compare with straight eighths.','Feel four groups of three in 12/8. Keep the pulse behind a singer and leave gaps for replies.','Maintain the feel through the turnaround.'],
 ['Pentatonics and target notes','ear/quality','Compare major and minor pentatonic over A7. Use E-flat as a passing note between D and E in A blues.','Move C-sharp to C as A7 changes to D7. Sing the destination first.','Make a chord change audible with a single-note line.'],
 ['B.B. King phrasing','ear/rhythm','Listen to one vocal response. Clap the entry and mark the silence.','Improvise a different reply with the same amount of space. Use slides on nylon.','The response ends before the next vocal.'],
 ['Minor blues','ear/bass','Follow a chart of The Thrill Is Gone. Label each root and chord quality.','Compare its last four bars with the E chart. Sing the roots before playing them.','Play the ending from memory.']]],
 ['Months 19–24','Jazz harmony and improvisation','Play a theme, solo for a chorus and return to the theme. Record a 15-minute set with a blues, swing tune and ballad.','What makes a shell chord?','Root, third and seventh. A bassist can cover the root.',[
 ['Swing and space','rhythm/gap','Tap 2 and 4 and hum the melody of a slow swing tune.','Imitate note lengths on a single pitch. Then learn the melody in one key.','Stay in time through a full rest.'],
 ['Shell chords and ii–V–I','theory/sevenths','Play Dm7, G7 and Cmaj7. Pick strings 4 and 3 at fret pairs 3/5, 3/4 and 2/4.','Record roots D, G and C underneath. Hear C fall to B, then F to E.','Move just one guide tone per change.'],
 ['Comping','theory/inversions','Play short quiet supporting chords behind a melody. Release pressure to stop the sound.','Try a ninth if it leaves room for the lead. Compare swing to the even feel of Blue Bossa.','Keep the melody clear throughout.'],
 ['Solo through changes','theory/keys','Identify a minor ii–V–i such as Dm7♭5, G7, Cm7. Sing the thirds.','Approach one third from a fret away. Mark jazz blues turnarounds in a C Jam Blues chart.','Return to the theme after trading four bars each.'],
 ['Ballad and ensemble','rhythm/rubato','Play the melody of Misty, then accompany it in a separate pass.','Count in a partner. Delay a phrase without shifting the next beat and cue an ending.','Reach the bridge and finish together.']]],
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
 const links=[
   [],[0,0,1,0,2],[0,2,1,0,2],[0,1,0,1,0,1],[0,0,0,1,1],
   [1,1,2,0,4],[0,1,3,4,5],[1,0,1],[0,1,2]
 ][i];
 levelSkills[id]=rows.map(([title,lesson,start,apply,check],n)=>({title,lesson,start,apply,check,song:tracks[links[n]]?.id}));
 modules.push(levelSkills[id].map((s,n)=>({id:'s'+i+'-'+n,title:s.title,skills:[n+1],song:s.song,practice:s.apply,pass:s.check})));
 if(i) exercises.push({id,title,period,summary:period+' · '+checkpoint,entry:period,checkpoint,recall,answer,
   steps:[rows[0][2],rows[0][3],tracks[0].play],study:rows.map(r=>r[1]),bpm:60,
   expression:rows[1][3],arrange:rows[2][3],nylon:i<7?'Play with a pick on nylon. Keep the hands relaxed.':'Use electric guitar and check the noise between phrases.'});
});
