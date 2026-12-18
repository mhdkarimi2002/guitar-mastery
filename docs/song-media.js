// Stable repertoire IDs: links and guidance are separate from progress records.
// A reference is the actual song, not a search URL. Classical works use a
// performance; recorded songs favor the original artist. Lesson scopes are
// explicit where a video teaches only an excerpt or a transferable technique.
const video=(id,title,scope)=>Object.freeze({id,title,scope,url:"https://www.youtube.com/watch?v="+id});
const recording=(id,title)=>video(id,title,"Recording");
const lesson=(id,title,scope="Song tutorial")=>video(id,title,scope);
const demo=(id,title)=>video(id,title,"Guitar demonstration");
const media=(recording,lessons,guide)=>Object.freeze({recording,lessons:Object.freeze(lessons),guide});
export const songMedia=Object.freeze({
 "L1-S0":media(
  recording("N4-MEtTvzmY","Sor — Study No. 1, Op. 60 (classical guitar)"),
  [lesson("jdz0uk6evEM","Bradford Werner — Study No. 1 lesson")],
  "Read two measures at a time, keeping the pulse and each note clean. Practice the fingering slowly, then connect the sections and play the original study without stopping."
 ),
 "L2-S0":media(
  recording("YJEarbgTlO8","Marija Agic — Spanish Romance (classical guitar)"),
  [lesson("diYzEvWQvPU","Bradford Werner — Romanza lesson and score"),lesson("h0gjVj5Lt1E","Minor section walkthrough","Section tutorial")],
  "Your requirement is the opening E-minor section. Practice the melody alone, then the repeating accompaniment and finally the full texture. The major section is optional at this level."
 ),
 "L3-S0":media(
  recording("1HO4Mfuh83A","Michael Lucarelli — Lágrima"),
  [lesson("z_dbUL9T4Yg","Bradford Werner — Lágrima classical guitar lesson")],
  "Learn both contrasting sections. Isolate the bass and melody before combining, sustain shared notes, and use the tone and dynamic contrast of the performance as a listening model."
 ),
 "L3-S1":media(
  recording("R2DCWfBkMSI","Elizabeth Cotten — Freight Train (live)"),
  [lesson("k04fDFhtKYU","Six String Fingerpicking — Freight Train, step by step")],
  "Cotten played with a distinctive reversed string setup. Use conventional nylon-string fingerings from the tutorial instead; keep the alternating thumb steady, then add melody and syncopation."
 ),
 "L4-S0":media(
  recording("YO_cxglTFW8","Rosalind Beall — Adelita"),
  [lesson("iOd3bx2lMfs","Bradford Werner — Adelita classical guitar lesson")],
  "Practice the voices and position changes separately. Keep the mazurka pulse without exaggerating rubato. Connect both sections while projecting their different moods."
 ),
 "L4-S1":media(
  recording("dq1mF7SZYj0","Chet Atkins — Windy and Warm (1961 recording)"),
  [lesson("JTbMSbTgrJY","Guitar Fam — Windy and Warm fingerstyle lesson"),lesson("D4WrLQeAlMQ","Windy and Warm — alternate fingerstyle lesson")],
  "Practice the alternating bass alone before adding each melody fragment. Use your thumb instead of a thumbpick if comfortable. Maintain the groove and articulation rather than chasing the recorded speed."
 ),
 "L5-S0":media(
  recording("R-5weyHVC2U","Recuerdos de la Alhambra — classical guitar performance"),
  [lesson("_wCELCIM9cY","GuitarLessons365 — A-minor section","Part 1"),lesson("1F2IV49Lw4k","GuitarLessons365 — A-major section","Part 2")],
  "Separate the bass line and tremolo melody. Establish an even, relaxed p–a–m–i pattern at low tempo, then learn the two sections. Prioritize an uninterrupted lyrical sound over speed."
 ),
 "L5-S1":media(
  recording("XWS1IRF_IFA","Tommy Emmanuel — Angelina (artist performance)"),
  [lesson("FH-ArpcIjJY","Tommy Emmanuel — Angelina instructional"),lesson("iXBaP_wcyq8","Angelina walkthrough, part 1","Part 1"),lesson("AXHHE_wfQYE","Angelina walkthrough, part 2","Part 2")],
  "Follow the taught tuning and voicings only within comfortable nylon-string range. Work on the intro and recurring melody separately, then assemble the contrasting sections. Substitute comfortable fingerings for steel-string stretches."
 ),
 "L6-S0":media(
  recording("bLIh8FxosTk","Tal Hurwitz — La Catedral (performance)"),
  [lesson("13HK9Qvn2eg","Rob Lunn — Preludio (Saudade)","Movement I"),lesson("WwxrX7_1uBs","Rob Lunn — Andante Religioso","Movement II"),lesson("O1hqYUxQu2c","Rob Lunn — Allegro Solemne","Movement III")],
  "Learn each movement as an independent musical study. Balance the prelude's voices, shape the slow movement, then build the allegro slowly with relaxed shifts. Perform them together only when each is reliable."
 ),
 "L6-S1":media(
  recording("JsD6uEZsIsU","Andy McKee — Rylynn (Candyrat performance)"),
  [lesson("-qeF90XS3tg","Andy McKee — Rylynn lesson 1","Part 1"),lesson("39XNFA6-zPk","Andy McKee — Rylynn lesson 2","Part 2"),lesson("BbFIXa8FH_Q","Andy McKee — Rylynn lesson 3","Part 3"),lesson("F-8QNbDtaGY","ArtistWorks with Andy McKee — intro","Intro tutorial")],
  "Study the original tuning and capo setup first. Do not force unusual tuning or steel-string techniques onto a classical guitar. Use a comfortable lower tuning or transpose; imitate the sustained melody, bass and rhythmic independence."
 ),
 "L6-S2":media(
  recording("7gphiFVVtUI","Estas Tonne — The Song of the Golden Dragon (artist performance)"),
  [lesson("UzrIiFwdYHc","The Song of the Golden Dragon — step-by-step tutorial")],
  "Study one recurring theme at a time and identify how it returns and changes. Build transitions and dynamic crescendos before attempting the long performance. Learn the musical themes, not every improvised flourish."
 ),
 "L1-S2":media(
  recording("UokIoawK9wQ","Brian Eno — By This River (remastered recording)"),
  [lesson("psLgb1SmKY8","Jason Read — By This River keyboard lesson","Keyboard song lesson"),demo("byvYVE8K8nQ","By This River — solo guitar demonstration")],
  "A suitable full guitar lesson was not located. Use the keyboard lesson to identify the melody and chord changes, then watch the guitar demonstration for playable voicings. Sing and find the melody on the upper strings; add a quiet bass or simple arpeggio beneath it."
 ),
 "L2-S2":media(
  recording("Pt1pOY3_W64","Gustavo Santaolalla — The Last of Us (original soundtrack)"),
  [lesson("UBUkqpmIYPM","The Last of Us — step-by-step classical guitar tutorial")],
  "Start with the recognizable repeating motif and its steady pulse. Separate melody and accompaniment, then add the full arpeggio. Keep the attacks gentle and allow the pauses to speak."
 ),
 "L3-S3":media(
  recording("OlaTeXX3uH8","Brian Eno — An Ending (Ascent), official remastered video"),
  [lesson("XLXTWynDgKo","Let's Play All — An Ending (Ascent) guitar lesson")],
  "The lesson uses electric guitar and reverb. Adapt the same harmonic and melodic material to ringing nylon strings: hold common tones, use soft arpeggios or harmonics, and let notes decay. Effects remain optional."
 ),
 "L4-S3":media(
  recording("ParIMYd-QV0","Ry Cooder — Paris, Texas (soundtrack recording)"),
  [lesson("V5suelwZb_k","Jeremy James — Paris, Texas walkthrough")],
  "Learn the sparse recurring phrases and the silence between them. The lesson uses a resonator and slide; reproduce the contour with comfortable fretted slides and gentle vibrato on nylon. Never force a slide or tuning that does not suit your instrument."
 ),
 "L5-S4":media(
  recording("6TpBdJ5J6hs","Bill Frisell — Throughout (In Line, original recording)"),
  [lesson("go_URVfjrWQ","Sound Like Bill Frisell — intervals, textures and orchestration","Technique lesson"),demo("SWwKpwghSzI","Throughout — solo guitar demonstration"),lesson("0S6M_4j2ayM","How to Play Chords Like Bill Frisell","Technique lesson")],
  "A reliable full-song lesson was not located. Listen to the recording in short phrases, sing the top melody, locate it on guitar, and match the bass. Use the solo demonstration to check playable voicings, then apply the Frisell lesson to sustain common tones and vary texture. Keep the interpretation recognizably tied to Throughout."
 ),
 "L6-S4":media(
  recording("ZHt1vakATls","Robert Fripp & Brian Eno — Evening Star (recording)"),
  [lesson("LhkXNCmctHw","Chords of Orion — Frippertronics and long-delay techniques","Technique lesson"),lesson("SkHNF33pmEU","Chords of Orion — complete ambient guitar course","Technique course")],
  "A reliable full-song guitar walkthrough was not located. Listen for the evolving background and the recurring upper-register gestures. Recreate a quiet harmonic field first, then sing and reproduce short lead motifs from the recording. Layer repeated parts if you wish; on unamplified nylon, use ringing arpeggios, harmonics and intentional silence. Build a coherent beginning, development and release."
 ),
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
  "Learn the minor-blues harmonic form before the introduction. Replace large electric bends with slides, small expressive pitch changes and comfortable vibrato. Compose your own answer phrases over the same progression."
 ),
 "L4-S2":media(
  recording("NORjb5m1G_0","Fleetwood Mac — Need Your Love So Bad (original recording)"),
  [lesson("h99Ga2oNO2c","Peter Green's Need Your Love So Bad — guitar lesson")],
  "Identify the main lead phrases and the chord changes that support them. Practice short, warm answers and silence; use legato and subtle vibrato rather than forcing steel-string bends."
 ),
 "L5-S2":media(
  recording("ejl7bYyT44I","B.B. King — Blues Boys Tune (North Sea Jazz Festival, live)"),
  [lesson("2nXS50kNfe8","Blues Boys Tune — guitar lesson"),lesson("sMpakLgA-z8","Blues Guitar World — Blues Boys Tune minor-blues vocabulary","Phrase tutorial")],
  "Use the live video to hear how King varies repeated ideas. Transcribe short recognizable phrases from the lesson, track the harmony and use nylon-friendly slides and vibrato. Create a chorus of your own that answers those motifs."
 ),
 "L5-S3":media(
  recording("4yB1Pj2r5s4","Stevie Ray Vaughan & Double Trouble — Lenny (official audio)"),
  [lesson("bXUcQuo-Ysk","GuitarLessons365 — Lenny, part 1","Part 1"),lesson("rz2nfQM8SQ4","GuitarLessons365 — Lenny, part 2","Part 2")],
  "Learn the distinctive chord voicings and melody before the freer lead material. Listen for signature extended harmonies and dynamic pacing. Adapt electric bends and wide stretches rather than forcing them on nylon."
 ),
 "L6-S3":media(
  recording("L8hOvsg_AiY","B.B. King — Lucille (1968 recording)"),
  [lesson("yMl0T8gVYAM","Lucille — introduction solo, slow and fast","Intro solo tutorial"),lesson("mXCNXLepEiM","Learning Guitar Now — Lucille-style solo lesson","Style and phrasing lesson")],
  "Listen through the spoken narrative and identify where the guitar answers. Learn the introduction, establish the recurring blues progression, and improvise conversational responses with deliberate silence. The lessons cover the intro and style, not a note-for-note transcription of the long record."
 )
});
export function mediaForSong(id){return songMedia[id]||null}
