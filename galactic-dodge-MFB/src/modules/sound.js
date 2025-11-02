/** Sonidos simples con WebAudio sin dependencias */
export class Sound {
  constructor(){ this.ctx = null; this.enabled = true; }
  ensure(){
    try{
      if(!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }catch{ this.enabled = false; }
  }
  tone(freq = 440, dur = 0.1, type = 'sine', gain = 0.03){
    if(!this.enabled) return;
    this.ensure();
    if(!this.ctx) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.value = gain;
    o.connect(g).connect(this.ctx.destination);
    o.start();
    o.stop(this.ctx.currentTime + dur);
  }
  orb(){ this.tone(740, 0.08, 'sine', 0.04); }
  power(){ this.tone(520, 0.12, 'triangle', 0.05); }
  pop(){ this.tone(200, 0.06, 'square', 0.05); }
  boop(){ this.tone(330, 0.08, 'sine', 0.04); }
  over(){ this.tone(110, 0.3, 'sawtooth', 0.05); }
}
