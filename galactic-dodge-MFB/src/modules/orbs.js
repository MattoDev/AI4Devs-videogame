import { randRange } from './math.js';

export class Orb {
  constructor({ x, y, r = 6, vy = 130 }){
    this.x = x; this.y = y; this.r = r; this.vy = vy;
    this.collected = false;
  }
  update(dt){ this.y += this.vy * dt; }
  off(h){ return this.y - this.r > h; }
  bounds(){ return { x1: this.x - this.r, y1: this.y - this.r, x2: this.x + this.r, y2: this.y + this.r }; }
  draw(ctx){
    const g = ctx.createRadialGradient(this.x, this.y, 1, this.x, this.y, this.r);
    g.addColorStop(0, '#f0abfc');
    g.addColorStop(1, 'rgba(240,171,252,.15)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
    ctx.fill();
  }
}

export class OrbsField {
  constructor({ world }){
    this.world = world;
    this.items = [];
    this.spawnT = 0;
  }
  reset(){ this.items = []; this.spawnT = 0; }
  update(dt){
    this.spawnT -= dt;
    if(this.spawnT <= 0){
      this.spawn();
      this.spawnT = 3;
    }
    for(const o of this.items) o.update(dt);
    this.items = this.items.filter(o => !o.off(this.world.h) && !o.collected);
  }
  spawn(){
    const x = randRange(10, this.world.w - 10);
    const y = -8;
    this.items.push(new Orb({ x, y }));
  }
  draw(ctx){ for(const o of this.items) o.draw(ctx); }
}
