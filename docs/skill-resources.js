// Skill IDs are stable curriculum IDs, so adding links never changes saved progress.
// A tutorial can be shared where several skills build on the same underlying lesson.
// For open-ended skills the focus cue explains how to adapt the linked lesson.
const providers={c:"This is Classical Guitar",m:"musictheory.net",j:"JustinGuitar",o:"Open Music Theory",p:"University of Puget Sound",a:"Chords of Orion",t:"TonedEar",f:"Fundamental Changes",y:"Video lesson",b:"Texas Blues Alley"};
const catalog={};
function add(key,provider,title,url){catalog[key]=Object.freeze({title,provider:providers[provider]||provider,url})}
function classic(key,title,slug){add(key,"c",title,"https://www.thisisclassicalguitar.com/"+slug+"/")}
function theory(key,title,n){add(key,"m",title,"https://www.musictheory.net/lessons/"+n)}
function ear(key,title,slug){add(key,"m",title,"https://www.musictheory.net/exercises/"+slug)}
function omt(key,title,slug){add(key,"o",title,"https://openmusictheory.github.io/"+slug+".html")}
function puget(key,title,slug){add(key,"p",title,"https://musictheory.pugetsound.edu/mt21c/"+slug+".html")}
function video(key,title,id,provider="y",seconds=0){add(key,provider,title,"https://www.youtube.com/watch?v="+id+(seconds?"&t="+seconds+"s":""))}


