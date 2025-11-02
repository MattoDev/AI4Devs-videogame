import { randRange } from './math.js';

export class Shield {
  constructor({ x, y, r = 8, vy = 120 }){
    this.x = x; this.y = y; this.r = r; this.vy = vy;
    this.collected = false;
  }
  update(dt){ this.y += this.vy * dt; }
  off(h){ return this.y - this.r > h; }
  bounds(){ return { x1: this.x - this.r, y1: this.y - this.r, x2: this.x + this.r, y2: this.y + this.r }; }
  draw(ctx){
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
    ctx.stroke();
  }
}

export class ShieldsField {
  constructor({ world }){
    this.world = world;
    this.items = [];
    this.spawnT = 5;
  }
  reset(){ this.items = []; this.spawnT = 5; }
  update(dt){
    this.spawnT -= dt;
    if(this.spawnT <= 0){
      this.spawn();
      this.spawnT = 12;
    }
    for(const s of this.items) s.update(dt);
    this.items = this.items.filter(s => !s.off(this.world.h) && !s.collected);
  }
  spawn(){
    const x = randRange(12, this.world.w - 12);
    const y = -10;
    this.items.push(new Shield({ x, y }));
  }
  draw(ctx){ for(const s of this.items) s.draw(ctx); }
}
