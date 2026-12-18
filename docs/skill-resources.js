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
function ambient(key,title,seconds){video(key,title,"SkHNF33pmEU","a",seconds)}

classic("posture","Sitting and guitar position","basic-posture-and-sitting-position-guitar");
classic("tuning","Tuning the classical guitar","tuning-the-classical-guitar");
classic("left","Left-hand technique and position","left-hand-technique-and-position");
classic("right","Right-hand technique and position","right-hand-technique-for-classical-guitar");
classic("relax","Left-hand tension and relaxation","lesson-left-hand-tension-relaxation-exercises-guitar");
classic("clearance","String clearance and clean notes","left-hand-clearance-avoid-muting");
classic("coord","Beginner technique and coordination","lesson-beginner-technique-exercises-for-classical-guitar");
classic("cross","String crossing exercise","beginner-string-crossing-exercise-guitar");
classic("mute","Muting bass strings","muting-bass-strings-at-cadences");
classic("metro","10-step metronome lesson","metronome-lesson");
classic("stroke","Rest and free strokes","rest-free-strokes-lesson");
classic("alternate","Alternating right-hand fingers","alternating-right-hand-fingers-classical-guitar");
classic("arp","Beginner arpeggios","beginner-arpeggio-exercises-lesson-guitar");
classic("arp2","Intermediate arpeggios","intermediate-arpeggio-exercise-for-guitar");
classic("giuliani","Giuliani right-hand arpeggios","lesson-giuliani-120-right-hand-arpeggios");
classic("tone","Right-hand tone production","lesson-right-hand-tone-production-guitar");
classic("balance","Bring out melody and other voices","how-to-bring-out-the-melody");
classic("rhythm","Introduction to rhythm","introduction-to-rhythm-part-1");
classic("fret","Every note on the guitar","learn-every-note-on-guitar-with-chromatic-scales");
classic("barre","Barre lessons and exercises","barre-lessons-and-exercises-for-guitar");
classic("legato","How to play legato","how-to-play-legato-on-classical-guitar");
classic("slur","Hammer-ons and pull-offs","lesson-slurs-for-classical-guitar");
classic("shift","Shifts and string squeak exercises","lesson-shifts-string-squeak-guitar");
classic("position","Left-hand position playing","lesson-left-hand-position-playing-and-practice");
classic("tremolo","Tremolo for classical guitar","tremolo-for-classical-guitar");
classic("harmonics","Natural and artificial harmonics","lesson-harmonics-classical-guitar");
classic("triadarp","Triadic arpeggios","lesson-triadic-arpeggios");
classic("polyphony","Bach two-voice playing lesson","bourree-bwv-996-bach-lesson-pdf");
classic("articulation","Right-hand articulation","right-hand-articulation-classical-guitar");
classic("musical","Playing musically","lesson-playing-musically-on-classical-guitar");
classic("tension","Avoiding tension while playing","lesson-avoiding-tension-while-playing");
classic("repertoire","Practicing technique through repertoire","lesson-practicing-technique-through-your-repertoire");
classic("evaluate","Use video as an evaluation tool","using-video-as-a-practice-evaluation-tool");
classic("prepare","How to prepare a piece","scott-morris-how-to-prepare-a-piece");
classic("dropd","Drop D tuning in practice","lesson-tanz-fuhrmann");
add("changes","j","One-minute chord changes","https://www.justinguitar.com/guitar-lessons/one-minute-changes-stage-5-bc-154");
video("openchords","Eight essential open chords","lRJ_d3PqPIQ");
video("thumb","Guided thumb independence","wAftid-ApEI");
video("travis","Basic fingerstyle and Travis picking","K2Z3RZc5t-A","j");
video("bassmelody","Bass and melody at the same time","7yfLhn9wCg8");
video("movingbass","Fingerpicking blues with moving bass","-k7Z7MgZAV4");
video("percussion","Simple percussive guitar technique","l8gNPl0tnMY");
video("caged","CAGED system","7MbwbWSeZjc","j");
add("triadgrips","j","Triad chord grips","https://www.justinguitar.com/guitar-lessons/triad-chord-grips-im-151");
add("chordmelody","Sound Guitar Lessons","Improvise chord melodies","https://www.soundguitarlessons.com/blog/how-to-improvise-jazz-guitar-chord-melodies-part-1-minor-7th-chords");
video("reharm","Reharmonising a melody note","9hldVlIe_aI","j");
theory("staff","Staff, clefs and ledger lines",10);
theory("duration","Note duration",11);
theory("meter","Measures and time signature",12);
theory("steps","Steps and accidentals",20);
theory("compound","Simple and compound meter",15);
theory("major","The major scale",21);
theory("minor","The minor scales",22);
theory("degrees","Scale degrees",23);
theory("interval","Generic intervals",30);
theory("interval2","Specific intervals",31);
theory("chords","Introduction to chords",40);
theory("inversions","Triad inversion",42);
theory("sevenths","Seventh chords",45);
theory("diatonic","Diatonic triads",43);
theory("roman","Roman numeral analysis",44);
theory("diatonic7","Diatonic seventh chords",46);
theory("voicing","Voicing chords",51);
theory("nonchord","Nonharmonic tones",53);
theory("cadence","Phrases and cadences",55);
theory("progression","Common chord progressions",57);
video("circle","Circle of fifths for guitar","qF3mJzDulJ8");
omt("sync","Syncopation in pop/rock music","syncopation");
omt("secondary","Applied chords (secondary dominants)","appliedChords");
omt("borrowed","Modal mixture","modalMixture");
omt("counterpoint","Species counterpoint introduction","speciesIntro");
omt("motion","Types of contrapuntal motion","motionTypes");
omt("voicelead","Melodic voice leading","melodicKeyboardStyle");
omt("modes","Collections and scales (modes)","scales2");
omt("modal","Modal pop/rock harmony","popRockHarmony-EverettSystem2");
omt("form","Musical form and modules","popRockForm-containers");
omt("functions","Musical functions","functions");
puget("pedal","Pedal point","PedalPoint");
puget("harmrhythm","Harmonic rhythm","HarmonicRhythm");
puget("motif","Motive and development","MotiveSection");
puget("ternary","Ternary form","TernaryForm");
video("polyrhythm","Play and count 3 against 2","8LAAEkPADRA");
video("swing","How to play swing rhythms","ah7CUFMFnJM");
video("extended","9th, 11th and 13th chords","7V2bUFmaYEY");
add("sus","j","Power and suspended chord lesson module","https://www.justinguitar.com/modules/beginner-7-power-sus-chords");
add("add9","j","Gadd9 chord voicing","https://www.justinguitar.com/chords/g-add9");
video("altered","Altered dominant chords","63-PX9XvrKg");
add("nonfunctional","University of Tennessee","Non-functional harmony","https://music.utk.edu/wp-content/uploads/2023/05/Non-FunctionalHarmony.pdf#page=1");
add("decay","UC Irvine Max Cookbook","Attack, decay, sustain and release","https://music.arts.uci.edu/dobrian/maxcookbook/adsr-amplitude-envelope");
ear("fretquiz","Fretboard note identification","fretboard");
ear("earpitch","Note ear training","ear-note");
ear("earinterval","Interval ear training","ear-interval");
ear("earchord","Chord ear training","ear-chord");
ear("earscale","Scale ear training","ear-scale");
add("sing","j","Play what you hear exercise","https://www.justinguitar.com/guitar-lessons/play-what-you-hear-exercise-et-002");
add("transcribe","j","Transcribing melodies (module 1)","https://www.justinguitar.com/modules/transcribing-1");
add("transcribechords","j","Transcribing chords and melodies","https://www.justinguitar.com/classes/transcribing");
add("functional","t","Functional ear training: scale degrees","https://tonedear.com/ear-training/functional-solfege-scale-degrees");
add("dictation","t","Melodic dictation practice","https://tonedear.com/ear-training/melodic-dictation-practice");
add("progressionear","t","Chord progression ear training","https://tonedear.com/ear-training/chord-progressions");
add("rhythmdict","HarmoniQ","Rhythmic dictation practice","https://harmoniqmusic.com/ear-training/rhythmic-dictation/");
add("earinversion","Teoria","Triad ear training","https://teoria.com/en/exercises/c3e.php");
add("earext","Teoria","Extended chord ear training","https://www.teoria.com/en/exercises/xe.php");
add("twolines","Sierra College / LibreTexts","Listening to two lines","https://human.libretexts.org/Courses/Sierra_College/Equipping_the_Musical_Ear/17%3A_Harmonic_Dictation/17.04%3A_Listening_to_Two_Lines");
ambient("ambientacoustic","Ambient acoustic guitar",10334);
ambient("ambientvoicing","Ambient chord voicings",626);
ambient("ambientlayers","Layering parts and textures",1485);
ambient("ambientlead","Ambient lead playing",1913);
ambient("ambientphrase","Ambient phrasing",3105);
ambient("ambientloop","Looping and Frippertronics",3883);
ambient("ambienttune","Alternate tunings",6365);
ambient("ambientdrone","Using drones",7062);
ambient("ambient9","The ninth interval",7641);
ambient("ambienttone","Ambient guitar tone",11965);
add("soundscape","Ambient Guitar","Soundscapes tutorial","https://ambientguitar.net/how-to-play/soundscapes");
add("drone","Ambient Guitar","Using drones","https://ambientguitar.net/how-to-play/drones");
video("dadgad","How to tune to DADGAD","J1FPDv2GHRg","j");
video("modemusic","Play along with all seven modes","C4_WgQtP1mY");
add("reverb","Audacity","Free reverb and recording effect","https://www.audacityteam.org/features/reverb/");
add("pent","Fender","A minor pentatonic scale","https://www.fender.com/articles/scales/a-minor-pentatonic-guitar-scale");
add("bluescale","Fender","Blues scale on guitar","https://www.fender.com/articles/scales/blues-guitar-scale");
video("blues12","12-bar blues style","0TxlHjPK0yk","j");
video("bluesriff","Easy 12-bar blues riffs","xWexaS61NwY");
video("slide","How to play a fretted slide","rxFxozjxHeE");
video("call","Call and response blues","W19IV3SOAVI");
add("improv","j","Blues guitar and easy improvisation","https://www.justinguitar.com/modules/blues-guitar-easy-improvisation");
add("bluesrhythm","j","Essential blues rhythm lessons","https://www.justinguitar.com/modules/essential-blues-rhythm/");
video("turnaround","Beginner blues turnaround","Oxvna-fuXBM");
video("vibrato","Vibrato on acoustic blues","Fpc_ixGVbZk");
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
video("solo","Acoustic fingerstyle blues","NkX2phM9sNk");
video("jazzblues","Blues substitutions: jazz blues","MLUigFm4NrY");
add("displace","f","Rhythmic displacement for blues guitar","https://www.fundamental-changes.com/rhythmic-displacement-for-blues-guitar/");
video("gospel","Gospel blues turnaround","1e3NrsB_jb0");
video("backing","Gospel blues backing track and tips","maRZoZjNqts");
add("jazzbb","b","B.B. King V-chord lick","https://texasbluesalley.com/woodshed/free-lessons/jazzy-bb-king-v-chord-lick");

