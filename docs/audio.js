let context;
export async function audioContext(){
 if(!context)context=new (window.AudioContext||window.webkitAudioContext)();
 if(context.state==='suspended')await context.resume();
 return context;
}
export const midiFreq=n=>440*2**((n-69)/12);
// FluidR3 GM (see sounds/LICENSE.txt). Decode only the instruments in use.
// Each melodic bank stores a pluck every three semitones in six-second slots.
const banks = new Map();
const firstPitch = { nylon: 40, bass: 28 };
const kit = { kick: 0, snare: 1, softSnare: 2, hat: 3, softHat: 4, high: 5, low: 6, stick: 7 };

function loadBank(c, name) {
 if (!banks.has(name)) {
  const request = fetch(new URL('./sounds/' + name + '.mp3', import.meta.url))
   .then(response => {
    if (!response.ok) throw Error('Sample unavailable');
    return response.arrayBuffer();
   })
   .then(bytes => c.decodeAudioData(bytes))
   .catch(() => {
    // Keep practice usable offline and retry on the next play.
    banks.delete(name);
    return null;
   });
  banks.set(name, request);
 }
 return banks.get(name);
}

export async function prepareAudio(...names) {
 const c = await audioContext();
 const buffers = await Promise.all(names.map(name => loadBank(c, name)));
 return { c, samples: Object.fromEntries(names.map((name, i) => [name, buffers[i]])) };
}

function sampleAt(c, buffer, offset, rate, start, duration, level, output) {
 const voice = c.createBufferSource();
 voice.buffer = buffer;
 voice.playbackRate.value = rate;
 const envelope = c.createGain();
 const end = start + duration;
 envelope.gain.setValueAtTime(level, start);
 envelope.gain.setValueAtTime(level, end - Math.min(.055, duration / 3));
 envelope.gain.linearRampToValueAtTime(0, end);
 voice.connect(envelope);
 envelope.connect(output);
 voice.start(start, offset);
 voice.stop(end);
}

export function stringAt({ c, samples }, instrument, midi, start, duration, level = .35, output = c.destination) {
 const buffer = samples[instrument];
 if (!buffer) return toneAt(c, midiFreq(midi), start, duration, level * .24, 'triangle', output);
 const distance = midi - firstPitch[instrument];
 const slot = Math.round(distance / 3);
 const rate = 2 ** ((distance - slot * 3) / 12);
 if (slot < 0 || slot * 6 + .1 >= buffer.duration) return toneAt(c, midiFreq(midi), start, duration, level * .24, 'triangle', output);
 sampleAt(c, buffer, slot * 6, rate, start, Math.min(duration, 5.85 / rate), level, output);
}

function drumAt({ c, samples }, drum, start, level, output) {
 if (!samples.kit) {
  const pitch = { kick: 60, snare: 185, softSnare: 185, high: 1350, low: 880, stick: 520 };
  return toneAt(c, pitch[drum] || 2500, start, drum === 'kick' ? .12 : .055, level * .4, 'sine', output);
 }
 sampleAt(c, samples.kit, kit[drum], 1, start, .9, level, output);
}

export function clickAt(audio, start, beat, subdivision, output) {
 if (subdivision) drumAt(audio, 'stick', start, .11, output);
 else drumAt(audio, beat === 0 ? 'high' : 'low', start, beat === 0 ? .29 : .21, output);
}

export async function note(midi, duration = .7, instrument = 'nylon') {
 const audio = await prepareAudio(instrument);
 stringAt(audio, instrument, midi, audio.c.currentTime, duration);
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
  let audio;
  try{audio=await prepareAudio('kit')}catch(e){if(gen===this.generation)this.stop();throw e}
  if(!this.running||gen!==this.generation)return;
  const { c } = audio;
  const output = this.output = c.createGain();
  output.connect(c.destination);
  this.next=c.currentTime+.06;this.beat=0;
  this.timer=setInterval(()=>{
   if(this.next<c.currentTime)this.next=c.currentTime+.02;
   while(this.next<c.currentTime+.12){
    const t = this.next;
    const n = this.beat;
    const bar = Math.floor(n / (this.beats * this.sub));
    const beat = Math.floor(n / this.sub) % this.beats;
    const silent = this.gapBars > 0 && Math.floor(bar / this.gapBars) % 2 === 1;
    if (!silent) clickAt(audio, t, beat, n % this.sub, output);
    if (n % this.sub === 0) setTimeout(() => {
     if (this.running && gen === this.generation) this.onBeat(silent ? -1 : beat, silent);
    }, Math.max(0, (t - c.currentTime) * 1000));
    this.next+=60/this.bpm/this.sub;this.beat++;
   }
  },25);
 }
 stop(){this.running=false;this.generation++;this.output?.disconnect();clearInterval(this.timer);this.onBeat(-1)}
}
export class GroovePlayer {
 constructor(onStep) {
  this.onStep = onStep;
  this.running = false;
 }

 async start(lesson, bpm, strings, instrument) {
  this.stop();
  const playback = {};
  this.playback = playback;
  const audio = instrument ? await prepareAudio('kit', instrument) : await prepareAudio('kit');
  const { c } = audio;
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
    drumAt(audio, slot % 2 ? 'softHat' : 'hat', next, slot % 2 ? .085 : .14, output);
    if (slot === 0 || slot === 4) drumAt(audio, 'kick', next, slot === 0 ? .46 : .39, output);
    if (slot === 2 || slot === 6) drumAt(audio, slot === 2 ? 'softSnare' : 'snare', next, .31, output);

    const hit = lesson.bars[bar].hits.find(([at]) => at * 2 === slot);
    if (hit && instrument) {
     const [, string, fret, length = 1] = hit;
     const pitch = strings[string] + fret;
     const duration = beat * length * .92;
     stringAt(audio, instrument, pitch, next, duration, .45, output);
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
