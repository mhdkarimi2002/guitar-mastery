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
 o.connect(g);g.connect(c.destination);o.start(start);o.stop(end+.015);return o;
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
// Each step contains one or more simultaneous [finger, string] pairs.
// Strings are numbered high to low. Bass strings follow the selected chord.
export const patterns=[
 ['Forward roll',2,'p6 i3 m2 a1'],
 ['Returning roll',3,'p6 i3 m2 a1 m2 i3'],
 ['Alternating thumb',2,'p6+a1 i3 p4 m2 p6 i3 p4 m2'],
 ['Reverse roll',2,'p6 a1 m2 i3'],
 ['Tremolo',4,'p6 a1 m1 i1 p4 a1 m1 i1']
];
export const grips={Em:[64,59,55,52,47,40],Am:[64,60,57,52,45],C:[64,60,55,52,48],G:[67,59,55,50,47,43]};
export class PickingLoop{
 constructor(onStep){this.onStep=onStep;this.running=false;this.bpm=55;this.form=0;this.chord='Em';this.generation=0}
 get steps(){
  const grip=grips[this.chord];
  return patterns[this.form][2].split(' ').map(beat=>beat.split('+').map(pair=>{
   const string=Math.min(Number(pair[1]),grip.length);
   return {finger:pair[0],string,pitch:grip[string-1]};
  }));
 }
 async start(){
  if(this.running)return;
  const gen=++this.generation,c=await audioContext();
  if(gen!==this.generation)return;
  this.running=true;
  const steps=this.steps,sub=patterns[this.form][1];
  let time=c.currentTime+.06,b=0;
  this.timer=setInterval(()=>{
   if(time<c.currentTime-.15)time=c.currentTime+.06;
   while(time<c.currentTime+.12){
    const i=b%steps.length,step=60/this.bpm/sub;
    for(const n of steps[i])toneAt(c,midiFreq(n.pitch),time,Math.min(1.3,step*2.7),n.finger==='p'?.065:.085,'triangle');
    setTimeout(()=>{if(this.running&&gen===this.generation)this.onStep(i)},Math.max(0,(time-c.currentTime)*1000));
    time+=step;b++;
   }
  },25);
 }
 stop(){this.running=false;this.generation++;clearInterval(this.timer);this.onStep(-1)}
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