add("tab","Alfred Music","Read guitar sheet music and tab","https://www.alfred.com/blogs/news/how-to-read-guitar-sheet-music-and-tab");
add("chordchart","TrueFire","Guitar chord charts","https://truefire.com/guitar-chord-charts");
add("susear","t","Chord identification including suspended chords","https://tonedear.com/ear-training/chord-identification");
add("scaleear","Teoria","Scale ear training","https://www.teoria.com/en/exercises/se.php");
video("rootear","Sing chord roots to recognize progressions","hR3oE7CECJM","Berklee Online");
add("modeguitar","TheGuitarLesson.com","Guitar scale modes","https://www.theguitarlesson.com/guitar-theory/guitar-scales/scale-modes/");

// Explicit per-skill assignments. Use '-' only for unused indices; each existing skill is checked by tests.
const groups={
"L1-G0":"posture;tuning;left;right;relax|Lift and refret until you find the lightest pressure that sounds clean.;clearance;coord;mute;changes;metro",
"L1-G1":"stroke;stroke;alternate;arp|Start with the thumb alone on strings 6, 5 and 4.;arp;arp|Pluck p and i together, then p and m together.;tone|Play the same note quietly, then medium, then loudly without changing tempo.",
"L1-G2":"pent;blues12;bluesriff;slide;slur;call;improv",
"L1-G3":"ambientdrone;ambientacoustic|Let a fretted note overlap an open string until it decays naturally.;ambientacoustic|Change one finger at a time without breaking the sustained sound.;motif;decay|Observe the natural decay of each plucked note.;ambientphrase|Leave a full measure empty between phrases.;tone|Use a soft flesh-first attack.",
"L1-G4":"staff|Name the notes A–G before locating them on guitar.;steps;steps;interval2|Restrict practice to octaves first.;interval;duration;rhythm;meter;chords;pent;fret;openchords",
"L1-G5":"sing|Hear one note, sing it back, then verify on guitar.;earinterval|Set ascending and descending intervals and identify the direction first.;earchord|Enable only major and minor triads.;earinterval|Enable perfect fifth and octave only.;rhythmdict;sing|Sing three notes without looking and locate them on guitar.",
"L2-G0":"travis;thumb;bassmelody;balance;travis;barre|Practice reduced barres across two or three strings first.;sync;arp2",
"L2-G1":"blues12;sevenths|Build dominant seventh chords and play them in the blues form.;bluescale;blues12;turnaround;vibrato;bluesriff;double;improv|Use a slow 12-bar backing track and answer your own phrases.",
"L2-G2":"harmonics;pedal;sus;ambientvoicing;arp2|Keep open strings ringing between chord changes.;motif|Repeat a two-note motif with one small variation.;musical|Make each repeat gradually louder or softer.",
"L2-G3":"major;minor;chords;sevenths;sus;progression|Identify I, IV and V in your key.;diatonic;bluescale;swing;fret;chordchart|Learn each listed seventh and suspended voicing. Use the companion theory lessons to understand the shapes.",
"L2-G4":"earinterval|Enable major and minor thirds.;sing|Sing phrases using only the notes of your minor pentatonic scale.;dictation;progressionear|Track the roots I, IV and V.;rootear|Listen for the lowest note and sing the root.;swing|Clap straight eighths and then shuffle to compare.;functional|Listen for the tonic after a short phrase.",
"L3-G0":"movingbass;bassmelody;sync|Apply the offbeat accents to the melody while keeping alternating bass steady.;polyphony;barre;legato;shift;tremolo;giuliani|Add short single-note phrases between arpeggios.",
"L3-G1":"pent5;pentmajor;pent5|Connect neighboring shapes by sliding to the next root.;mix;double;vibrato|Combine controlled fretted slides and gentle vibrato, prioritizing clean pitch.;target;turnaround;bbbox;pent5|Move root-based patterns to three unfamiliar keys.",
"L3-G2":"ambientvoicing;add9;harmonics;dropd;ambientlayers|Apply the layering idea acoustically by assigning bass and upper notes to independent rhythmic patterns.;modemusic;ambientlayers;soundscape|Alternate stable drones with one dissonant upper note, then resolve.;ambientacoustic",
"L3-G3":"diatonic;roman;inversions;sevenths;caged;target|Target a different chord tone at each change, using fingerstyle bass.;extended;circle;modes;voicelead;sync;compound",
"L3-G4":"transcribe|Transcribe one or two bars of a blues recording by ear.;progressionear;scaleear|Compare major and minor pentatonic sounds via guitar.;functional;earchord|Enable dominant and major sevenths.;rhythmdict;sing|Invent a phrase, sing it and then match your guitar.",
"L4-G0":"balance|Separate bass, middle voice and melody at three volume levels.;counterpoint;tremolo;sync|Add anticipations or offbeat accents without disturbing the pulse.;movingbass;harmonics|Alternate an artificial harmonic melody with open-string bass.;percussion|Use light fingertip contact on strings only, and skip hard body strikes on classical guitar.;chordmelody;balance|Record yourself bringing a different voice forward each time.",
"L4-G1":"bbphrase;mix;slidingdouble;chromatic;target;solo;jazzblues;displace;call|Answer a lead phrase with a short rhythm-chord figure.",
"L4-G2":"dadgad;ambientdrone|Use two ringing strings and vary a third voice.;modal;harmonics|Let several successive harmonics overlap.;ambientlayers;nonchord|Use one dissonant interval over a drone, then resolve it.;motif|Develop one motif through repetition, register and rhythm.;soundscape|Shape a two-minute rise and fall without effects.;ambientlead|Use blues-like slides and vibrato as sparse gestures, not a separate blues study.",
"L4-G3":"modes;secondary;borrowed;borrowed;extended;jazzblues|Compare each altered chord with its original function.;voicelead|Move one part by semitone through adjacent chords.;nonfunctional;counterpoint;form;cadence",
"L4-G4":"transcribe;earinversion|Enable inversions in the exercise settings.;twolines;earchord|Practice seventh chord qualities.;transcribechords;sing|Imagine and sing an original phrase before touching a string.;functional|Listen for unstable scale degrees resolving to the tonic.;rhythmdict|Compare versions with a different accent or subdivision.",
"L5-G0":"polyphony|Separate each voice, then recombine with independent dynamics.;movingbass;polyrhythm|Keep the bass pulse in two while the upper voice plays three.;motion|Write a contrasting second melody with contrary and oblique motion.;tremolo|Maintain even p-a-m-i attack at musical tempos.;harmonics|Combine natural and artificial harmonics with a sustained bass.;chordmelody;shift|Plan guide fingers and shift without extra noise.;repertoire|Combine classical articulation and contemporary alternating-bass technique in an original study.",
"L5-G1":"pent5|Connect all boxes across the neck while following chord tones.;gospel;jazzblues;vibrato|Use controlled vibrato, slides and subtle pitch inflection on nylon rather than forcing steel-string bends.;motif|Create a recurring two-bar blues motif and vary rhythm and ending.;displace;voicelead|Connect chord tones across blues changes by semitone.;solo;gospel|Compare a standard blues turnaround with a gospel or jazz variation.",
"L5-G2":"ambientphrase|Create a five-minute improvisation with a recurring motif.;ambientlayers|Use separately planned bass, middle and upper voices on solo guitar.;nonfunctional|Avoid tonic-defining thirds and strong cadences until the ending.;ambientvoicing|Alter one chord tone at a time.;ambienttune;ambientacoustic|Experiment with attack location and resonance. Effects are optional.;soundscape|Build and release tension across a five-minute form.;ambientloop|Practice layering by recording takes if you have no looper.",
"L5-G3":"borrowed;altered;borrowed;pedal;reharm;motif;harmrhythm;polyrhythm;voicelead;form",
"L5-G4":"transcribe|Transcribe a complete short solo in sections, then play from memory.;earext;progressionear|Name harmonic functions before checking with the guitar.;twolines|Progress to three voices after identifying two reliably.;earinversion|Sing bass notes separately from chord roots.;sing|Record the sung phrase, then reproduce it.;rhythmdict|Check offbeat placement against a click.",
"L6-G0":"tension;fretquiz|Practice random notes on all six strings without relying on fixed boxes.;balance;polyphony|Plan independent bass and melody, then introduce an inner line.;repertoire|Apply a familiar technique to an unfamiliar passage or key.;prepare",
"L6-G1":"counterpoint|Write or improvise complementary independent lines.;chordmelody;polyphony;giuliani|Apply combinations from the studies to an original multi-voice piece.;musical|Control tone and phrasing while switching among arpeggios, slurs and tremolo.",
"L6-G2":"target|Improvise over a minor blues or a substituted progression you have not practiced.;bbphrase|Play the same idea with contrasting dynamics, timing and articulation.;mix|Include chromatic approach notes to chord tones without losing the major/minor contrast.;motif|Create and transform your own motif rather than memorizing another lick.;solo|Improvise bass, chords and melody continuously.;chordmelody|Combine blues phrasing with fingerstyle harmony and space.",
"L6-G3":"soundscape|Design a coherent 8–12 minute structure with recurring motifs and contrasting textures.;nonfunctional|Resolve tensions by ear rather than fixed functional progressions.;form|Write a three-section narrative with a distinct climax and return.;ambientacoustic|Build a recognizable personal texture with touch, harmonics and resonant open strings.;ambientphrase|Use rests as deliberate structural events.;ambientlead|Write a singable lead line above a restrained sustained texture.",
"L6-G4":"altered|Analyze secondary dominants, borrowed and altered chords in a new piece.;counterpoint;reharm;nonfunctional;form|Connect short forms into a larger multi-section design.;polyrhythm|Combine syncopation, odd subdivisions and changes of meter in an original piece.;balance|Treat bass, inner voice and melody as separate instrumental roles.;functions|Analyze a composition and identify how motifs and phrases create structure.",
"L6-G5":"functional|Recognize scale degrees in several keys without instruments.;sing|Hear and sing the phrase before playing it.;transcribe|Choose an unfamiliar recording and transcribe it without tab.;progressionear|Add unfamiliar harmonic progressions from recordings after the basic exercises.;twolines|Isolate a bass, middle and melodic voice by ear.;sing|Create a melody internally and reproduce it with expression."
};
const extras={
"fingerstyle-1-theory":"tab|Relate treble clef pitches to the notes on your guitar. Guitar notation sounds one octave lower.",
"fingerstyle-1-ear":"sing",
"fingerstyle-2-theory":"harmonics|Practice natural harmonics at frets 5, 7 and 12.;triadarp",
"fingerstyle-2-ear":"earinterval|Restrict the interval set at first, then use functional ear training for roots.",
"fingerstyle-3-theory":"triadgrips|Play the same triad in multiple inversions on adjacent string sets.;caged|Connect shapes along the neck horizontally.",
"fingerstyle-3-ear":"twolines",
"fingerstyle-4-theory":"harmonics|Use artificial harmonics as upper accompaniment.;motion",
"fingerstyle-4-ear":"twolines|Identify bass and upper melody first, then sing the inner line. Use the triad ear-training exercise for inversions.",
"fingerstyle-5-theory":"reharm;polyrhythm|Combine a counter-melody with contrasting rhythmic subdivisions.",
"fingerstyle-5-ear":"earext|Recognize extensions, then practice singing each voice separately using the two-line listening lesson.",
"fingerstyle-6-theory":"evaluate",
"fingerstyle-6-ear":"twolines|Choose an unfamiliar recording, transcribe each voice separately, then combine without looking.",
"ambient-1-theory":"functional|Find the tonal center and compare stable fifth/octave sounds against semitone tension.;decay",
"ambient-1-ear":"ambientdrone|Sing short motifs against a fixed acoustic open-string drone.",
"ambient-2-theory":"pedal|Hold a pedal tone while moving among sus and add9 voicings. Keep common notes ringing.",
"ambient-2-ear":"susear|Compare major, minor, sus2 and sus4 sounds. Notice the absence of a third in suspended chords.",
"ambient-3-theory":"modeguitar|Compare each mode's characteristic note over a drone, then add a ninth to the chord.;dropd",
"ambient-3-ear":"modemusic|Listen for and sing each mode's distinctive degree while its tonic drone plays.",
"ambient-4-theory":"dadgad;nonfunctional|Analyze a drone-based form without depending on dominant-tonic cadences.",
"ambient-4-ear":"ambientvoicing|Compare major, minor, suspended and extended voicings over a fixed bass.",
"ambient-5-theory":"pedal|Keep one pedal and change the surrounding chords between modal collections.;borrowed",
"ambient-5-ear":"twolines|Listen for separate sustained bass and upper voices, then identify when their texture changes.",
"ambient-6-theory":"soundscape;nonfunctional|Build a long-form piece around deliberately ambiguous tonal centers and return points.",
"ambient-6-ear":"motif|Listen to a long ambient track, identify its motif and mark each return or transformation.",
"blues-1-theory":"pent;blues12|Count the 12-bar pulse and compare shuffle and straight eighths.",
"blues-1-ear":"earinterval|Enable minor third and perfect fifth only. Sing each interval back.",
"blues-2-theory":"blues12|Use dominant sevenths on I, IV and V.;turnaround|Use the blues scale to connect the final two bars back to bar one.",
"blues-2-ear":"progressionear|Identify I, IV and V roots. Use the shuffle lesson to compare straight and swung subdivisions.",
"blues-3-theory":"minorblues;mix;target",
"blues-3-ear":"scaleear|Compare major and minor pentatonic melodies played on guitar, then label the chord change underneath.",
"blues-4-theory":"chromatic;jazzblues",
"blues-4-ear":"earinversion|Sing each chord's bass, then distinguish seventh chord qualities.",
"blues-5-theory":"gospel;extended|Focus on dominant 9th, 11th and 13th colors and their resolutions.",
"blues-5-ear":"displace|Clap the new accent placement, then sing how chromatic notes approach the target.",
"blues-6-theory":"jazzblues|Improvise over standard, minor and jazz blues using both straight and shuffle feels.;chordmelody|Integrate earlier fingerstyle and ambient techniques into a blues performance.",
"blues-6-ear":"transcribe|Transcribe an unfamiliar phrase, then immediately improvise a response in the same key."
};

