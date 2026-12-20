// Natural notes in first position. Guitar sounds an octave below the treble staff.
// [sounding MIDI note, string, fret], ordered by staff position from low E.
const notes=[
 [40,6,0],[41,6,1],[43,6,3],[45,5,0],[47,5,2],[48,5,3],[50,4,0],[52,4,2],
 [53,4,3],[55,3,0],[57,3,2],[59,2,0],[60,2,1],[62,2,3],[64,1,0],[65,1,1],[67,1,3]
].map(([midi,string,fret],i)=>({midi,string,fret,name:'EFGABCD'[i%7],y:100-(i-7)*6}));
const ranges=[[9,11,14], [9,10,11,12,13,14,15,16],
 ...[6,3,0,0].map(first=>notes.map((_,i)=>i).slice(first))];
// A pair of eighth notes always shares one beat and a beam.
const rhythms=[[1,1,2],[2,1,1],[1,1,1,1],[1,.5,.5,2],[.5,.5,1,1,1],[1,1,.5,.5,1],[.5,.5,1,.5,.5,1],[1,.5,.5,1,.5,.5]];
export function newExample(level,mode,random=Math.random){
 const range=ranges[level-1];
 const bars=mode==='echo'?(level<3?1:2):(level<3?2:4);
 const leap=[1,1,2,2,3,4][level-1];
 const pick=list=>list[Math.floor(random()*list.length)];
 let pos=pick(range);
 // Guarantee a paired subdivision from Level 2 onward. The first
 // two levels keep pitches close so attention can stay on the pulse.
 const variedBar=level===1?-1:Math.floor(random()*bars);
 return Array.from({length:bars},(_,index)=>{
  let beat=0;
  return pick(rhythms.slice(index===variedBar?3:0,[3,5,6,7,8,8][level-1])).map(duration=>{
   const n={...notes[pos],beat,duration};
   if(level!==2||random()>=.2){
    pos=pick(range.filter(i=>i!==pos&&Math.abs(range.indexOf(i)-range.indexOf(pos))<=leap));
   }
   beat+=duration;
   return n;
  });
 });
}
const line=(x,y,x2,y2,width=1.5)=>`<path d="M${x} ${y}L${x2} ${y2}" stroke="currentColor" stroke-width="${width}"/>`;
function drawBar(bar,start){
 let svg='';
 for(let i=0;i<bar.length;i++){
  const n=bar[i],x=start+n.beat*46+17;
  for(let y=112;y<=n.y;y+=12)svg+=line(x-11,y,x+11,y);
  svg+=`<ellipse cx="${x}" cy="${n.y}" rx="7.1" ry="4.6" transform="rotate(-19 ${x} ${n.y})" fill="${n.duration===2?'var(--surface)':'currentColor'}" stroke="currentColor" stroke-width="2.1"/>`;
  const pair=n.duration===.5;
  const other=pair?bar[i+(Number.isInteger(n.beat)?1:-1)]:n;
  const up=(n.y+other.y)/2>76;
  const end=up?Math.min(n.y,other.y)-32:Math.max(n.y,other.y)+32;
  const stem=x+(up?6.6:-6.6);
  svg+=line(stem,n.y,stem,end,1.8);
  if(pair&&Number.isInteger(n.beat))svg+=line(stem-.8,end,stem+23.8,end,5);
 }
 return svg;
}
// Inline geometry keeps the clef and note spacing consistent on mobile.
function system(bars,first){
 const left=first?79:55,end=left+bars.length*184;
 const staff=[52,64,76,88,100].map(y=>line(4,y,end,y,1)).join('');
 const clef='<path d="M30 98C17 93 23 79 33 79C53 78 49 108 28 106C11 105 5 87 18 73C31 60 43 50 31 33C16 50 36 84 36 113C36 127 21 128 21 117" stroke="currentColor" stroke-width="3.7" fill="none" stroke-linecap="round"/><circle cx="23" cy="117" r="4.4" fill="currentColor"/>';
 const time=first?'<g fill="currentColor" font-family="Georgia,serif" font-size="31" font-weight="bold"><text x="51" y="75">4</text><text x="51" y="99">4</text></g>':'';
 return `<svg role="img" aria-label="Guitar treble clef, four beats per bar. ${describe(bars)}" viewBox="0 5 ${end+8} 152">${staff}${clef}${time}${bars.map((bar,i)=>drawBar(bar,left+184*i)+line(left+184*(i+1),52,left+184*(i+1),100)).join('')}</svg>`;
}
const types={2:'half',1:'quarter',0.5:'eighth'};
export const describe=bars=>bars.map(bar=>bar.map(n=>n.name+' '+types[n.duration]+' note').join(', ')).join('. ');
export function notation(bars){
 return system(bars.slice(0,2),true)+(bars.length>2?system(bars.slice(2),false):'');
}
export const answerKey=bars=>bars.map((bar,i)=>`<div class="read-bar"><b>Bar ${i+1}</b>${bar.map(n=>`<span><b>${n.name}</b> ${n.string}/${n.fret}</span>`).join('')}</div>`).join('');
