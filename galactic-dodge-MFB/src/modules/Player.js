import { clamp } from './math.js';

/** Control del jugador con escudo y boost */
export class Player {
  constructor({ x, y, world, input }){
    this.world = world;
    this.input = input;
    this.baseSpeed = 260;
    this.boostTime = 0;
    this.shields = 0;
    this.reset({ x, y });
  }

  reset({ x, y }){
    this.x = x;
    this.y = y;
    this.w = 36;
    this.h = 20;
    this.vx = 0;
    this.boostTime = 0;
    this.shields = 0;
  }

  addShield(){ this.shields = Math.min(2, this.shields + 1); }
  consumeShield(){
    if(this.shields > 0){ this.shields -= 1; return true; }
    return false;
  }

  boost(){ this.boostTime = 0.35; }

  update(dt){
    const speed = this.baseSpeed * (this.boostTime > 0 ? 1.7 : 1);
    if(this.boostTime > 0) this.boostTime -= dt;

    let dir = 0;
    if(this.input.left) dir -= 1;
    if(this.input.right) dir += 1;
    this.vx = dir * speed;
    this.x += this.vx * dt;

    this.x = clamp(this.x, this.w/2, this.world.w - this.w/2);
  }

  bounds(){
    return { x1: this.x - this.w/2, y1: this.y - this.h/2, x2: this.x + this.w/2, y2: this.y + this.h/2 };
  }

  draw(ctx){
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.fillStyle = '#a78bfa';
    ctx.beginPath();
    ctx.moveTo(0, -this.h/2);
    ctx.lineTo(this.w/2, this.h/2);
    ctx.lineTo(0, this.h/4);
    ctx.lineTo(-this.w/2, this.h/2);
    ctx.closePath();
    ctx.fill();

    if(this.boostTime > 0){
      ctx.fillStyle = 'rgba(167,139,250,.5)';
      ctx.fillRect(-2, this.h/2, 4, 10);
    }
    if(this.shields > 0){
      ctx.strokeStyle = 'rgba(94,234,212,.6)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, this.h, 0, Math.PI*2);
      ctx.stroke();

      // Contador de escudos
      ctx.fillStyle = '#5eead4';
      for(let i=0;i<this.shields;i++){
        ctx.fillRect(-this.w/2 + 4 + i*8, -this.h/2 - 10, 6, 4);
      }
    }
    ctx.restore();
  }
}
