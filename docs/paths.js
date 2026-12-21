import {getRecord} from './state.js';
import {repertoire} from './repertoire.js';
import {attachLesson,resourceForSkill} from './skill-resources.js';
export {methods,sources,emotionPrompts,routines,scoreNames,songCriteria} from './curriculum.js';
import {routines} from './curriculum.js';
const genre='Singer-songwriter';
export const weekly=['Pitch & basic chords','Rhythm & melody','Guitar workshop + voice','Coordination','Quiet phrasing & ear','Repertoire & recording','Songwriting & review'].map((focus,i)=>({focus,day:['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'][i],minutes:[45,45,120,45,45,120,120][i],style:genre}));
export const phaseWeek=()=>weekly;
const totals=new Map();for(const d of weekly)for(const [n,m] of routines[d.minutes])totals.set(n,(totals.get(n)||0)+m);
export const allocation=[...totals];
export const phaseWeeks=()=>[
['Tune E A D G B E. Learn to hold the guitar, pick one open string at a time, then Em.','Find a comfortable spoken pitch. Play nearby guitar notes, listen and hum gently for 2–3 seconds. Repeat five times.','Something in the Way: listen, tap the beat, hum a short verse phrase. No need to match original tuning or register.','Record 20 seconds of a hum and one chord. Save as baseline.'],
['Learn Am and G. Check each string; switch Em–G every four beats at 50 BPM.','Count 1 2 3 4; clap quarter notes. Try five relaxed single-note echoes in your octave.','About a Girl: loop the verse accompaniment without the voice. Speak the rhythm over muted strums.','Make a four-beat melody on two comfortable notes.'],
['Learn C and D; strum down once per beat. Keep the strumming hand relaxed.','Listen, sing, check: use tone reference at an easy pitch. Echo a two-note pattern, then a three-note pattern.','Polly: learn the beginner open-chord verse. Read or listen to the rhythm, then sing one phrase without guitar.','Play a four-bar chord loop and record a separate hum.'],
['Add E, A and Dm. Practice transitions in pairs; continue counting after a missed chord.','Mark breath points in one phrase; inhale quietly without lifting shoulders. Never hold your breath to finish a line.','Choose one of the first three songs. Strum only beat one, then sing a two-bar phrase. Repeat at half speed.','Record voice alone, guitar alone, and both; pick one correction.'],
['Add down-up eighth notes on muted strings. Use downstrokes only beneath difficult vocal entrances.','Hear major/minor contrast. Sing the root of Em or G before changing chords.','Join four bars from your chosen verse. Add a second song; use a comfortable key.','Record a quiet and a slightly stronger clean phrase without pushing.'],
['Practice 8-bar chord cycles at 55–65 BPM. Test one change cold before checking fingers.','Sing three comfortable notes ascending and descending; check each against the guitar, not the artist’s range.','Practice two song verses. Add one simple chorus or repeat the verse with different dynamics.','Write an original two-line melody over Em–G.'],
['Keep a constant pulse while speaking and singing; swap from one strum per bar to quarters when ready.','Clap a vocal entrance against the beat; listen for sharp or flat sustained notes.','Pick a third song part. Sing and accompany each independently, then together.','Record a three-part mini-set; write one problem per song.'],
['Revisit the weakest chord change and practice the chosen patterns at your comfortable tempo.','Retest five pitch matches and three short melodic echoes on a separate day.','Play/sing three chosen sections from memory. Repeat tomorrow; no need to perform at record tempo.','Compare with week 1 recording, set next month’s goals, complete Level 1 checks when ready.']
];
export const levels=[];
const split=s=>s.split('|');
function stage(name,time,ids,goal,mentors,guitar,vocal,theory,coord,drills,tone,mistakes,project,exam){
 const rank=levels.length+1,key='voice-guitar-v1-'+rank,hours=rank<=5?'Nylon':'Electric';
 const groups=[guitar,vocal,theory,coord].map((str,g)=>({name:['Guitar & rhythm','Voice technique','Ear & music theory','Sing and play'][g],tasks:split(str).map((value,i)=>{
 const [lesson,...words]=value.split(' '),id=key+'-g'+g+'-'+i;attachLesson(id,lesson);return {id,text:words.join(' ')};
 })}));
 const songs=ids.split(' ').map(id=>({...repertoire['sg-'+id],level:rank,rank,genre,style:hours}));
 const exercises=split(drills).map((v,i)=>{const [name,target,how]=v.split('~');return {name,target,how,id:key+'-drill'+i}});
 const tests=[...split(exam),'Record three assigned sections with voice and guitar together; repeat independently on a different day.'];
 const tasks=(items,type)=>items.map((text,i)=>({text,id:key+'-'+type+i}));
 const resources=[...new Set(groups.flatMap(g=>g.tasks.map(t=>resourceForSkill(t.id))))].map(r=>({name:r.title,url:r.url}));
 levels.push({id:rank,key,rank,genre,genreIndex:rank<=5?1:2,name,time,hours,goal,summary:goal,groups,songs,exercises,resources,mentors:split(mentors),references:songs.map(s=>s.artist+' — '+s.title),tone:split(tone),mistakes:split(mistakes),projects:[project],projectTasks:tasks([project],'project'),tests,testTasks:tasks(tests,'test')});
}
stage('First notes & first songs','Weeks 1–12','something about polly still','Start from zero. Tune, change basic chords, match pitches and sing over a simple pulse.',
'Kurt Cobain — hear the quiet phrasing and clear starts in Something in the Way.|Mac DeMarco — listen to the unhurried verse of Still Together; do not copy the high ending.',
'posture Sit with the guitar balanced and neck accessible|tuning Tune all six strings low to high|left Fret close behind the fret wire without squeezing|metro Count four beats with a click|pick Play relaxed downstrokes on an open string|openchords Learn Em Am G C D E A Dm and check each string|changes Change Em to G and Am to C on the downbeat|tab Read six tab lines and chord diagrams|quiet Stop unwanted string noise|pick Strum down then down-up on muted strings',
'voicehealth Read vocal care guidance and identify signs to stop|vocal Stand or sit tall with shoulders and jaw loose|vocal Inhale quietly and exhale evenly without forcing|vocal Gently hum on a comfortable note for two or three seconds|pitch Match one note from the reference tool in your octave|vocal Move between two or three nearby pitches on a light vowel|vocal Speak a phrase then sing it clearly at conversational intensity|voicehealth Stop if pain, hoarseness, or fatigue develops; rest instead',
'meter Count bars and quarter notes|duration Clap eighth notes and rests|steps Locate half steps and octaves|chords Hear major and minor sounds|sing Sing a chord root in a comfortable octave|dictation Echo three notes and check against a reference',
'metro Tap foot while speaking a phrase|about Play a verse on one chord attack per bar|polly Sing a melody alone then play accompaniment alone|songplay Speak the rhythm while strumming|songplay Hum a phrase while strumming once per bar|songplay Add words, then gradually increase strum density|songplay Record voice and guitar together and listen back',
'Pitch echo~5 attempts~Play a single comfortable reference note. Listen first, hum gently for 2 seconds, stop, replay the reference and compare. Change octave or note if uncomfortable.|Chord loop~8 bars at 50 BPM~Play Em then G every four clicks. Check individual strings at first; keep the click through mistakes. Add Am and C on separate passes.|Three-layer coordination~4 bars~Play the chord pattern alone until stable, speak the vocal rhythm over a muted strum, then hum while strumming once per bar. Add words only after the beat remains steady.|First recording~30 seconds~Choose one short verse phrase, choose a comfortable starting note, record guitar alone then voice alone then both. Mark the first rushed beat or mismatched pitch.',
'Keep the guitar quieter than the voice.|Sing in your natural sound before trying any stylistic effects.|Let silence and timing create the mood.',
'Trying to copy Cobain’s rasp|Singing in a key that feels too high or low|Restarting the entire song after an error|Practicing when your voice is tired',
'Record a one-minute clean guitar-and-voice sketch with two chords and an original two-note melody.',
'Tune without help and play six open chords cleanly.|Match four of five comfortable reference pitches.|Keep eight bars of strumming at 55 BPM while humming or singing.|Perform a chosen verse without discomfort and identify one correction.');
stage('Rhythm meets melody','Months 4–6','come dumb kind what','Build reliable strumming and a steady clean singing voice while learning recognizable songs.',
'Kurt Cobain — compare the riff with the sung melody in Come As You Are.|Stephen Fitzpatrick — notice the longer melodic notes over moving harmony in What Once Was.',
'changes Change open chords at 65 BPM without stopping|barre Learn an easy partial F barre|pick Alternate eighths and add rests|quiet Mute strings for a short percussive strum|grunge Play a two-string power chord and simple riffs|triadarp Pick chord strings one at a time',
'vocal Use gentle humming and easy slides in a small range|pitch Match sustained notes and check pitch at the start and end|vocal Shape clear vowels without stretching the jaw|vocal Mark comfortable breathing points in a verse|voicehealth Use short voice blocks and quiet breaks',
'major Spell a major scale|minor Spell natural minor|interval Recognize seconds and thirds|sevenths Hear seventh chords|rhythmdict Clap a phrase against the click',
'grunge Reduce a riff to bass notes under the melody|indie Simplify a complex guitar arrangement to chord changes|songplay Sing over quarter-note strums|songplay Add eighth-note strums only on stable phrases|songplay Transpose a song to a comfortable key using chord shapes or a capo',
'Rhythm ladder~60–75 BPM~Strum a simple four-chord loop once per bar then quarters then eighths. Sing a single note over each stage. Return to the easier rhythm if you lose timing.|Melody map~4 phrases~Listen to a short vocal phrase, hum the contour, then find its first and final pitches on guitar. Write the breath location.|Riff bridge~8 bars~Practice the riff alone; sing over bass notes, then alternate riff and vocal accompaniment every two bars.',
'Keep phrasing relaxed and intentional.|Choose a clean sung tone rather than imitating breathiness.',
'Making the guitar part too complicated|Pushing high notes|Depending on the recording for every entrance',
'Record a verse and chorus in a chosen key; explain why that key fits.',
'Keep 16 bars at 65 BPM while singing.|Echo four of five short melodies.|Sing a full simplified verse and chorus in a comfortable key.');
stage('Grunge & indie harmony','Months 7–12','all penny marcel salad','Develop chord colors, clean vocal dynamics and independent rhythmic coordination.',
'Kurt Cobain — study the section contrast in Pennyroyal Tea.|Stephen Fitzpatrick — listen to the offbeats in Marcel.',
'barre Build movable minor and major barre shapes|sevenths Play open minor seventh and major seventh shapes|triadgrips Find compact triads on top strings|sync Strum syncopated patterns with a constant hand motion|triadarp Play arpeggios under a melody',
'vocal Sing a phrase softly then moderately without a change in comfort|vocal Practice clear vowel and consonant timing|pitch Compare pitch accuracy across a small comfortable interval|vocal Explore a light upper register gently without forcing|voicehealth Maintain vocal rest on long guitar days',
'progression Identify tonic and common pop chord progressions|sevenths Spell major7 minor7 dominant7|earinterval Hear major and minor thirds|sync Clap anticipations and ties|transcribechords Chart chord changes by ear',
'indie Simplify syncopated accompaniment while singing|songplay Combine arpeggios with sustained vocals|songplay Mark verse and chorus entries|grunge Build contrast using guitar density instead of shouting',
'Seventh color~4 loops~Play Cmaj7–Am7–Dm7–G7 slowly. Hum a note over each and listen to how the color changes. This is an original exercise, not a song chart.|Dynamic contrast~4 takes~Sing the same phrase with different emotional intent at safe volume. Vary guitar attack between takes.|Counter-rhythm~8 bars~Strum offbeats only while speaking a steady two-note phrase. Add pitch after timing is stable.',
'Use rhythmic detail and warm tone for dream pop.|Keep the loud section clean and let guitar carry intensity.',
'Copying studio production note for note|Confusing loudness with emotion',
'Write a verse and chorus using one major seventh chord and distinct guitar textures.',
'Play four chord qualities and explain their sound.|Sing eight bars over syncopated accompaniment without drifting.|Record a contrasting quiet and moderate section, clean and comfortable.');
stage('Unplugged singer-guitarist','Months 13–18','lithium man harvey freak','Perform full arrangements with accurate pitch, groove, and confident phrasing.',
'Kurt Cobain — observe the contrast of a quiet verse and strong chorus.|Mac DeMarco — notice how the guitar groove continues through vocal entrances.',
'triadgrips Connect chord inversions with minimal movement|fret Find bass roots across strings|mac Add short fills between phrases|quiet Control rests with both hands|sync Maintain offbeat groove through changes',
'vocal Sustain comfortable phrases without breath holding|vocal Choose vowels that stay clear in your range|pitch Match longer melodic lines by recording and comparing|vocal Practice lyric articulation and natural rhythmic delivery|voicehealth Review vocal comfort after every take',
'voicelead Connect close chord tones|transcribe Transcribe the outline of a vocal line|form Map song sections|progressionear Recognize chord changes by ear',
'songplay Cue an intro and ending|mac Combine groove with an independent melody|songplay Restore a simple riff in vocal gaps|songplay Perform two songs consecutively without stopping',
'Set rehearsal~10 minutes~Choose two songs, establish key and tempo, count in, sing and play, end deliberately. Review the recording and repair the weakest four bars.|Phrasing experiment~3 recordings~Try a phrase slightly earlier, centered, then slightly later against the click. Choose the most natural while retaining the beat.|Chord movement~8 changes~Choose close inversions; play as whole notes and sing above them before adding groove.',
'Make lyrics intelligible without pressing the voice.|Use deliberate silence before a chorus.',
'Playing fills over every vocal line|Singing through hoarseness',
'Record a two-song acoustic session with a clear intro and ending.',
'Perform two complete simplified songs consecutively.|Chart one song form and transpose a chorus.|Hold consistent guitar pulse under contrasting vocal rhythms.');
stage('Songwriting & acoustic performance','Months 19–24','inbloom teen dorothy ode','Build a convincing personal interpretation and write songs before the electric transition.',
'Kurt Cobain — study memorable melodic hooks and section contrast.|Mac DeMarco — study relaxed groove and understated vocals.',
'grunge Play movable power chords on nylon without wide bends|triadarp Switch from arpeggios to chords|form Arrange an intro verse chorus and ending|sync Maintain rhythm while adding fills',
'vocal Develop clean expressive phrasing across a whole song|pitch Check sustained chorus notes without forcing|vocal Compare relaxed registers at moderate volume with a teacher if possible|voicehealth Recognize fatigue and rest instead of training harder',
'motif Develop an original melodic idea|cadence Resolve phrases on stable notes|form Contrast verse and chorus|transcribechords Chart a song in two keys',
'songplay Rehearse a 15-minute set with breaks|songplay Change key without losing arrangement|songplay Use dynamics to emphasize a hook|songplay Write accompaniment that leaves space for vocals',
'Hook workshop~3 drafts~Hum a new two-bar melody and record it. Find its notes on guitar. Try three rhythms with the same pitches and select one.|Acoustic set~15 minutes~Play three pieces with easy breaks and a clear ending. Review vocal comfort and guitar balance.',
'Build intensity through melody and rhythm.|Choose a personal interpretation rather than impersonation.',
'Forcing a higher chorus to match the record|Mistaking a distorted guitar for a need to distort the voice',
'Write and record an original two-section song and a three-song acoustic set.',
'Perform a three-song set with planned breaks.|Write a verse and chorus with a repeatable hook.|Demonstrate two comfortable keys for one section.');
stage('Electric guitar & grunge dynamics','Months 25–30, or when equipped','heart breed speed blue','Transfer guitar skills to electric and create intensity safely with the instrument.',
'Kurt Cobain — contrast clean and distorted guitar sounds.|Stephen Fitzpatrick — compare the spacious clean guitar texture with the vocal.',
'amp Set a comfortable clean amp volume|controls Learn gain volume and tone controls|quiet Mute unused strings at low gain|grunge Play power chord and arpeggio transitions|sync Rehearse distorted riffs at reduced tempo|slide Use small slides and controlled pitch',
'voicehealth Preserve a comfortable singing intensity over electric guitar|vocal Use a microphone instead of competing with amp volume|pitch Maintain pitch against louder accompaniment|vocal Work with a qualified rock vocal teacher before exploring distortion',
'interval Identify riff intervals|form Map electric guitar textures by section|earinterval Hear pitch against distorted guitar|rhythmdict Clap riff accents',
'grunge Switch clean to overdriven guitar between sections|songplay Keep singing while operating a simple guitar control|mac Add clean groove during a vocal line|songplay Rehearse electric arrangements without increasing vocal effort',
'Clean reset~5 minutes~Play chords quietly with clean amp; mute unwanted strings. Turn gain up slightly and check unwanted noise again.|Contrast~8 bars~Sing a clean phrase over a quiet guitar and then over a moderately driven guitar at similar audible volume. Keep the voice comfortable.|Band preparation~3 parts~Record a click, a rhythm track and a vocal take. Listen for guitar timing and vocal clarity.',
'Guitar saturation creates much of the grunge energy.|Any vocal grit work is optional and only with qualified guidance.',
'Shouting to overcome the amp|Attempting screamed imitation|Practicing through discomfort',
'Record acoustic and electric versions of one song, using the same comfortable vocal.',
'Demonstrate clean muting at two modest gain settings.|Sing a section over an electric accompaniment without strain.|Record clean and distorted guitar transitions in time.');
stage('Band musicianship & signature tone','Months 31–48','drain serve cool moon','Play with other musicians, develop musical identity and make arrangements that support the voice.',
'Kurt Cobain — study arrangement dynamics and repeated hooks.|Her’s — listen to how vocals and guitar leave space for the bass.',
'jam Rehearse count-ins stops and endings|triadgrips Use voicings that avoid crowding bass|sync Lock guitar with drums|form Plan contrasting arrangements|controls Compare clean modulation and overdrive',
'vocal Practice microphone distance and consistent clarity|pitch Maintain intonation with another musician|vocal Develop personal phrasing without imitation|voicehealth Plan breaks and safe monitor volume',
'transcribechords Chart an unfamiliar song|voicelead Identify common tones|form Map tension and release|motif Develop a melodic theme',
'jam Rehearse with a band or recorded guide track|songplay Cue transitions while singing|songplay Arrange a song in two styles|songplay Record a live take and request specific feedback',
'Band simulation~20 minutes~Lay down a quiet click or backing and rehearse a song with count-in, verse, chorus, break and ending. Then try with another player.|Texture lab~3 versions~Play sparse clean chords, fuller rhythm and muted power chords; sing the same comfortable melody.|Feedback loop~2 takes~Listen to a recorded take with a musician and fix one timing or balance issue.',
'Let the bass and drums carry weight.|Choose vocal melodies that remain clear against guitar.',
'Overplaying under the voice|Ignoring monitor levels|Copying a singer’s physical vocal strain',
'Arrange three songs for a band and rehearse at least one with another musician.',
'Cue a clean start and ending with another musician or backing.|Record two distinct arrangements in a comfortable key.|Perform a 20-minute set with planned breaks.');
stage('Original artist & performance','Year 5 onward','where aero under chamber','Create an original sound inspired by grunge and indie while continuing to protect and improve your voice.',
'Kurt Cobain — study emotional storytelling, not the extreme vocal delivery.|Stephen Fitzpatrick and Mac DeMarco — study melody, texture and space.',
'form Plan a live set with contrasting guitar textures|motif Develop recognizable guitar themes|controls Reproduce an amp setup consistently|sync Maintain groove in unfamiliar arrangements',
'vocal Refine a distinctive natural tone with feedback|pitch Retest comfortable pitch control regularly|vocal Adapt phrasing to different venues and microphones|voicehealth Make a sustainable rehearsal and rest plan',
'form Arrange originals with contrasting sections|motif Develop a hook in multiple keys|transcribe Transcribe a new melody by ear|voicelead Create a complementary guitar line',
'songplay Record originals with guitar and voice|jam Rehearse a live set and recover from errors|songplay Adapt an arrangement on the fly|songplay Review recordings and revise one aspect at a time',
'Original release~3 songs~Develop three original melodies and arrangements. Record demos, gather feedback and revise one element per version.|Set simulation~30 minutes~Plan songs with breaks and comfortable keys. Record a continuous performance and evaluate time, pitch, tone and recovery.',
'Your sound should serve your own songs.|Leave vocal effects optional and prioritize sustainable technique.',
'Treating a checklist as mastery|Trying to match a recording’s extreme vocal sound|Ignoring recurring discomfort',
'Produce three original songs, rehearse a short live set and seek experienced musician or teacher feedback.',
'Perform a 30-minute set with breaks and comfortable keys.|Record three original songs with distinct hooks.|Explain your artistic choices and demonstrate a revised arrangement.');
export const genres=[{name:'Singer-songwriter',levels}];
export const skillTree=levels.map(l=>[l.name,...l.mentors]);
export const allSongs=levels.flatMap(l=>l.songs);
export const allSkills=levels.flatMap(l=>l.groups.flatMap(g=>g.tasks.map(t=>({...t,group:g.name,level:l.id,genre:l.genre}))));
export const allTasks=levels.flatMap(l=>[...l.groups.flatMap(g=>g.tasks),...l.projectTasks,...l.testTasks,...l.exercises.map(e=>({id:e.id,text:e.name}))].map(t=>({...t,level:l.id,genre:l.genre})));
export const levelLabel=l=>l?l.genre+' · Level '+l.rank:'Unknown level';
export const taskLookup=new Map(allTasks.map(t=>[t.id,t]));
export const songLookup=new Map(allSongs.map(s=>[s.id,s]));
export function getCurrentLevel(isReady){return levels.find(l=>!isReady(l))||levels[levels.length-1]}
export function isPhaseUnlocked(genre,isReady){const index=genres.findIndex(g=>g.name===genre);return index>=0&&genres.slice(0,index).every(g=>g.levels.every(isReady))}

export function isLevelReady(l,state){
 const rating=getRecord(state,'scores',l.key,null);
 const checked=t=>getRecord(state,'checks',t.id,false)===true;
 return !!rating?.values&&rating.values.length===10&&rating.values.every(v=>Number.isFinite(v)&&v>=3&&v<=5)&&rating.values.reduce((a,b)=>a+b,0)>=40&&l.testTasks.every(checked)&&l.songs.filter(s=>getRecord(state,'songs',s.id,{}).stage==='mastered').length>=3&&l.groups.flatMap(g=>g.tasks).every(checked);
}

