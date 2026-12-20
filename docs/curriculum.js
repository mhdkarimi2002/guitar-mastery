export const methods=[["Deliberate practice", "Isolate a specific weakness, slow down, correct it, then use it in music."], ["Spaced repetition", "Successful recalls extend the gap to 1, 3, 7, 14 and 30 days. Choose Again to return tomorrow."], ["Active recall", "Try from memory before viewing a diagram, tab or lesson."], ["Interleaving", "Once a movement is familiar, rotate between bass, melody, harmony and rhythm instead of endless repetitions."], ["Chunking", "Split difficult passages into tiny, manageable sections; reconnect them."], ["Variable practice", "Change key, tempo, position, dynamics and rhythm to transfer a skill."], ["Feedback", "Record a take, listen back, identify one precise problem, fix it, and record again."], ["Mental rehearsal", "Imagine notes, finger movement and rhythmic subdivisions without the guitar."], ["Distributed practice", "Spread learning across days; split the two-hour days into two sessions if possible."], ["Transfer", "Apply each acquired technique in an unfamiliar musical context or an original idea."]];
export const sources=[{"name": "Dunlosky et al. — Effective learning techniques (2013)", "url": "https://journals.sagepub.com/doi/10.1177/1529100612453266"}, {"name": "Simmons — Distributed music practice (2012)", "url": "https://journals.sagepub.com/doi/full/10.1177/0022429411424798"}, {"name": "Duke, Simmons & Cash — Practice behavior and retention (2009)", "url": "https://journals.sagepub.com/doi/10.1177/0022429408328851"}, {"name": "Carter & Grahn — Interleaved music practice (2016)", "url": "https://pubmed.ncbi.nlm.nih.gov/27588014/"}];
export const emotionPrompts=["Loneliness", "Nostalgia", "Peace", "Grief", "Hope", "Tenderness", "Tension", "Wonder"];
const shortDay=[
 ['Warm-up & recall',5],['Technique',8],['Sight-reading',4],['Theory & fretboard',5],
 ['Ear training',5],['Repertoire',13],['Improvisation / composition',5]
];
const firstHour=[
 ['Warm-up & recall',10],['Technique',15],['Sight-reading',10],
 ['Theory & fretboard',10],['Repertoire',15]
];
const secondHour=[
 ['Ear training',10],['Repertoire review',20],['Ensemble',10],
 ['Improvisation / composition',10],['Recording & evaluation',10]
];
export const routines={45:shortDay,60:firstHour,120:[...firstHour,...secondHour]};
export const scoreNames=["Technical accuracy", "Relaxation & control", "Rhythm & groove", "Bass and melody independence", "Fretboard knowledge", "Music theory", "Ear training", "Improvisation", "Tone & expression", "Repertoire"];
export const songCriteria=["Play the assigned part from start to finish", "Perform from memory without depending on tabs", "Maintain consistent rhythm", "Stay relaxed and controlled", "Understand the important musical elements", "Communicate its emotional character", "Explain what the piece taught you", "Apply its ideas to original music"];