const assignments=new Map();
function assign(prefix,values,separator){values.split(";").forEach((value,i)=>{
 if(!value||value==="-")return;
 // A cue is separated from its catalog key by |.
 const [key,focus]=value.split("|");
 const entry=catalog[key];
 if(!entry)throw new Error("Missing tutorial: "+key+" for "+prefix+i);
 assignments.set(prefix+separator+i,Object.freeze({...entry,...(focus?{focus}:{})}));
})}
for(const [prefix,values] of Object.entries(groups))assign(prefix,values,"-");
for(const [prefix,values] of Object.entries(extras))assign(prefix,values,"");
// A few composite checklist entries require two or more precisely scoped lessons.
const supplemental={
 "L2-G3-10":["sevenths","sus"],"L1-G4-0":["fret"],
 "fingerstyle-2-ear0":["rootear"],"fingerstyle-4-ear0":["earinversion"],
 "fingerstyle-5-ear0":["twolines"],"fingerstyle-5-theory1":["motion"],
 "ambient-1-theory0":["interval2"],"ambient-2-theory0":["sus","add9","voicelead"],
 "ambient-3-theory0":["extended"],"ambient-4-theory1":["form"],
 "blues-2-theory1":["bluescale"],"blues-2-ear0":["swing","rootear"],
 "blues-3-ear0":["progressionear","mix"],"blues-4-ear0":["earchord","rootear"],
 "blues-5-ear0":["chromatic"],"blues-6-theory0":["minorblues","swing"],
 "L5-G1-0":["target"],"L5-G1-3":["slide"],"L4-G0-0":["polyphony"],
 "L6-G4-0":["secondary","borrowed"],"L6-G2-2":["chromatic"],
 "L3-G1-5":["slide"], "L4-G4-7":["swing"],"L2-G4-4":["functional"],
 "L1-G5-1":["dictation"],"L3-G3-6":["add9"],"L5-G4-4":["twolines"]
};
export function resourceForSkill(id){return assignments.get(id)||null}
export function resourcesForSkill(id){
 const main=resourceForSkill(id);
 return main?[main,...(supplemental[id]||[]).map(key=>catalog[key])]:[];
}
