// Shapes and fingers run from string six to one. A repeated digit means a barre.
const tuning=[40,45,50,55,59,64];
const rows=[
 [1,'Em','022000','023000','Open','Keep the third string open and clear.'],
 [1,'Am','x02210','002310','Open','Move the two middle fingers together from Em. Skip low E.'],
 [1,'E','022100','023100','Open','Add the index to Em. Hear the third rise.'],
 [1,'A','x02220','001230','Open','Stagger the fingertips so the high E rings.'],
 [1,'D','xx0232','000132','Open','Start on the open D string.'],
 [1,'Dm','xx0231','000231','Open','Compare the highest note with D major.'],
 [1,'C','x32010','032010','Open','Curve the index to clear high E.'],
 [1,'G','320003','210003','Open','Let the three middle open strings ring.'],
 [1,'A7','x02020','002030','Open','Lift the middle note of A to reveal G.'],
 [1,'D7','xx0212','000213','Open','Keep the C on string two clear.'],
 [1,'E7','020100','020100','Open','Lift the ring finger from E major.'],
 [2,'B7','x21202','021304','Open','Anchor the first finger on fret one.'],
 [3,'F','xx3211','003211','Small barre','Barre only strings one and two.'],
 [2,'G7','320001','320001','Open','Listen for the high F resolving to E over C.'],
 [2,'C7','x32310','032410','Open','Add the little finger to C major.'],
 [3,'A7','575655','131211','Sixth-string root','Index across fret five. Move two frets up for B7.'],
 [3,'D7','x57575','013141','Fifth-string root','Barre from string five. Move up two frets for E7.'],
 [2,'Am7','x02010','002010','Open','Leave the G string open.'],
 [2,'Dm7','xx0211','000211','Open','Flatten the index across the top two strings.'],
 [2,'Em7','020000','020000','Open','Pick every string and listen for the D.'],
 [4,'F7','131211','131211','Sixth-string root','Reuse the A7 shape at fret one.'],
 [4,'Bm7','x24232','013121','Fifth-string root','Barre from string five and keep the high F♯ clear.'],
 [4,'F♯7','242322','131211','Sixth-string root','Move F7 up one fret. Resolve to Bm7.'],
 [4,'Gmaj7','3x443x','103420','Major seventh','Mute string five. Compare F♯ here with F in G7.'],
 [3,'A7','5x56xx','102300','Shell','Root, flat seventh and third. Silence string five.'],
 [3,'D7','x545xx','021300','Shell','Play only the three middle fretted notes.'],
 [3,'E7','x767xx','021300','Shell','Move the D7 shell up two frets.'],
 [3,'A9','54545x','213140','Sixth-string root','Barre fret four from string five through three. Let B sound on string three.'],
 [3,'D9','x5455x','021340','Fifth-string root','Add the top E to the D7 shell.'],
 [3,'E9','x7677x','021340','Fifth-string root','Slide the whole D9 shape up two frets.'],
 [3,'A13','5x567x','102340','Sixth-string root','Add F♯ to the A7 shell. Leave out the fifth.'],
 [6,'C9','x3233x','021340','Fifth-string root','Play a short answer after the vocal line.'],
 [6,'F9','x8788x','021340','Fifth-string root','Release pressure just after the accent.'],
 [6,'G9','x-10-9-10-10-x','021340','Fifth-string root','Move F9 up two frets and mute both E strings.'],
 [5,'E7♯9','x7678x','021340','Altered dominant','Raise the top note of E9 a half step. Use a short accent.'],
 [3,'A6','5x465x','201430','Sixth-string root','Compare F♯ here with G in A7.'],
 [3,'D6','x5443x','042310','Fifth-string root','Keep the high E muted. Alternate with D7.'],
 [3,'E6','x7665x','042310','Fifth-string root','Use a light grip for a clipped shuffle accent.'],
 [7,'E7♭9','x7676x','021310','Turnaround','Barre fret six with the index. Resolve the top F to E.'],
 [7,'Amaj7','5x665x','102310','Major seventh','Use a light index barre and mute string five.'],
 [7,'Bm7♭5','x2323x','013240','Half diminished','Hear the F natural against B. Resolve through E7♭9.'],
 [7,'C♯dim7','x4535x','023140','Passing chord','Move from C7 through this shape to Dm7.'],
 [7,'A7♯5','5x566x','102340','Altered dominant','Raise E to E♯ and resolve into D major.'],
 [8,'Gm7','3x333x','102220','Sixth-string root','Use a short middle-finger barre on strings four to two.'],
 [8,'Fmaj7','xx3210','003210','Open','Keep high E ringing as you resolve from C9.'],
 [8,'B♭9','x1011x','020340','Low position','Keep D open. Play softly beneath a vocal.'],
 [8,'C13','8-x-8-9-10-x','102340','Sixth-string root','Find C on string six and add the high A.'],
 [8,'F13','1x123x','102340','Sixth-string root','Keep the low-position stretch light.'],
 [8,'G13','3x345x','102340','Sixth-string root','Move the F13 shape up two frets.']
];
export const chords=rows.map(([level,name,shape,fingers,form,tip])=>{
 const frets=(shape.includes('-')?shape.split('-'):[...shape]).map(x=>x==='x'?null:Number(x));
 const midi=frets.flatMap((f,i)=>f===null?[]:[tuning[i]+f]);
 return {level,name,frets,midi,fingers,form,tip,id:'chord-'+name+'-'+shape};
});
export const plans=[
 ['','Em → Am  /  E → A → D  /  C → G → Dm  /  A7 → D7 → E7','Take one group at a time. Strum on beat one at 50 BPM. Check each note, then play the A blues in Practice tools.','openchords'],
 ['A7 D7 E7','E7 → A7 → B7  /  G7 → C7 → D7  /  Am7 → Dm7 → Em7','Shuffle in E and G. Compare the last three minor grips with the dominant shapes. Sing the changing third.','reed'],
 ['A7 D7 E7','A7 → D7 → A9 → A13  /  D9 → A9 → E9 → D9','Play small shells first. Try the barre shapes next. On the final pass alternate A6 and A7, then D6 and D7, then E6 and E7.','walker'],
 ['Am7 Dm7 E7','Bm7 ×4 · Em7 ×2 · Bm7 ×2 · Gmaj7 · F♯7 · Bm7 · F♯7','Sing the top note as you move through a minor blues. Try F7 → E7 as the turnaround in A minor.','rush'],
 ['A7 D7 E7 E9','A7 → D7 → E9 → E7♯9 → A7','Play short stabs on beats two and four. Use the altered chord briefly before returning home. Insert a two-note reply.','mayer'],
 ['A9 D9 E9','C9 ×4 · F9 ×2 · C9 ×2 · G9 · F9 · C9 · G9','Use a clean electric sound. Compare short stabs and sustained chords. Check silent strings.','bbclass'],
 ['Bm7 Am7 Dm7 C7','Bm7 → E7♭9 → Amaj7  /  Bm7♭5 → E7♭9 → Am7','Compare the major and minor endings. Next try C7 → C♯dim7 → Dm7 and A7♯5 → D. Sing the top note.','altered'],
 ['C9 F9 G9 A13','Gm7 → C9 → Fmaj7  /  F9 → B♭9 → F9  /  C13 → F13 → C13 → G13','Support a singer with two attacks per bar. Replace a seventh with a thirteenth and explain how the new note supports the melody.','extended']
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
