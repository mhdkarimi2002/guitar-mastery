// Shapes and fingers run from string six to one. A repeated digit means a barre.
const tuning=[40,45,50,55,59,64];
const rows=[
 [1,'Em','022000','023000','Open','Keep the open strings clear.'],
 [1,'Am','x02210','002310','Open','Skip low E.'],
 [1,'G','320003','210003','Open','Let middle strings ring.'],
 [1,'C','x32010','032010','Open','Curve the index to clear high E.'],
 [1,'D','xx0232','000132','Open','Start on the D string.'],
 [1,'E','022100','023100','Open','Compare to Em.'],
 [1,'A','x02220','001230','Open','Stagger fingertips.'],
 [1,'Dm','xx0231','000231','Open','Compare with D major.'],
 [2,'F','xx3211','003211','Partial barre','Barre only the top two strings.'],
 [2,'E5','022xxx','023000','Power chord','Mute top strings.'],
 [2,'A5','x022xx','002300','Power chord','Skip low E.'],
 [2,'G5','355xxx','134000','Power chord','Mute top strings.'],
 [2,'D5','x577xx','013400','Power chord','Move the root along string five.'],
 [3,'Cmaj7','x32000','032000','Open','Hear the open B against C.'],
 [3,'Am7','x02010','002010','Open','Hear the open G.'],
 [3,'Dm7','xx0211','000211','Open','Partial barre at fret one.'],
 [3,'Em7','020000','020000','Open','Hear the D.'],
 [3,'G7','320001','320001','Open','Hear F resolve to E.'],
 [3,'Fmaj7','xx3210','003210','Open','Keep high E ringing.'],
 [3,'Amaj7','x02120','002130','Open','Hear the G sharp.'],
 [4,'F','133211','134211','Movable barre','Relax the thumb; use partial grip if needed.'],
 [4,'Bm','x24432','013421','Movable barre','Mute low E.'],
 [4,'Gmaj7','3x443x','103420','Compact','Mute string five.'],
 [4,'Bm7','x24232','013121','Movable','Use light pressure.'],
 [4,'Dmaj7','xx0222','000111','Partial barre','Keep D open.'],
 [5,'Asus2','x02200','002300','Open','Let B and E ring.'],
 [5,'Dsus4','xx0233','000134','Open','Resolve top G to F sharp.'],
 [5,'Cadd9','x32033','032034','Open','Keep the top notes ringing.'],
 [5,'G/B','x20003','010003','Inversion','Let B be the bass.'],
 [6,'F5','133xxx','134000','Power chord','Release pressure for stops.'],
 [6,'B5','x244xx','013400','Power chord','Mute low E.'],
 [6,'C5','x355xx','013400','Power chord','Move along the fifth string.'],
 [6,'D5','xx023x','000130','Open power chord','Mute high E.'],
 [7,'A7','x02020','002030','Open','Use a light touch.'],
 [7,'D7','xx0212','000213','Open','Keep C clear.'],
 [7,'E7','020100','020100','Open','Hear the D.'],
 [7,'A6','x02222','001111','Partial barre','Check all upper notes.'],
 [8,'Amaj7','5x665x','102310','Compact','Leave space for bass.'],
 [8,'Gm7','3x333x','102220','Compact','Mute unused strings.'],
 [8,'Cmaj7','x3545x','013240','Compact','Move the voice leading smoothly.']
];
export const chords=rows.map(([level,name,shape,fingers,form,tip])=>{
 const frets=(shape.includes('-')?shape.split('-'):[...shape]).map(x=>x==='x'?null:Number(x));
 const midi=frets.flatMap((f,i)=>f===null?[]:[tuning[i]+f]);
 return {level,name,frets,midi,fingers,form,tip,id:'chord-'+name+'-'+shape};
});
export const plans=[
 ['','Em → G / Am → C / D → A','Play beat one only at 50 BPM. Count four, then hum while changing.','openchords'],
 ['Em G C D','E5 → G5 → A5 / C → F → D','Mute unused strings; sing one note over four bars.','grunge'],
 ['Am Em C G','Cmaj7 → Am7 → Dm7 → G7','Compare seventh colors; sing a short melody over whole-note chords.','sevenths'],
 ['F Fmaj7 Cmaj7','Bm7 → Gmaj7 → Dmaj7','Play slowly, move to compact grips, hum over each change.','triadgrips'],
 ['C G D A','Asus2 → A / Dsus4 → D / Cadd9 → G/B','Hear tension and release; sing a line over each loop.','chords'],
 ['E5 G5 A5','F5 → B5 → C5 → D5','Practice clean and low gain; stop ringing before the next chord.','grunge'],
 ['Am7 Dm7 Em7','A7 → D7 → E7 / A6 → A','Compare color and leave space around the vocal.','sevenths'],
 ['Cmaj7 Fmaj7 Gmaj7','Amaj7 → Gm7 → Cmaj7','Use these as separate colors; choose voicings deliberately for original arrangements.','voicelead']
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