classic("posture","Sitting and guitar position","basic-posture-and-sitting-position-guitar");
classic("tuning","Tuning the classical guitar","tuning-the-classical-guitar");
classic("left","Left-hand technique and position","left-hand-technique-and-position");
classic("relax","Left-hand tension and relaxation","lesson-left-hand-tension-relaxation-exercises-guitar");
classic("clearance","String clearance and clean notes","left-hand-clearance-avoid-muting");
classic("metro","10-step metronome lesson","metronome-lesson");
classic("fret","Every note on the guitar","learn-every-note-on-guitar-with-chromatic-scales");
classic("barre","Barre lessons and exercises","barre-lessons-and-exercises-for-guitar");
classic("slur","Hammer-ons and pull-offs","lesson-slurs-for-classical-guitar");
classic("triadarp","Triadic arpeggios","lesson-triadic-arpeggios");
add("changes","j","One-minute chord changes","https://www.justinguitar.com/guitar-lessons/one-minute-changes-stage-5-bc-154");
video("openchords","Eight essential open chords","lRJ_d3PqPIQ");
video("caged","CAGED system","7MbwbWSeZjc","j");
add("triadgrips","j","Triad chord grips","https://www.justinguitar.com/guitar-lessons/triad-chord-grips-im-151");
theory("staff","Staff, clefs and ledger lines",10);
theory("duration","Note duration",11);
theory("meter","Measures and time signature",12);
theory("steps","Steps and accidentals",20);
theory("compound","Simple and compound meter",15);
theory("major","The major scale",21);
theory("minor","The minor scales",22);
theory("interval","Generic intervals",30);
theory("interval2","Specific intervals",31);
theory("chords","Introduction to chords",40);
theory("sevenths","Seventh chords",45);
theory("cadence","Phrases and cadences",55);
theory("progression","Common chord progressions",57);
video("circle","Circle of fifths for guitar","qF3mJzDulJ8");
omt("sync","Syncopation in pop/rock music","syncopation");
omt("secondary","Applied chords (secondary dominants)","appliedChords");
omt("voicelead","Melodic voice leading","melodicKeyboardStyle");
omt("modes","Collections and scales (modes)","scales2");
omt("form","Musical form and modules","popRockForm-containers");
puget("harmrhythm","Harmonic rhythm","HarmonicRhythm");
puget("motif","Motive and development","MotiveSection");
video("swing","How to play swing rhythms","ah7CUFMFnJM");
video("extended","9th, 11th and 13th chords","7V2bUFmaYEY");
video("altered","Altered dominant chords","63-PX9XvrKg");
ear("earinterval","Interval ear training","ear-interval");
ear("earchord","Chord ear training","ear-chord");
add("sing","j","Play what you hear exercise","https://www.justinguitar.com/guitar-lessons/play-what-you-hear-exercise-et-002");
add("transcribe","j","Transcribing melodies (module 1)","https://www.justinguitar.com/modules/transcribing-1");
add("transcribechords","j","Transcribing chords and melodies","https://www.justinguitar.com/classes/transcribing");
add("dictation","t","Melodic dictation practice","https://tonedear.com/ear-training/melodic-dictation-practice");
add("progressionear","t","Chord progression ear training","https://tonedear.com/ear-training/chord-progressions");
add("rhythmdict","HarmoniQ","Rhythmic dictation practice","https://harmoniqmusic.com/ear-training/rhythmic-dictation/");
add("earext","Teoria","Extended chord ear training","https://www.teoria.com/en/exercises/xe.php");
add("twolines","Sierra College / LibreTexts","Listening to two lines","https://human.libretexts.org/Courses/Sierra_College/Equipping_the_Musical_Ear/17%3A_Harmonic_Dictation/17.04%3A_Listening_to_Two_Lines");
add("pent","Fender","A minor pentatonic scale","https://www.fender.com/articles/scales/a-minor-pentatonic-guitar-scale");
add("bluescale","Fender","Blues scale on guitar","https://www.fender.com/articles/scales/blues-guitar-scale");
video("blues12","12-bar blues style","0TxlHjPK0yk","j");
video("slide","How to play a fretted slide","rxFxozjxHeE");
video("call","Call and response blues","W19IV3SOAVI");
add("improv","j","Blues guitar and easy improvisation","https://www.justinguitar.com/modules/blues-guitar-easy-improvisation");
video("turnaround","Beginner blues turnaround","Oxvna-fuXBM");
video("double","Blues rhythm and lead double stops","vcaY3xf3o84");
video("pent5","Five minor pentatonic positions","ZHBomQaAvQo","j");
add("pentmajor","GuitarLessons.com","Major pentatonic scale","https://www.guitarlessons.com/guitar-lessons/lead-guitar-quick-start-series/the-major-pentatonic-guitar-scale/");
video("mix","Mixing major and minor pentatonics","Fi1BWmg3JUk");
add("slidingdouble","b","Sliding double stops","https://texasbluesalley.com/woodshed/free-lessons/smooth-srv-style-sliding-double-stops");
add("target","f","Targeting blues chord tones","https://www.fundamental-changes.com/targeting-chord-tones/");
add("bbbox","Blues Guitar Insider","B.B. King blues box","https://www.bluesguitarinsider.com/learn-to-play-blues-guitar/b-b-king-blues-box");
video("bbphrase","B.B. King phrasing and six notes","zSTAvmXG5m8");
video("minorblues","12-bar minor blues lesson","dFlc1yIHUjc");
add("chromatic","Learn2PlayJazz","Chromatic approach notes","https://www.learn2playjazz.com/free-lessons-1/chromatic-approach-notes");
video("jazzblues","Blues substitutions: jazz blues","MLUigFm4NrY");
add("displace","f","Rhythmic displacement for blues guitar","https://www.fundamental-changes.com/rhythmic-displacement-for-blues-guitar/");
video("gospel","Gospel blues turnaround","1e3NrsB_jb0");

add("tab","Alfred Music","Read guitar sheet music and tab","https://www.alfred.com/blogs/news/how-to-read-guitar-sheet-music-and-tab");
add("scaleear","Teoria","Scale ear training","https://www.teoria.com/en/exercises/se.php");
video("rootear","Sing chord roots to recognize progressions","hR3oE7CECJM","Berklee Online");


