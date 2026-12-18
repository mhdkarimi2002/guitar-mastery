const split = s => s.split('|').map(x=>x.trim()).filter(Boolean);
const group = (name,items) => ({name,items:split(items)});
const song = (title,artist,style,goal,practice) => ({title,artist,style,goal,practice});
const resource = (name,url) => ({name,url});
const ex = (name,how,target='') => ({name,how,target});
export const weekly = [
 {day:'Saturday',minutes:45,focus:'Fingerstyle technique',style:'Fingerstyle'},
 {day:'Sunday',minutes:45,focus:'Blues and phrasing',style:'Blues'},
 {day:'Monday',minutes:120,focus:'Fingerstyle, repertoire and theory',style:'Fingerstyle'},
 {day:'Tuesday',minutes:45,focus:'Ambient and composition',style:'Ambient'},
 {day:'Wednesday',minutes:45,focus:'Ear training and improvisation',style:'Musicianship'},
 {day:'Thursday',minutes:120,focus:'Blues, repertoire and integration',style:'Blues'},
 {day:'Friday',minutes:120,focus:'Ambient, composition and assessment',style:'Ambient'},
];
export const allocation=[['Technique',120],['Improvisation',120],['Repertoire',90],['Theory & fretboard',60],['Ear training',60],['Composition',60],['Tone & expression',30]];
export const routines={
 45:[['Warm-up & recall',5],['Technique',10],['Theory & fretboard',5],['Ear training',5],['Repertoire',10],['Improvisation / composition',10]],
 60:[['Warm-up & recall',5],['Technique',15],['Theory / ear training',10],['Repertoire',10],['Improvisation',15],['Reflection',5]],
 120:[['Warm-up & recall',10],['Technique',25],['Theory & fretboard',15],['Ear training',10],['Repertoire',20],['Improvisation',20],['Composition & expression',15],['Recording & evaluation',5]]
};
export const methods=[
 ['Deliberate practice','Isolate a specific weakness, slow down, correct it, then use it in music.'],
 ['Spaced repetition','Review on days 1, 2, 4, 7, 14 and 30; the review queue adapts after successful recall.'],
 ['Active recall','Try from memory before viewing a diagram, tab or lesson.'],
 ['Interleaving','Once a movement is familiar, rotate between bass, melody, harmony and rhythm instead of endless repetitions.'],
 ['Chunking','Split difficult passages into tiny, manageable sections; reconnect them.'],
 ['Variable practice','Change key, tempo, position, dynamics and rhythm to transfer a skill.'],
 ['Feedback','Record a take, listen back, identify one precise problem, fix it, and record again.'],
 ['Mental rehearsal','Imagine notes, finger movement and rhythmic subdivisions without the guitar.'],
 ['Distributed practice','Spread learning across days; split the two-hour days into two sessions if possible.'],
 ['Transfer','Apply each acquired technique in an unfamiliar musical context or an original idea.']
];
export const scoreNames=['Technical accuracy','Relaxation & control','Rhythm & groove','Finger independence','Fretboard knowledge','Music theory','Ear training','Improvisation','Tone & expression','Repertoire'];
export const songCriteria=['Play from beginning to end','Perform from memory without depending on tabs','Maintain consistent rhythm','Stay relaxed and controlled','Understand the important musical elements','Communicate its emotional character','Explain what the piece taught you','Apply its ideas to original music'];
export const emotionPrompts=['Loneliness','Nostalgia','Peace','Grief','Hope','Tenderness','Tension','Wonder'];
export const skillTree=[
 ['Physical technique','Posture & relaxation','Finger coordination','Finger independence','Accuracy & efficient movement','Polyphony'],
 ['Rhythm','Pulse & subdivisions','Swing & shuffle','Syncopation','Groove','Polyrhythms'],
 ['Music theory','Notes & intervals','Scales & triads','Chord progressions','Seventh chords','Modes','Extended harmony','Voice leading','Composition'],
 ['Ear training','Pitch matching','Interval recognition','Melody recognition','Chord recognition','Transcription','Audiation'],
 ['Fingerstyle','Arpeggios','Alternating bass','Independent melody','Tremolo','Counterpoint','Improvised polyphony'],
 ['Blues','Pentatonic scales','Twelve-bar blues','Vocabulary','Chord-tone targeting','Emotional phrasing','Solo improvisation'],
 ['Ambient','Drones','Sustain','Harmonics','Extended voicings','Alternate tunings','Evolving soundscapes'],
 ['Artistic independence','Repertoire & interpretation','Original composition','Improvisation','Storytelling','Personal tone','Performance']
];
export const firstWeeks=[
 ['Posture, tuning, clean notes','Musical alphabet and rhythm','Sor Study No. 1 — introduction','Three-note melody'],
 ['i–m picking and arpeggios','Semitones and octaves','Sor Study No. 1','Open-string ambient progression'],
 ['Chords and thumb coordination','Major and minor chords','Boom Boom — main riff','Question-and-answer melody'],
 ['Pentatonic and slides','Scale degrees','Boom Boom — rhythm and structure','Three-note blues improvisation'],
 ['Bass and melody coordination','Intervals and triads','By This River — melody','Melody over a drone'],
 ['Hammer-ons and pull-offs','Seventh chords','By This River — harmony','Original slow arpeggio piece'],
 ['Dynamic balance and review','Basic chord progressions','Review all three pieces','One-minute ambient performance'],
 ['Consolidation and assessment','Active recall','Perform all three pieces','Record first original composition']
];
export const levels=[
 {
 name:'Foundation',time:'0–2 months',hours:'~78 hours',goal:'Control the instrument with relaxed, accurate movements.',summary:'Build clean notes, steady rhythm and your first musical ideas.',
 groups:[
 group('General technique','Correct sitting posture|Standard tuning: E A D G B E|Left-hand positioning|Right-hand positioning|Minimal fretting pressure|Clean individual notes|Finger coordination|Basic string muting|Clean chord transitions|Playing with a metronome'),
 group('Fingerstyle','Free stroke (tirando)|Rest stroke (apoyando)|Alternating i–m picking|Thumb bass notes|Basic arpeggio patterns|Simultaneous thumb and finger plucking|Basic dynamic control'),
 group('Blues','Minor pentatonic scale — first position|Basic shuffle rhythm|Blues riffs|Slides|Basic hammer-ons and pull-offs|Call and response|Simple single-note improvisation'),
 group('Ambient','Open-string drones|Letting notes ring|Slow chord transitions|Simple repeating motifs|Natural sustain|Intentional silence|Gentle note attacks'),
 group('Music theory','Musical alphabet|Sharps and flats|Semitones and whole tones|Octaves|Basic intervals|Quarter, eighth and sixteenth notes|Rhythm and subdivisions|4/4 time signature|Major and minor chords|Minor pentatonic formula (1 ♭3 4 5 ♭7)|Notes on fifth and sixth strings|Open chords: Am Em E A C D Dm G'),
 group('Ear training','Match notes using your voice|Identify melodic direction|Distinguish major and minor sounds|Recognize octaves and perfect fifths|Clap simple rhythms|Sing three notes and find them on guitar')],
 exercises:[ex('Right-hand walking','Alternate i–m across all strings.','60 BPM, eighth notes'),ex('Chromatic exercise','Play frets 1-2-3-4 within a comfortable reach.','Clean notes'),ex('Arpeggio 1','p-i-m-a','60 BPM'),ex('Arpeggio 2','p-a-m-i','60 BPM'),ex('Arpeggio 3','p-i-m-a-m-i','Steady eighth notes'),ex('Bass coordination','Alternate thumb notes between two bass strings.','60 BPM'),ex('Chord transitions','Alternate two open chords; press only enough for clean notes.','20 clean changes/min'),ex('Blues conversation','Create questions and answers using three notes.','60 seconds'),ex('Ambient drone','Repeat open low E while improvising upper-string melodies.','60 seconds')],
 songs:[song('Study No. 1, Op. 60','Fernando Sor','Fingerstyle','Coordination and legato','Play the complete original study slowly.'),song('Boom Boom','John Lee Hooker','Blues','Groove and riffs','Learn the recognizable riff, rhythm and song structure.'),song('By This River','Brian Eno','Ambient','Melody and dynamics','Play the melody with simple harmonic accompaniment.')],
 references:['B.B. King — The Thrill Is Gone','Muddy Waters — Hoochie Coochie Man','Erik Satie — Gymnopédie No. 1','Brian Eno — An Ending (Ascent)','Marconi Union — Weightless'],
 tone:['Practice single notes softly and strongly; compare fingertip and nail contact.','Find a warm tone near the fretboard (sul tasto) and bright tone near the bridge (sul ponticello).','Gradually increase and decrease volume. Make three notes sound peaceful, sad or hopeful.'],
 projects:split('Compose a 30-second melody|Create a three-note blues improvisation|Create a one-minute ambient piece using open strings'),
 mistakes:split('Excessive fretting pressure|Tense shoulders or wrists|Speed over clean notes|Practicing without listening|Looking at hands constantly|Ignoring rhythm|Continuing through pain'),
 tests:split('Tune independently|Play all eight basic chords cleanly|Play three arpeggios at 60 BPM|Change between four chords without losing the beat|Play first minor pentatonic position from memory|Improvise 60 seconds with five notes or fewer|Create one-minute ambient improvisation|Identify major/minor chords with 80% accuracy|Produce three distinct tone colors|Perform all three mandatory pieces'),
 resources:[resource('Free nylon-string method book','https://www.thisisclassicalguitar.com/free-classical-guitar-method-book-pdf/'),resource('Beginner lessons','https://www.thisisclassicalguitar.com/learn-classical-guitar-for-beginners/'),resource('Right-hand alternation','https://www.thisisclassicalguitar.com/alternating-right-hand-fingers-classical-guitar/'),resource('JustinGuitar','https://www.justinguitar.com/'),resource('Theory lessons','https://www.musictheory.net/lessons'),resource('Sor Study No. 1 lesson','https://www.thisisclassicalguitar.com/study-no1-op60-fernando-sor/')]
 },
 {
 name:'Musical Beginner',time:'2–5 months',hours:'~195 hours',goal:'Combine technique, harmony, rhythm and melody.',summary:'Play independent bass, create blues choruses and explore resonance.',
 groups:[
 group('Fingerstyle','Alternating bass|Thumb independence|Bass and melody coordination|Melody accentuation|Basic Travis picking|Half-barre chords|Basic syncopation|Controlled arpeggios across chord changes'),
 group('Blues','Twelve-bar blues|Dominant seventh chords|Blues scale|Shuffle rhythm|Basic blues turnarounds|Controlled vibrato|Blues vocabulary|Basic double stops|Improvisation over backing tracks'),
 group('Ambient','Natural harmonics|Pedal tones|Suspended chords|Open-string chord voicings|Overlapping arpeggios|Repeating motifs|Gradual dynamic development'),
 group('Music theory','Major scale construction|Natural minor scale|Major and minor triads|Dominant, major seventh and minor seventh chords|Suspended chords|I–IV–V progressions|Basic diatonic harmony|Blues scale construction|Straight versus swung eighth notes|Natural notes across the fretboard|Chords: A7 D7 E7 Am7 Em7 Dm7 Cmaj7 Gmaj7 Dsus2 Dsus4 Asus2 Asus4'),
 group('Ear training','Identify major and minor thirds|Sing minor pentatonic melodies|Reproduce three- to five-note melodies|Recognize I–IV–V changes|Identify chord roots|Hear straight and shuffle rhythms|Recognize a return to the tonal center')],
 exercises:[ex('Independent thumb','Maintain alternating bass while adding melody notes.'),ex('Melody over bass','Hold an A bass foundation and improvise upper-string melodies.'),ex('Travis picking','Practice patterns over different chord progressions.'),ex('12-bar blues','A7 A7 A7 A7 / D7 D7 A7 A7 / E7 D7 A7 E7. Keep timing.'),ex('Blues phrases','Learn two short phrases by ear weekly, vary rhythm, ending and dynamics.'),ex('Natural harmonics','Explore frets 5, 7 and 12.'),ex('Ambient arpeggios','Em7 → Cmaj7 → G → Dsus2. Vary picking, chord tones and sustained open strings.')],
 songs:[song('Spanish Romance — First Section','Anonymous','Fingerstyle','Melody accentuation and arpeggios','Learn the E minor section first; major section can wait.'),song('Sweet Home Chicago','Robert Johnson','Blues','Twelve-bar structure and blues rhythm','Learn groove and structure; develop your own responses.'),song('The Last of Us — Main Theme','Gustavo Santaolalla','Ambient','Minimalism and melodic emotion','Create a playable nylon-string interpretation.')],
 references:['Mississippi John Hurt — Spike Driver Blues','B.B. King — Sweet Little Angel','Elizabeth Cotten — Freight Train','Gustavo Santaolalla — De Ushuaia a La Quiaca','Hammock — Turn Away and Return'],
 tone:['Play one pattern with melody emphasized, then bass emphasized, then quiet accompaniment.','Gradually build intensity and let the final note decay.','Make your blues notes conversational rather than mechanical.'],
 projects:split('Compose a two-minute fingerstyle piece|Record twelve-bar blues and improvise over it|Create an ambient piece with drones and harmonics|Improvise over a repeating bass pattern'),
 mistakes:split('Thumb loses rhythm under melody|Running scales without phrasing|Vibrato on every note|Chord shapes without understanding|Ambient without direction|Excessive barre pressure'),
 tests:split('Maintain alternating bass two minutes at 70 BPM|Play a complete twelve-bar blues|Improvise three choruses without losing place|Create three variations of one phrase|Recognize basic intervals/chords with 80% accuracy|Reproduce a five-note melody by ear|Play natural harmonics at three frets|Compose a two-minute original piece|Perform all three mandatory songs'),
 resources:[resource('Blues guitar & easy improvisation','https://www.justinguitar.com/modules/blues-guitar-easy-improvisation'),resource('Harmonics','https://www.thisisclassicalguitar.com/lesson-harmonics-classical-guitar/'),resource('Tone production','https://www.thisisclassicalguitar.com/lesson-right-hand-tone-production-guitar/'),resource('Theory & ear exercises','https://www.musictheory.net/exercises')]
 },
 {
 name:'Developing Musician',time:'5–10 months',hours:'~390 hours',goal:'Develop fretboard fluency and independent improvisation.',summary:'Connect the neck, target harmony and write your own pieces.',
 groups:[
 group('Fingerstyle','Moving bass lines|Independent bass and melody|Syncopated fingerstyle|Two-voice playing|Full barre chords|Legato|Position shifting|Introduction to tremolo|Combining arpeggios with melodic passages'),
 group('Blues','All five minor pentatonic positions|Major pentatonic scale|Connect pentatonic positions|Combine major and minor pentatonic sounds|Double stops|Advanced slides and vibrato|Chord-tone targeting|Turnarounds|Introduction to the B.B. King box|Improvisation in multiple keys'),
 group('Ambient','Extended chord voicings|Add9 chords|Artificial harmonics|Drop D tuning|Layered arpeggios|Modal improvisation|Slowly evolving textures|Harmonic tension and resolution|Basic acoustic sound design'),
 group('Music theory','Major scale harmonization|Roman numeral analysis|Triad inversions|Seventh chord construction|CAGED adapted to fingerstyle|Chord-tone improvisation|Add9 and ninth chords|Circle of fifths|Dorian, Aeolian and Phrygian modes|Basic voice leading|Syncopation|3/4 and 6/8 rhythms'),
 group('Ear training','Transcribe one- or two-bar blues phrases|Identify common chord progressions|Recognize pentatonic sounds|Sing scale degrees relative to tonic|Recognize dominant and major seventh chords|Reproduce rhythmic patterns|Sing an original phrase and find it on guitar')],
 exercises:[ex('Independent voices','Improvise melody over a fixed bass.'),ex('Reverse independence','Maintain melody while changing bass notes.'),ex('Horizontal pentatonic','Create melodies along one string.'),ex('Fretboard connectivity','Move between adjacent positions.'),ex('Chord-tone targeting','Resolve to notes in the current chord.'),ex('Key transposition','Move the same idea to another key.'),ex('Modal drones','Compare A Aeolian, Dorian and Phrygian over an A drone.'),ex('Tremolo preparation','Slow p-a-m-i with an even upper voice.'),ex('Motif development','Invent four notes; vary rhythm, repetition, transposition, octaves, dynamics and endings.')],
 songs:[song('Lágrima','Francisco Tárrega','Fingerstyle','Melody, polyphony and phrasing','Study both voices and bring out the melody.'),song('Freight Train','Elizabeth Cotten','Fingerstyle','Alternating bass and independence','Develop a steady thumb under the melody.'),song('The Thrill Is Gone','B.B. King','Blues','Minor blues and emotional phrasing','Learn progression, recognizable material and structure; develop your own solos.'),song('An Ending (Ascent)','Brian Eno','Ambient','Sustained harmony and atmosphere','Create a quiet acoustic interpretation with sustained notes.')],
 references:['Tommy Emmanuel — Angelina','Chet Atkins — Windy and Warm','B.B. King — Lucille','Peter Green — Need Your Love So Bad','Mark Knopfler — Brothers in Arms','Andy McKee — Rylynn'],
 tone:['Play one melody as melancholy, peace, nostalgia, hope and tension; keep notes the same.','Use expressive slides, hammer-ons, pull-offs and comfortable vibrato.','Nylon strings respond differently to electric strings; do not force wide bends. Let notes breathe.'],
 projects:split('Compose a three-minute fingerstyle piece|Improvise blues in A, E and D|Create an original modal soundscape|Combine alternating bass with a blues melody|Record a piece with natural and artificial harmonics'),
 mistakes:split('Pentatonic box dependency|Modes as shapes without their sounds|Overusing new techniques|Every note same volume|Effects masking poor tone|Losing the beat when shifting'),
 tests:split('Navigate all five minor pentatonic positions|Improvise blues in A E D|Connect adjacent positions fluently|Target chord tones in improvisation|Maintain independent bass and melody|Transcribe an unfamiliar two-bar phrase|Create three-minute ambient improvisation|Play a melody in three emotional styles|Compose and record solo guitar piece|Perform all four mandatory songs'),
 resources:[resource('Essential blues lead','https://assets.justinguitar.com/modules/essential-blues-lead-guitar'),resource('B.B. King lesson','https://www.youtube.com/watch?v=wELVg8IWcuE'),resource('Ambient guitar course','https://www.youtube.com/watch?v=SkHNF33pmEU'),resource('Lágrima lesson','https://www.thisisclassicalguitar.com/grade-4-lesson-lagrima-tarrega/')]
 },
 {
 name:'Intermediate',time:'10–18 months',hours:'~702 hours',goal:'Play fluidly and independently as a solo guitarist.',summary:'Build three voices, expressive phrasing and cinematic development.',
 groups:[
 group('Fingerstyle','Three-voice coordination|Counterpoint fundamentals|Controlled tremolo|Advanced syncopation|Moving bass accompaniment|Artificial harmonic accompaniment|Selective percussive techniques|Improvised chord melody|Advanced dynamic independence'),
 group('Blues','B.B. King-style phrasing|Major and minor tonal switching|Expressive double stops|Chromatic approach notes|Chord-specific improvisation|Solo acoustic blues|Introduction to chord substitutions|Rhythmic displacement|Conversational lead and rhythm'),
 group('Ambient','DADGAD tuning|Complex drones|Modal harmony|Harmonic cascades|Textural layering|Controlled dissonance|Extended musical development|Dynamic soundscapes|Ambient and blues integration'),
 group('Music theory','All seven diatonic modes|Secondary dominants|Borrowed chords|Modal interchange|Chord extensions 9, 11, 13|Basic substitutions|Chromatic voice leading|Functional and non-functional harmony|Counterpoint|Musical forms|Harmonic tension and resolution'),
 group('Ear training','Transcribe four- to eight-bar phrases|Recognize chord inversions|Identify independent bass movement|Recognize seventh chord qualities|Transcribe chord progressions|Improvise internally heard melodies|Recognize tension and resolution|Identify rhythmic feel changes')],
 exercises:[ex('Three voices','Practice bass, inner harmony and melody alone, in pairs, then together.'),ex('Solo blues','Alternate bass grooves, chord fragments and lead phrases.'),ex('Six-note challenge','Improvise expressively with no more than six notes, using rhythm, vibrato, slides and silence.','2 minutes'),ex('Chord melody','Harmonize simple melodies spontaneously.'),ex('Voice leading','Change chords with minimal movement.'),ex('Modal interchange','Introduce borrowed chords into compositions.'),ex('Ambient storytelling','Establish atmosphere → introduce motif → develop → tension → climax → resolve → silence.','5 minutes'),ex('Rhythmic displacement','Start familiar phrases at unfamiliar points in the measure.')],
 songs:[song('Adelita','Francisco Tárrega','Fingerstyle','Romantic phrasing and dynamics','Play the original guitar piece with flowing phrasing.'),song('Windy and Warm','Chet Atkins','Fingerstyle','Independent bass and melody','Maintain the thumb groove beneath the tune.'),song('Need Your Love So Bad','Fleetwood Mac / Peter Green','Blues','Emotional restraint','Interpret melody and lead with warm, spare phrasing.'),song('Paris, Texas','Ry Cooder','Ambient','Space, atmosphere and melodic expression','Adapt slide-like gestures with slides and sustained nylon notes.')],
 references:['B.B. King — Blues Boys Tune','Gary Moore — Still Got the Blues','Stevie Ray Vaughan — Lenny','Estas Tonne — The Song of the Golden Dragon','Robert Fripp — A Blessing of Tears','Daniel Lanois — Belladonna'],
 tone:['Use rubato, delayed resolution, controlled vibrato speed and selective accents.','Explore gentle attacks and contrast between sections.','Practice relaxed behind-the-beat blues phrasing and strategic silence.'],
 projects:split('Compose a five-minute cinematic guitar piece|Perform solo blues without backing|Create alternate-tuning ambient music|Compose a piece fusing all three styles|Record a continuous 15-minute performance'),
 mistakes:split('Complex chords just to sound sophisticated|Overplaying during emotional sections|Neglecting rhythm|Depending on backing tracks|Excessive tremolo harmonics or percussion|Mistaking difficulty for musical quality'),
 tests:split('Perform five-minute unaccompanied blues|Maintain multiple independent voices|Improvise in at least six keys|Switch intentionally between major and minor pentatonic|Transcribe melody and harmonic foundation|Compose three original pieces|Perform continuously 15 minutes|Obtain and apply external musician feedback|Perform all four mandatory songs'),
 resources:[resource('Six-note blues phrasing','https://www.youtube.com/watch?v=zSTAvmXG5m8'),resource('Texas Blues Alley','https://media.texasbluesalley.com/woodshed/free-lessons'),resource('Classical guitar technique','https://www.thisisclassicalguitar.com/lessons/'),resource('Adelita lesson','https://www.thisisclassicalguitar.com/adelita-mazurca-tarrega-free-pdf-or-tab/'),resource('Ambient guitar course','https://www.youtube.com/watch?v=SkHNF33pmEU')]
 },
 {
 name:'Advanced',time:'18–30 months',hours:'~1,170 hours',goal:'Develop versatility and a recognizable musical identity.',summary:'Compose with sophisticated harmony and merge the three styles.',
 groups:[
 group('Fingerstyle','Advanced polyphony|Independent bass movement|Complex rhythmic layering|Melody and counter-melody|Advanced tremolo|Harmonic techniques|Improvised chord melody|Complex position shifts|Combine classical and contemporary technique'),
 group('Blues','Complete fretboard navigation|Gospel-influenced harmony|Advanced chord substitutions|Expressive pitch manipulation|Thematic improvisation|Sophisticated rhythmic phrasing|Chromatic voice leading|Solo fingerstyle blues|Blues and jazz integration'),
 group('Ambient','Extended improvisations|Polyphonic ambient composition|Controlled harmonic ambiguity|Evolving harmonic textures|Alternate tuning experimentation|Acoustic sound design|Dynamic tension across long performances|Optional recording looping and layering'),
 group('Music theory','Advanced modal interchange|Altered dominant chords|Non-diatonic harmony|Pedal-point harmony|Reharmonization|Motivic development|Harmonic rhythm|Polyrhythms|Advanced voice leading|Composition and musical form'),
 group('Ear training','Transcribe complete short solos|Recognize chord extensions|Identify harmonic movement without guitar|Recognize simultaneous voices|Hear bass movement and inversions|Reproduce internally imagined melodies|Hear groove and subtle displacement')],
 exercises:[ex('Single-theme composition','Build a complete piece from one motif.'),ex('Twelve-key challenge','Transpose one idea through all 12 keys over several sessions.'),ex('Spontaneous polyphony','Improvise bass, harmony and melody.'),ex('Reharmonization','Use different progressions beneath one melody.'),ex('Style fusion','Combine blues melodies, ambient harmony and fingerstyle accompaniment.'),ex('Emotional improvisation','Develop a five-minute performance around one emotion.'),ex('Transcription','Analyze vocabulary and development of a favorite guitarist.'),ex('Limited material','Write an engaging piece using three chords and five melody notes.')],
 songs:[song('Recuerdos de la Alhambra','Francisco Tárrega','Fingerstyle','Tremolo and melodic continuity','Long-term tremolo milestone. Slow down and extend timeline if needed.'),song('Angelina','Tommy Emmanuel','Fingerstyle','Polyphony and dynamics','Adapt steel-string techniques comfortably to nylon.'),song('Blues Boys Tune','B.B. King','Blues','Advanced emotional phrasing','Learn recognizable structure, develop your own expressive solos.'),song('Lenny','Stevie Ray Vaughan','Blues','Extended harmony','Study harmony and melodic pacing, adapt electric techniques.'),song('Throughout','Bill Frisell','Ambient','Harmonic atmosphere','Create an acoustic interpretation.')],
 references:['Ralph Towner','Michael Hedges','Sylvain Luc','Derek Trucks','Bill Frisell','Nils Frahm','Gustavo Santaolalla','Daniel Lanois'],
 tone:['Develop warm nylon tone, melancholic melodies and sparse blues phrasing.','Explore major seventh, ninth and neo-soul voicings; resonant bass and harmonics.','Control emotional intensity and meaningful silence.'],
 projects:split('Compose and record five original instrumentals|Perform a 20-minute uninterrupted solo improvisation|Create a cinematic soundtrack|Interpret one melody in all three styles|Compose a B.B. King-influenced piece without copying phrases|Develop a personal alternate tuning vocabulary'),
 mistakes:split('Copying another musician’s personality|Complexity over sophistication|Practicing only strengths|Avoiding feedback|Excessive techniques|Abandoning fundamentals'),
 tests:split('Improvise a coherent 20-minute solo performance|Navigate all 12 keys|Integrate all three styles naturally|Compose five original pieces|Reharmonize an existing melody independently|Create music without familiar chord shapes|Diagnose and correct weaknesses|Apply experienced musician feedback|Perform all five pieces or equivalent nylon-string pieces'),
 resources:[resource('Texas Blues Alley','https://media.texasbluesalley.com/woodshed/free-lessons'),resource('Active Melody','https://www.youtube.com/@activemelody'),resource('Classical guitar technique and repertoire','https://www.thisisclassicalguitar.com/lessons/'),resource('Chords of Orion','https://www.youtube.com/@chordsoforion'),resource('Audacity','https://www.audacityteam.org/')]
 },
 {
 name:'Artist & Mastery',time:'30–60+ months',hours:'1,170–2,340+ hours',goal:'Achieve artistic independence and a personal musical language.',summary:'Create, perform, adapt and continually refine your own voice.',
 groups:[
 group('General technique','Execute ideas fluently without excess tension|Navigate the fretboard instinctively|Control simultaneous musical voices|Independent bass harmony and melody|Adapt to unfamiliar musical situations|Perform complex music with controlled tone'),
 group('Fingerstyle','Intentional polyphony|Improvised chord melody|Independent voices|Advanced coordination|Musical control across techniques'),
 group('Blues','Improvise over unfamiliar blues harmony|Communicate emotion through phrasing|Navigate major minor and chromatic blues sounds|Create original vocabulary|Unaccompanied blues|Integrate blues into other styles'),
 group('Ambient','Extended coherent soundscapes|Manipulate harmonic tension intuitively|Cinematic narratives|Personal acoustic textures|Silence as composition|Integrate atmosphere with melody'),
 group('Music theory','Advanced harmony|Counterpoint|Reharmonization|Non-functional harmony|Extended forms|Advanced rhythms|Orchestration adapted to solo guitar|Composition and improvisational analysis'),
 group('Ear training','Recognize relationships intuitively|Hear melodies before playing|Transcribe unfamiliar music independently|Recognize complex progressions|Hear independent voices|Translate internal melodies into music')],
 exercises:[ex('Free improvisation','Create structured music without preparation.'),ex('Live performance','Control nerves, concentration and recovery.'),ex('Composition challenges','Develop music under harmonic or rhythmic constraints.'),ex('Collaborative improvisation','Adapt to other musicians in real time.'),ex('Musical analysis','Understand how accomplished musicians create emotional impact.'),ex('Self-diagnosis','Find weaknesses and independently design corrective practice.')],
 songs:[song('La Catedral','Agustín Barrios','Fingerstyle','Advanced polyphony, control and musical architecture','Original guitar work; a long-term milestone.'),song('Rylynn','Andy McKee','Fingerstyle','Open-string resonance and texture','Choose a comfortable tuning and nylon-string interpretation.'),song('The Song of the Golden Dragon','Estas Tonne','Fingerstyle','Extended melodic development','Capture the development of themes and transitions.'),song('Lucille','B.B. King','Blues','Conversational musical storytelling','Create a musical conversation and original lead phrases.'),song('Evening Star','Fripp & Eno','Ambient','Evolving textures','Acoustic interpretation; layering is optional.')],
 references:['Beyond The Guitar','B.B. King','Gustavo Santaolalla','Estas Tonne','Bill Frisell','Toshiki Soejima','Tommy Emmanuel','Chords of Orion'],
 tone:['Make every note length, attack, vibrato, timbre and dynamic change purposeful.','Choose rhythmic placement and harmonic resolution based on emotional intention.','Practice strategic silence and listen to how the musical story develops.'],
 projects:split('Compose an eight-piece original instrumental album|Perform a 30–45 minute solo concert|Improvise with other musicians without rehearsal|Compose a suite integrating all three styles|Create music inspired by a film landscape memory or emotion|Record an expressive acoustic performance without corrective editing|Develop a recognizable personal sound'),
 mistakes:split('Believing mastery is final|Avoiding unfamiliar situations|Prioritizing approval over expression|Technical perfection over meaning|Neglecting enjoyment'),
 tests:split('Play what you hear internally|Communicate specific emotion intentionally|Create engaging music from limited notes|Improvise through unfamiliar harmony|Maintain several independent voices|Recover naturally from mistakes|Compose without familiar patterns|Demonstrate an identifiable personal sound|Determine your next learning goal independently|Perform all five mastery pieces or equivalent interpretations'),
 resources:[resource('Classical guitar lessons','https://www.thisisclassicalguitar.com/lessons/'),resource('Active Melody','https://www.youtube.com/@activemelody'),resource('Chords of Orion','https://www.youtube.com/@chordsoforion'),resource('Audacity','https://www.audacityteam.org/')]
 }
];
levels.forEach((l,i)=>{
 l.id=i+1;
 l.groups.forEach((g,j)=>{g.tasks=g.items.map((text,k)=>({id:`L${i+1}-G${j}-${k}`,text}));});
 l.exercises.forEach((e,j)=>e.id=`L${i+1}-E${j}`);
 l.songs.forEach((s,j)=>{s.id=`L${i+1}-S${j}`;s.level=i+1;});
 l.projectTasks=l.projects.map((text,j)=>({id:`L${i+1}-P${j}`,text}));
 l.testTasks=l.tests.map((text,j)=>({id:`L${i+1}-T${j}`,text}));
});
export const allSongs=levels.flatMap(l=>l.songs);
export const allSkills=levels.flatMap(l=>l.groups.flatMap(g=>g.tasks.map(t=>({...t,group:g.name,level:l.id}))));
export const allTasks=levels.flatMap(l=>[...l.groups.flatMap(g=>g.tasks),...l.projectTasks,...l.testTasks,...l.exercises.map(e=>({id:e.id,text:e.name}))]);
export const sources=[
 resource('Dunlosky et al. — Effective learning techniques (2013)','https://journals.sagepub.com/stoken/rbtfl/Z10jaVH/60XQM/full'),
 resource('Simmons — Distributed music practice (2012)','https://eric.ed.gov/?id=EJ951332'),
 resource('Duke, Simmons & Cash — Practice behavior and retention (2009)','https://journals.sagepub.com/doi/10.1177/0022429408328851'),
 resource('Carter & Grahn — Interleaved music practice (2016)','https://pubmed.ncbi.nlm.nih.gov/27588014/')
];
