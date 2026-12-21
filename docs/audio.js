let context;
export async function audioContext(){
 if(!context)context=new (window.AudioContext||window.webkitAudioContext)();
 if(context.state==='suspended')await context.resume();
 return context;
}
export const midiFreq=n=>440*2**((n-69)/12);
export async function note(midi,duration=.7,delay=0,volume=.075,type='triangle'){
 const c=await audioContext();toneAt(c,midiFreq(midi),c.currentTime+delay,duration,volume,type);
}
export function toneAt(c,freq,start,duration=.1,volume=.1,type='sine'){
 const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=freq;
 const end=start+duration;g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(volume,start+.008);g.gain.exponentialRampToValueAtTime(.0001,end);
 o.connect(g);g.connect(c.destination);o.start(start);o.stop(end+.015);
}
export class Metronome{
 constructor(onBeat){this.onBeat=onBeat;this.bpm=70;this.beats=4;this.running=false;this.generation=0;this.beat=0;this.sub=1;}
 async start(){
  if(this.running)return;const gen=++this.generation;this.running=true;
  const c=await audioContext();if(!this.running||gen!==this.generation)return;
  this.next=c.currentTime+.06;this.beat=0;
  this.timer=setInterval(()=>{
   while(this.next<c.currentTime+.12){
    const t=this.next;const n=this.beat;const beat=Math.floor(n/this.sub)%this.beats;
    toneAt(c,n%(this.beats*this.sub)===0?1350:n%this.sub===0?880:520,t,.065,.085);
    if(n%this.sub===0)setTimeout(()=>{if(this.running&&gen===this.generation)this.onBeat(beat)},Math.max(0,(t-c.currentTime)*1000));
    this.next+=60/this.bpm/this.sub;this.beat++;
   }
  },25);
 }
 stop(){this.running=false;this.generation++;clearInterval(this.timer);this.onBeat(-1)}
}
export class BluesTrack{
 form='standard';feel='Shuffle';
 get accents(){return this.feel==='Shuffle'?[0,2/3]:this.feel==='Slow triplets'?[0,1/3,2/3]:[0,.5]}
 get progression(){
  const minor=this.form==='minor';
  return [0,this.form==='quick'?5:0,0,0,5,5,0,0,minor?8:7,minor?7:5,0,7].map(n=>[n,minor&&(n===0||n===5)?'m7':'7']);
 }

 constructor(onBar){this.onBar=onBar;this.running=false;this.bpm=75;this.root=45;this.generation=0;}
 async start(){
  if(this.running)return;this.running=true;const gen=++this.generation;
  const c=await audioContext();if(!this.running||gen!==this.generation)return;
  let time=c.currentTime+.06,b=0;const prog=this.progression;
  this.timer=setInterval(()=>{
   while(time<c.currentTime+.15){
    const bar=Math.floor(b/4)%12,beat=b%4,root=this.root+prog[bar][0],step=60/this.bpm;
    toneAt(c,midiFreq(root+(beat%2?7:0)),time,step*.8,.08,'triangle');
    for(const offset of this.accents)toneAt(c,offset?2450:1650,time+step*offset,.028,offset ? .019 : .035,'sine');
    if(beat%2===1){[prog[bar][1]==='m7'?3:4,10,14].forEach(n=>toneAt(c,midiFreq(root+n+12),time,step*.65,.017,'triangle'));}
    if(beat===0)setTimeout(()=>{if(this.running&&gen===this.generation)this.onBar(bar)},Math.max(0,(time-c.currentTime)*1000));
    time+=step;b++;
   }
  },25)
 }
 stop(){this.running=false;this.generation++;clearInterval(this.timer);this.onBar(-1)}
}
export async function micRecorder(){
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('Microphone recording requires a supported HTTPS browser.');
 const stream=await navigator.mediaDevices.getUserMedia({audio:true});
 try {
 const recorder=new MediaRecorder(stream),chunks=[];
 recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
 const done=new Promise((resolve,reject)=>{
  recorder.onstop=()=>{stream.getTracks().forEach(t=>t.stop());resolve(new Blob(chunks,{type:recorder.mimeType||'audio/webm'}))};
  recorder.onerror=e=>{stream.getTracks().forEach(t=>t.stop());reject(e.error||Error('Recording failed.'))};
 });
 recorder.start();return{stop:()=>{if(recorder.state!=='inactive')recorder.stop();return done}};
 }catch(e){stream.getTracks().forEach(t=>t.stop());throw e}
}