video("pick","Alternate picking for beginners","aQZmU0RO9gU");
video("quiet","Muting unused strings","-71rHPQC96g");
video("king","B.B. box and vibrato","SZgDegxJHic");
video("bbclass","B.B. King masterclass on vibrato and ninths","qvFraycGx74");
video("albert","Albert King lead guitar","lX68qtHEeeY");
video("buddy","Five lessons from Buddy Guy","8NnQG2F_I1c");
video("trucks","Derek Trucks slide technique","iSPm8D1pq44");
video("jimi","Hendrix double stops","jFnZn0QDqPw");
video("amp","Electric guitar and amp setup","zxP6SKkHNdc");
video("controls","Amplifier controls","yP1Rfb5AyD8");
video("texas","Stevie Ray Vaughan shuffle","yNV2eE-0veo");
video("leg","Legato in blues","hktWfxOLXbg");
video("forms","Eight, twelve and sixteen bars","gpUCHjORCfc");
video("jam","Blues jam etiquette","yOTXeep8SAw");
video("elmore","Elmore James slide riff","dWQ49eqV4zs");
video("gary","Gary Moore vibrato","LJhGRGO0j4Y");
video("reed","Jimmy Reed rhythm","CifTL0y2DUA");
video("mud","Mannish Boy riff","aIcQdZ8dXKY");
video("storm","Stormy Monday chords","piLFfn_5bsQ");
video("hide","Freddie King instrumental themes","tAKcJo1zCfg");
video("hook","Hooker riff lesson","dutLP1SoSLs");
video("rush","Otis Rush minor blues","YJ7spt3Ipm4");
video("slideblues","Muddy Waters slide","bggToslhDQg");
video("lucille","Lucille phrasing","mXCNXLepEiM");
video("johnson","Robert Johnson acoustic blues","VdiYasPjtDI");
add("bend","Guitar World","Pitch control in bends","https://www.guitarworld.com/lessons/techniques/how-to-bend-guitar-strings");
add("ford","Guitar World","Robben Ford and jazz blues","https://www.guitarworld.com/lessons/robben-ford-jazz-blues-guitar");
add("collins","Guitar World","Albert Collins staccato","https://www.guitarworld.com/lessons/albert-collins-telecaster-blues");
add("tbone","Guitar World","T-Bone Walker chord voicings","https://www.guitarworld.com/lessons/kirk-fletcher-t-bone-walker");
add("green","Guitar World","Peter Green phrasing","https://www.guitarworld.com/lessons/peter-green-tasteful-soloing");
add("srv","Guitar World","Texas blues vocabulary","https://www.guitarworld.com/lessons/stevie-ray-vaughan-5-licks");
classic("nylon","Vibrato on nylon strings","vibrato-lesson-classical-guitar");
video("mayer","Gravity · lead and rhythm","meTA94z56GE","GuitarZero2Hero");
video("trio","Who Did You Think I Was · riff and groove","JIGxecgvE7Y");
video("rain","Covered in Rain · live dynamics","S98vyWCvRr8");
video("cross","Crosscut Saw · rhythmic accents","lZonjOU5pH8");
add("walker","Guitar World","T-Bone Walker · swing and chords","https://www.guitarworld.com/lessons/t-bone-walker-blues-guitar");
add("voicehealth","NIDCD","Taking care of your voice","https://www.nidcd.nih.gov/health/taking-care-your-voice");
add("vocal","Berklee Online","Voice resources and lessons","https://online.berklee.edu/takenote/category/voice/");
add("pitch","musictheory.net","Note ear training","https://www.musictheory.net/exercises/ear-note");
add("songplay","JustinGuitar","Beginner guitar course","https://www.justinguitar.com/classes/beginner-guitar-course-grade-one");
add("grunge","Fender","Nirvana guitar songs and riffs","https://www.fender.com/articles/songs/learn-nirvana-songs-on-guitar");
video("indie","What Once Was guitar lesson","vW7VKXyGce0");
video("mac","Freaking Out the Neighborhood guitar lesson","vY3IPiZlZCM");
video("about","About a Girl guitar lesson","Vc8PkSiA9Ds");
video("polly","Polly guitar lesson","DNHiXj3g_aE");
const assignments=new Map();
export function attachLesson(id,key){
 if(!catalog[key])throw Error("Unknown lesson "+key);
 assignments.set(id,catalog[key]);
}
export const resourceForSkill=id=>assignments.get(id)||null;
export const resourcesForSkill=id=>assignments.has(id)?[assignments.get(id)]:[];
export const chordLesson=key=>catalog[key];

