// Shapes and fingers run from string six to one. A repeated digit means a barre.
const tuning=[40,45,50,55,59,64];
const rows=[
 [2,'Cmaj7','x32000','032000','Open','Lift the index from C and let the open B ring.'],
 [2,'Dsus2','xx0230','000130','Open','Release the top F♯ from D.'],
 [2,'Dsus4','xx0233','000134','Open','Let the little finger resolve to fret two.'],
 [2,'Asus2','x02200','001200','Open','Let the open B sound over A.'],
 [2,'Asus4','x02230','001230','Open','Move D back to C♯ to resolve.'],
 [3,'F','133211','134211','Full barre','Start with the smaller F and add the bass pair.'],
 [3,'Bm','x24432','013421','Movable minor','Start with upper strings. Add the B bass last.'],
 [1,'Em','022000','023000','Open','Keep the third string open and clear.'],
 [1,'Am','x02210','002310','Open','Move the two middle fingers together from Em. Skip low E.'],
 [1,'E','022100','023100','Open','Add the index to Em. Hear the third rise.'],
 [1,'A','x02220','001230','Open','Stagger the fingertips so the high E rings.'],
 [1,'D','xx0232','000132','Open','Start on the open D string.'],
 [1,'Dm','xx0231','000231','Open','Compare the highest note with D major.'],
 [1,'C','x32010','032010','Open','Curve the index to clear high E.'],
 [1,'G','320003','210003','Open','Let the three middle open strings ring.'],
 [2,'A7','x02020','002030','Open','Lift the middle note of A to reveal G.'],
 [2,'D7','xx0212','000213','Open','Keep the C on string two clear.'],
 [2,'E7','020100','020100','Open','Lift the ring finger from E major.'],
 [2,'B7','x21202','021304','Open','Anchor the first finger on fret one.'],
 [2,'F','xx3211','003211','Small barre','Barre only strings one and two.'],
 [3,'G7','320001','320001','Open','Listen for the high F resolving to E over C.'],
 [3,'C7','x32310','032410','Open','Add the little finger to C major.'],
 [3,'A7','575655','131211','Sixth-string root','Index across fret five. Move two frets up for B7.'],
 [3,'D7','x57575','013141','Fifth-string root','Barre from string five. Move up two frets for E7.'],
 [2,'Am7','x02010','002010','Open','Leave the G string open.'],
 [2,'Dm7','xx0211','000211','Open','Flatten the index across the top two strings.'],
 [2,'Em7','020000','020000','Open','Pick every string and listen for the D.'],
 [3,'F7','131211','131211','Sixth-string root','Reuse the A7 shape at fret one.'],
 [3,'Bm7','x24232','013121','Fifth-string root','Barre from string five and keep the high F♯ clear.'],
 [3,'F♯7','242322','131211','Sixth-string root','Move F7 up one fret. Resolve to Bm7.'],
 [2,'Gmaj7','3x443x','103420','Major seventh','Mute string five. Compare F♯ here with F in G7.'],
 [4,'A7','5x56xx','102300','Shell','Root, flat seventh and third. Silence string five.'],
 [4,'D7','x545xx','021300','Shell','Play only the three middle fretted notes.'],
 [4,'E7','x767xx','021300','Shell','Move the D7 shell up two frets.'],
 [4,'A9','54545x','213140','Sixth-string root','Barre fret four from string five through three. Let B sound on string three.'],
 [4,'D9','x5455x','021340','Fifth-string root','Add the top E to the D7 shell.'],
 [4,'E9','x7677x','021340','Fifth-string root','Slide the whole D9 shape up two frets.'],
 [4,'A13','5x567x','102340','Sixth-string root','Add F♯ to the A7 shell. Leave out the fifth.'],
 [4,'C9','x3233x','021340','Fifth-string root','Play a short answer after the vocal line.'],
 [4,'F9','x8788x','021340','Fifth-string root','Release pressure just after the accent.'],
 [4,'G9','x-10-9-10-10-x','021340','Fifth-string root','Move F9 up two frets and mute both E strings.'],
 [5,'E7♯9','x7678x','021340','Altered dominant','Raise the top note of E9 a half step. Use a short accent.'],
 [4,'A6','5x465x','201430','Sixth-string root','Compare F♯ here with G in A7.'],
 [4,'D6','x5443x','042310','Fifth-string root','Keep the high E muted. Alternate with D7.'],
 [4,'E6','x7665x','042310','Fifth-string root','Use a light grip for a soft bass accent.'],
 [5,'E7♭9','x7676x','021310','Turnaround','Barre fret six with the index. Resolve the top F to E.'],
 [5,'Amaj7','5x665x','102310','Major seventh','Use a light index barre and mute string five.'],
 [5,'Bm7♭5','x2323x','013240','Half diminished','Hear the F natural against B. Resolve through E7♭9.'],
 [5,'C♯dim7','x4535x','023140','Passing chord','Move from C7 through this shape to Dm7.'],
 [5,'A7♯5','5x566x','102340','Altered dominant','Raise E to E♯ and resolve into D major.'],
 [5,'Gm7','3x333x','102220','Sixth-string root','Use a short middle-finger barre on strings four to two.'],
 [5,'Fmaj7','xx3210','003210','Open','Keep high E ringing as you resolve from C9.'],
 [5,'B♭9','x1011x','020340','Low position','Keep D open. Play softly beneath a vocal.'],
 [6,'C13','8-x-8-9-10-x','102340','Sixth-string root','Find C on string six and add the high A.'],
 [6,'F13','1x123x','102340','Sixth-string root','Keep the low-position stretch light.'],
 [6,'G13','3x345x','102340','Sixth-string root','Move the F13 shape up two frets.']
];
export const chords=rows.map(([level,name,shape,fingers,form,tip])=>{
 const frets=(shape.includes('-')?shape.split('-'):[...shape]).map(x=>x==='x'?null:Number(x));
 const midi=frets.flatMap((f,i)=>f===null?[]:[tuning[i]+f]);
 return {level,name,frets,midi,fingers,form,tip,id:'fs-chord-'+name+'-'+shape};
});
export const plans=[
 ['','Em → Am  /  D → G  /  C → A → Dm → E','Take each pair separately. Play p–i–m–a twice per bar at 50 BPM. Move the thumb to the lowest sounding string.','Eight essential open chords'],
 ['Em Am D G C A','Cmaj7 → Am7 → Dm7 → Gmaj7  /  Dsus2 → D → Dsus4 → D','Alternate two bass strings. Play the treble notes on the offbeats. Repeat the suspended pattern on A. Try A7 → D7 → G, then B7 → Em7 and E7 → Am.','Seventh chords'],
 ['C Am7 Dm7 Em7 F','C → G7 → C → F  /  Bm → F♯7 → Bm7 → Em7','Find the top voice first. Connect the two F shapes and release the barre between attempts. Move one dominant grip to two other roots.','Triad chord grips'],
 ['Am7 D7 G7','A6 → D6 → E6 → A6  /  D9 → G9 → C9 → F9','Pluck bass and treble together. Sustain the top voice while the inner fingers move. Repeat with the smaller three-note shapes.','9th, 11th and 13th chords'],
 ['Am7 Dm7 E7','Bm7♭5 → E7♭9 → Am7  /  Gm7 → C9 → Fmaj7','Keep the top line connected. Exchange one dominant chord for an altered shape and sing its resolution.','Altered dominant chords'],
 ['Fmaj7 C9 Dm7 G9','C13 → F13 → Dm7 → G13','Write a contrasting second phrase. Keep the melody clear and transpose a pair of shapes without looking at the chart.','9th, 11th and 13th chords']
];
export function diagram(c){
 const min=Math.min(...c.frets.filter(f=>f>0)),start=Math.max(...c.frets)>4?min:1;
 const x=i=>30+22*i,y=f=>42+(f-start)*23;
 let out='<svg class="chord-chart" role="img" aria-label="'+c.name+' frets '+c.frets.map(f=>f??'mute').join(' ')+'" viewBox="0 0 170 150">';
 for(let i=0;i<5;i++)out+='<path d="M30 '+(30+i*23)+'h110" stroke="currentColor" stroke-width="'+(!i&&start===1?4:1)+'" opacity="'+(!i?1:.45)+'"/>';
 if(start>1)out+='<text x="12" y="46">'+start+'</text>';
 c.frets.forEach((f,i)=>{
  out+='<path d="M'+x(i)+' 30v92" stroke="currentColor" opacity=".6" stroke-width="'+(1.7-i*.2)+'"/><text x="'+x(i)+'" y="140">'+'EADGBe'[i]+'</text>';
  if(!f)out+='<text x="'+x(i)+'" y="19">'+(f===null?'×':'○')+'</text>';
 });
 c.frets.forEach((f,i)=>{
  if(!f)return;
  const j=c.fingers.lastIndexOf(c.fingers[i]);
  if(j>i)out+='<path d="M'+x(i)+' '+y(f)+'H'+x(j)+'" stroke="var(--green)" stroke-width="14" stroke-linecap="round"/>';
 });
 c.frets.forEach((f,i)=>{if(f)out+='<circle cx="'+x(i)+'" cy="'+y(f)+'" r="9" fill="var(--green)"/><text style="fill:var(--surface)" x="'+x(i)+'" y="'+(y(f)+4)+'">'+c.fingers[i]+'</text>'});
 return out+'</svg>';
}
