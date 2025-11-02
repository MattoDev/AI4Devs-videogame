import { randRange } from './math.js';

export class Asteroid {
  constructor({ x, y, r, vy }){
    this.x = x;
    this.y = y;
    this.r = r;
    this.vy = vy;
    this.disintegrate = false;
  }
  update(dt){ this.y += this.vy * dt; }
  off(h){ return this.y - this.r > h; }
  bounds(){ return { x1: this.x - this.r, y1: this.y - this.r, x2: this.x + this.r, y2: this.y + this.r }; }
  draw(ctx){
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
    ctx.fill();
  }
}

export class AsteroidField {
  constructor({ world }){
    this.world = world;
    this.items = [];
    this.spawnT = 0;
  }
  reset(){ this.items = []; this.spawnT = 0; }
  update(dt, difficulty = 1){
    this.spawnT -= dt;
    if(this.spawnT <= 0){
      this.spawn();
      this.spawnT = Math.max(0.12, 0.85 - difficulty*0.22);
    }
    for(const a of this.items) a.update(dt);
    this.items = this.items.filter(a => !a.off(this.world.h));
  }
  spawn(){
    const r = randRange(10, 28);
    const x = randRange(r, this.world.w - r);
    const y = -r;
    const vy = randRange(120, 230);
    this.items.push(new Asteroid({ x, y, r, vy }));
  }
  draw(ctx){ for(const a of this.items) a.draw(ctx); }
}
