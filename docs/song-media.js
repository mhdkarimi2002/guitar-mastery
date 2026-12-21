// Stable repertoire IDs: links and guidance are separate from progress records.
const video=(id,title,scope)=>Object.freeze({id,title,scope,url:"https://www.youtube.com/watch?v="+id});
const recording=(id,title)=>video(id,title,"Recording");
const lesson=(id,title,scope="Song tutorial")=>video(id,title,scope);
const demo=(id,title)=>video(id,title,"Guitar demonstration");
const media=(recording,lessons,guide)=>Object.freeze({recording,lessons:Object.freeze(lessons),guide});
export const songMedia=Object.freeze({
 gravity:media(recording("yOYlQbNyqB8","John Mayer — Gravity"),[lesson("meTA94z56GE","Gravity · Rhythm and lead","Rhythm and lead lesson")],"Play the opening and one verse. Leave room after each double stop. Slide to the pitch on nylon, then revisit the bend on electric."),
 slow:media(recording("aEi646akxko","John Mayer — Slow Dancing in a Burning Room"),[lesson("wK9ouKbGYWQ","Slow Dancing in a Burning Room · Double stops","Double stops lesson")],"Play the intro and first verse. Isolate the upper notes and mute the adjacent strings. Add the bass only when the top line is connected."),
 out:media(recording("xKHjwrArJpI","John Mayer — Out of My Mind"),[lesson("w6dVuH8qRXA","Out of My Mind · Intro solo","Intro solo lesson")],"Learn the live introduction in two-bar chunks. Check every bend against a fretted target. Leave one full beat of silence before your reply."),
 who:media(recording("CzliomTo8S0","John Mayer — Who Did You Think I Was"),[lesson("JIGxecgvE7Y","Who Did You Think I Was · Trio groove","Trio groove lesson")],"Play the main riff and two verse cycles. First practice on muted strings. Keep the low notes short and return from each fill in time."),
 shuffle:media(recording("PwMC3W3BE4c","T-Bone Walker — T-Bone Shuffle"),[lesson("k_x9-DeBfDo","T-Bone Shuffle · Swing rhythm","Swing rhythm lesson")],"Clap the pickup, then sing the riff. Play the theme and a chorus of short chord punches. Keep the backbeat steady when the lead comes in."),
 cross:media(recording("Fb3EMo6Hlnk","Albert King — Crosscut Saw"),[lesson("lZonjOU5pH8","Crosscut Saw · Syncopated rhythm","Syncopated rhythm lesson")],"Tap the bass accents and count the offbeats aloud. Play two cycles of the rhythm part and leave the vocal spaces clear. Save wide bends for electric."),
 rain:media(recording("O3MICvgXvHM","John Mayer — Covered in Rain"),[lesson("S98vyWCvRr8","Covered in Rain · Live phrasing","Live phrasing lesson")],"Trace the opening, one verse and a solo section from the Birmingham performance. Mark three dynamic peaks and build a new response around them."),

 "hooch":media(recording("e_l6A7krjrQ","Muddy Waters — Hoochie Coochie Man"),[lesson("EycIJPKtEns","Hoochie Coochie Man · guitar lesson","Song tutorial")],"Tap through the vocal line, whisper the riff rhythm and then play it. Mute the last note so the next line has space."),
 "smoke":media(recording("PnXTpkugcHo","Howlin’ Wolf — Smokestack Lightning"),[lesson("sAQTUuh14zM","Smokestack Lightning · guitar lesson","Song tutorial")],"Sing the high point first. Pick just the melody on nylon and leave out the accompanying bass. Check that the last repeat stays as relaxed as the first."),
 "bright":media(recording("pJpeVUHgi9c","Jimmy Reed — Bright Lights, Big City"),[lesson("YsVJ-rRRMPE","Bright Lights, Big City · guitar lesson","Song tutorial")],"Clap along before picking. Start with the bass notes, then add the higher notes without letting the offbeat rush."),
 "spoon":media(recording("4fjviTLYqoc","Howlin’ Wolf — Spoonful"),[lesson("IOS64_k1hf4","Spoonful · guitar lesson","Song tutorial")],"Follow the Wolf recording for the length of each note. Stop the strings with your picking hand and count aloud until the riff returns."),
 "dust":media(recording("5jcGY7NbaQw","Elmore James — Dust My Broom"),[lesson("ZVOuOcnsnas","Dust My Broom · guitar lesson","Song tutorial")],"On nylon, pick a fretted note three times per beat in standard tuning. Keep the pulse as you move into the backing part. Save the slide sound for Level 9."),
 "stumble":media(recording("mKKbILv_yF4","Freddie King — The Stumble"),[lesson("XL0l3NMWBkA","The Stumble · guitar lesson","Song tutorial")],"Mark the last note before each shift and the first note after it. Loop that pair, sliding to reach bend targets on nylon, then restore the phrase."),
 "everyday":media(recording("TNbZ7e4Wb78","B.B. King — Every Day I Have the Blues"),[lesson("FQ7QSIx2Ysg","Every Day I Have the Blues · guitar lesson","Song tutorial")],"Play only the third and seventh of each dominant chord. Sing along and notice where the voice breathes. Put your fills in those spaces."),
 "highway":media(recording("FL5dXBAui1o","Eric Clapton — Key to the Highway"),[lesson("fL8zTSPCGls","Key to the Highway · guitar lesson","Song tutorial")],"Write down the changes as you listen. Count each bar number on beat one, then hide the chart and cue the return with a short pickup."),
 "playblues":media(recording("F-v25c9X6G8","Albert King — I’ll Play the Blues for You"),[lesson("ImXZ1uuJf18","I’ll Play the Blues for You · guitar lesson","Song tutorial")],"Play the destination note first and sing it. Slide to it on nylon, stop cleanly and compare the pitch before adding vibrato. Revisit with a bend after the switch."),
 "cold":media(recording("m2ou-WIxfLY","Stevie Ray Vaughan — Cold Shot"),[lesson("eoBHcRCQibc","Cold Shot · guitar lesson","Song tutorial")],"Strum the rhythm on muted strings. Let the pitched notes through one at a time and record a pass with a clean tone to hear any ringing strings."),
 "sky":media(recording("pd7b1Ye6Oc0","Elmore James — The Sky Is Crying"),[lesson("wtZREzWef0I","The Sky Is Crying · guitar lesson","Song tutorial")],"Check each destination against a fretted note. Center the slide over the fret wire, damp behind it and wait a beat before adding vibrato."),
 "walkways":media(recording("jn_97V9oTf0","Gary Moore — Parisienne Walkways"),[lesson("MzL2Hrp7dF4","Parisienne Walkways · guitar lesson","Song tutorial")],"Choose one long note as the climax. Play the preceding phrase softly, let the note settle and widen the vibrato gradually. Compare both takes."),
 "howblue":media(recording("N7UiZOiCwOs","B.B. King — How Blue Can You Get?"),[lesson("MDCAEVpq68s","How Blue Can You Get? · guitar lesson","Song tutorial")],"Transcribe one answer by ear. Retain its rhythm for the next answer but change the pitches. Cue the stops for another player and listen for a clean return."),
 "flood":media(recording("rklid5N3sI8","Stevie Ray Vaughan — Texas Flood"),[lesson("F7hCZ-u1t90","Texas Flood · guitar lesson","Intro tutorial")],"Use the lesson for the opening. Lift one later phrase by ear, leave space around it in chorus one and develop it into a climax in chorus two."),
 "buddy":media(recording("QUKC-RHuJhQ","Buddy Guy — Damn Right, I’ve Got the Blues"),[lesson("np8nFpbQKd8","Damn Right, I’ve Got the Blues · Dynamic contrast","Song tutorial")],"Learn the riff and stops. Play a complete take with a quiet first chorus, a stronger response and a coordinated ending."),
 "rush":media(recording("KuUClqsMnVA","Otis Rush — Double Trouble"),[lesson("YJ7spt3Ipm4","Double Trouble · Minor-key phrasing","Song tutorial")],"Sing the opening line. Use a fretted slide in place of a large bend. Trace the chord changes and play a restrained chorus from memory."),
 "slide":media(recording("LG95MseHfgA","Muddy Waters — I Can’t Be Satisfied"),[lesson("bggToslhDQg","I Can’t Be Satisfied · Slide and muting","Song tutorial")],"Check the tutorial tuning. Play the hook cleanly on one string before adding accompaniment. Compare every slide arrival with a fretted pitch."),
 "gary":media(recording("JmsUkutNnI0","Gary Moore — Still Got the Blues"),[lesson("CFak3k76TYM","Still Got the Blues · Sustain and melodic contour","Intro and solo tutorial")],"The video covers the intro and main solo. Trace the vocal sections by ear, then connect the themes and your own final solo."),
 "born":media(recording("790ggx1NM5Q","Albert King — Born Under a Bad Sign"),[lesson("mN6pAWlBs1I","Born Under a Bad Sign · Pitch and patience","Song tutorial")],"Separate the recurring riff from the lead guitar. Keep the riff steady and sing each bend destination before playing the answer."),
 "storm":media(recording("65Dhpt8xs7o","T-Bone Walker — Call It Stormy Monday"),[lesson("piLFfn_5bsQ","Call It Stormy Monday · Slow blues accompaniment","Song tutorial")],"Map the changes in the version you choose. Play the entire form with small chord shapes and leave space under the vocal."),
 "pride":media(recording("I3MTGhRC82s","Stevie Ray Vaughan — Pride and Joy"),[lesson("jIQ_0fWMmvg","Pride and Joy · Texas shuffle","Song tutorial")],"Start with muted upstrokes. Add the bass line, then the fills. Match the recording’s tuning or use a backing in your key."),
 "angel":media(recording("L1_AwOupmwE","B.B. King — Sweet Little Angel"),[lesson("TKDOV78dc8U","Sweet Little Angel · Bends and vocal answers","Song tutorial")],"Sing the opening response before matching the bend. Learn the form and intro, then play two choruses using your own replies."),
 "hide":media(recording("sSfdd4Z05Pw","Freddie King — Hide Away"),[lesson("tAKcJo1zCfg","Hide Away · Instrumental themes","Song tutorial")],"Learn each theme separately. Label the order by ear and play through with clean transitions. Substitute slides for wide bends on nylon."),
 "reed":media(recording("aZNMLrbAWMY","Jimmy Reed — Baby What You Want Me to Do"),[lesson("CifTL0y2DUA","Baby What You Want Me to Do · Relaxed shuffle","Song tutorial")],"Learn the rhythm part first. Count through two choruses and add a single response at the end of each vocal line."),
 "dim":media(recording("JAQk4UWOoxU","John Lee Hooker — Dimples"),[lesson("ljcC6Gv2qZI","Dimples · Short attacks and rests","Song tutorial")],"Learn the repeating figure with a pick. Mark the stops, then play two complete verse cycles with a steady foot tap."),
 "mud":media(recording("bSfqNEvykv0","Muddy Waters — Mannish Boy"),[lesson("aIcQdZ8dXKY","Mannish Boy · One riff and a clear pulse","Song tutorial")],"Tap through the vocal line and answer with the riff. For this first milestone play eight responses with the recording, then repeat without it."),
 "L1-S1":media(
  recording("o_6SlT3Yy10","John Lee Hooker — Boom Boom (artist's 1992 recording)"),
  [lesson("dutLP1SoSLs","Boom Boom — step-by-step song lesson"),lesson("sHUsHW6lJio","Boom Boom — intro and verse","Section tutorial"),lesson("5B4lVcxxOhE","Boom Boom intro — acoustic blues guitar lesson","Intro tutorial")],
  "Learn the recognizable riff and its rhythmic answer first. Count the groove out loud, add chord fragments and short replies, then keep the pulse through the song structure."
 ),
 "L2-S1":media(
  recording("dLmiYxuHvT4","Robert Johnson — Sweet Home Chicago (recording)"),
  [lesson("VdiYasPjtDI","Sweet Home Chicago — acoustic blues guitar lesson")],
  "Follow the original's rhythm rather than a modern electric cover. Practice the 12-bar framework, alternating bass and turnaround. Sing or play a response and maintain the groove."
 ),
 "L3-S2":media(
  recording("kpC69qIe02E","B.B. King — The Thrill Is Gone (1969 recording)"),
  [lesson("K5w8DqF0vT0","The Thrill Is Gone — guitar accompaniment lesson"),lesson("newoHrsbEG0","JustinGuitar — introduction solo","Intro solo tutorial")],
  "Learn the minor-blues harmonic form before the introduction. On nylon use slides and gentle pitch changes. Compose your own answer phrases over the same progression."
 ),
 "L4-S2":media(
  recording("NORjb5m1G_0","Fleetwood Mac — Need Your Love So Bad (original recording)"),
  [lesson("h99Ga2oNO2c","Peter Green's Need Your Love So Bad — guitar lesson")],
  "Identify the main lead phrases and the chord changes that support them. Practice short, warm answers and silence; use legato and subtle vibrato rather than forcing steel-string bends."
 ),
 "L5-S2":media(
  recording("ejl7bYyT44I","B.B. King — Blues Boys Tune (North Sea Jazz Festival, live)"),
  [lesson("2nXS50kNfe8","Blues Boys Tune — guitar lesson"),lesson("sMpakLgA-z8","Blues Guitar World — Blues Boys Tune minor-blues vocabulary","Phrase tutorial")],
  "Use the live video to hear how King varies repeated ideas. Transcribe short recognizable phrases from the lesson, track the harmony and use expressive slides and vibrato. Create a chorus of your own that answers those motifs."
 ),
 "L5-S3":media(
  recording("4yB1Pj2r5s4","Stevie Ray Vaughan & Double Trouble — Lenny (official audio)"),
  [lesson("bXUcQuo-Ysk","GuitarLessons365 — Lenny, part 1","Part 1"),lesson("rz2nfQM8SQ4","GuitarLessons365 — Lenny, part 2","Part 2")],
  "Learn the distinctive chord voicings and melody before the freer lead material. Listen for signature extended harmonies and dynamic pacing. Check tuning against the recording and practice the bends slowly."
 ),
 "L6-S3":media(
  recording("L8hOvsg_AiY","B.B. King — Lucille (1968 recording)"),
  [lesson("yMl0T8gVYAM","Lucille — introduction solo, slow and fast","Intro solo tutorial"),lesson("mXCNXLepEiM","Learning Guitar Now — Lucille-style solo lesson","Style and phrasing lesson")],
  "Listen through the spoken narrative and identify where the guitar answers. Learn the introduction, establish the recurring blues progression, and improvise conversational responses with deliberate silence. The lessons cover the intro and style, not a note-for-note transcription of the long record."
 )
});
export function mediaForSong(id){return songMedia[id]||null}
