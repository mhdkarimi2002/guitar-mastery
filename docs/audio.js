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
export function toneAt(c,freq,start,duration=.1,volume=.1,type='sine',output=c.destination){
 const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=freq;
 const end=start+duration;g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(volume,start+.008);g.gain.exponentialRampToValueAtTime(.0001,end);
 o.connect(g);g.connect(output);o.start(start);o.stop(end+.015);
}
export class Metronome{
 constructor(onBeat) {
  this.onBeat = onBeat;
  this.bpm = 70;
  this.beats = 4;
  this.running = false;
  this.generation = 0;
  this.beat = 0;
  this.sub = 1;
  this.gapBars = 0;
 }
 async start(){
  if(this.running)return;const gen=++this.generation;this.running=true;
  let c;
  try{c=await audioContext()}catch(e){if(gen===this.generation)this.stop();throw e}
  if(!this.running||gen!==this.generation)return;
  this.next=c.currentTime+.06;this.beat=0;
  this.timer=setInterval(()=>{
   if(this.next<c.currentTime)this.next=c.currentTime+.02;
   while(this.next<c.currentTime+.12){
    const t = this.next;
    const n = this.beat;
    const bar = Math.floor(n / (this.beats * this.sub));
    const beat = Math.floor(n / this.sub) % this.beats;
    const silent = this.gapBars > 0 && Math.floor(bar / this.gapBars) % 2 === 1;
    if (!silent) toneAt(c, n % this.sub ? 520 : beat === 0 ? 1350 : 880, t, .065, .085);
    if (n % this.sub === 0) setTimeout(() => {
     if (this.running && gen === this.generation) this.onBeat(silent ? -1 : beat, silent);
    }, Math.max(0, (t - c.currentTime) * 1000));
    this.next+=60/this.bpm/this.sub;this.beat++;
   }
  },25);
 }
 stop(){this.running=false;this.generation++;clearInterval(this.timer);this.onBeat(-1)}
}
export class GroovePlayer {
 constructor(onStep) {
  this.onStep = onStep;
  this.running = false;
 }

 async start(lesson, bpm, strings, withBass) {
  this.stop();
  const playback = {};
  this.playback = playback;
  const c = await audioContext();
  if (this.playback !== playback) return;
  const output = c.createGain();
  output.connect(c.destination);
  this.output = output;
  this.running = true;

  let tick = 0;
  let next = c.currentTime + .06;
  const beat = 60 / bpm;
  this.timer = setInterval(() => {
   if (next < c.currentTime) next = c.currentTime + .02;
   while (next < c.currentTime + .12) {
    const bar = Math.floor(tick / 8) % lesson.bars.length;
    const slot = tick % 8;
    toneAt(c, slot % 2 ? 2700 : 2250, next, .026, .016, 'triangle', output);
    if (slot === 0 || slot === 4) toneAt(c, 60, next, .12, .17, 'sine', output);
    if (slot === 2 || slot === 6) toneAt(c, 185, next, .065, .075, 'triangle', output);

    const hit = lesson.bars[bar].hits.find(([at]) => at * 2 === slot);
    if (hit && withBass) {
     const [, string, fret, length = 1] = hit;
     const pitch = strings[string] + fret;
     const duration = beat * length * .92;
     toneAt(c, midiFreq(pitch), next, duration, .12, 'triangle', output);
     toneAt(c, midiFreq(pitch + 12), next, duration, .025, 'sine', output);
    }

    setTimeout(() => {
     if (this.playback === playback) this.onStep(bar * 8 + slot);
    }, Math.max(0, (next - c.currentTime) * 1000));
    next += beat / 2;
    tick++;
   }
  }, 25);
 }

 stop() {
  clearInterval(this.timer);
  this.output?.disconnect();
  this.output = null;
  this.playback = null;
  this.running = false;
  this.onStep(-1);
 }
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
