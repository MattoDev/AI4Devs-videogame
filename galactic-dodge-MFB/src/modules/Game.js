import { Player } from './Player.js';
import { AsteroidField } from './asteroids.js';
import { OrbsField } from './orbs.js';
import { ShieldsField } from './shields.js';
import { Input } from './input.js';
import { clamp } from './math.js';
import { Sound } from './sound.js';

/** Game coordina estados, dificultad y render */
export class Game {
  constructor({ canvas, ctx, storage, onScore = ()=>{}, onBest = ()=>{}, onLevel = ()=>{}, onStatus = ()=>{} }){
    this.canvas = canvas;
    this.ctx = ctx;
    this.storage = storage;
    this.onScore = onScore;
    this.onBest = onBest;
    this.onLevel = onLevel;
    this.onStatus = onStatus;
    this.onGameOver = ()=>{};

    this.world = { w: canvas.width, h: canvas.height };
    this.input = new Input();
    this.player = new Player({ x: this.world.w/2, y: this.world.h-48, world: this.world, input: this.input });
    this.asteroids = new AsteroidField({ world: this.world });
    this.orbs = new OrbsField({ world: this.world });
    this.shields = new ShieldsField({ world: this.world });

    this.lastTime = 0;
    this.elapsed = 0;
    this.score = 0;
    this.level = 1;
    this.gameOver = false;
    this.paused = false;

    this.sound = new Sound();
  }

  setPaused(v){
    this.paused = v;
    this.onStatus(this.paused ? 'Juego en pausa' : '');
  }

  setSoundEnabled(enabled){
    this.sound.enabled = enabled;
  }

  reset(){
    this.player.reset({ x: this.world.w/2, y: this.world.h-48 });
    this.asteroids.reset();
    this.orbs.reset();
    this.shields.reset();
    this.score = 0;
    this.elapsed = 0;
    this.level = 1;
    this.gameOver = false;
    this.paused = false;
    this.onLevel(this.level);
    this.onScore(0);
    this.onStatus('');
    this.lastTime = 0;
  }

  update(ts){
    if(this.gameOver || this.paused) return;
    if(!this.lastTime) this.lastTime = ts;
    const dt = Math.min(0.033, (ts - this.lastTime) / 1000);
    this.lastTime = ts;

    this.elapsed += dt;
    // Subida de nivel cada 20 segundos
    const newLevel = 1 + Math.floor(this.elapsed / 20);
    if(newLevel !== this.level){
      this.level = newLevel;
      this.onLevel(this.level);
      this.sound.boop();
    }
    const difficulty = 1 + Math.min(3.5, this.elapsed / 15);

    this.asteroids.update(dt, difficulty);
    this.orbs.update(dt);
    this.shields.update(dt);

    this.player.update(dt);

    // Puntuación por supervivencia
    this.score += dt * 10;
    this.onScore(Math.floor(this.score));

    // Colisiones
    for(const a of this.asteroids.items){
      if(overlap(this.player.bounds(), a.bounds())){
        if(this.player.consumeShield()){
          a.disintegrate = true;
          this.sound.pop();
          continue;
        }
        this.end();
        return;
      }
    }
    this.asteroids.items = this.asteroids.items.filter(a => !a.disintegrate);

    for(const o of this.orbs.items){
      if(overlap(this.player.bounds(), o.bounds())){
        o.collected = true;
        this.score += 25;
        this.player.boost();
        this.sound.orb();
      }
    }
    this.orbs.items = this.orbs.items.filter(o => !o.collected);

    for(const s of this.shields.items){
      if(overlap(this.player.bounds(), s.bounds())){
        s.collected = true;
        this.player.addShield();
        this.sound.power();
      }
    }
    this.shields.items = this.shields.items.filter(s => !s.collected);
  }

  end(){
    this.gameOver = true;
    const finalScore = Math.floor(this.score);
    this.storage.setBest(finalScore);
    this.onBest(this.storage.getBest());
    this.onStatus('Juego terminado');
    this.sound.over();
    this.onGameOver(finalScore);
  }

  draw(){
    const ctx = this.ctx;
    const { w, h } = this.world;
    // Fondo estrellas
    ctx.fillStyle = '#020617'; // slate-950
    ctx.fillRect(0,0,w,h);
    drawStars(ctx, this.elapsed);

    this.orbs.draw(ctx);
    this.shields.draw(ctx);
    this.asteroids.draw(ctx);
    this.player.draw(ctx);

    if(this.gameOver || this.paused){
      ctx.fillStyle = 'rgba(2,6,23,.7)';
      ctx.fillRect(0,0,w,h);
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.font = 'bold 24px ui-sans-serif, system-ui';
      ctx.fillText(this.gameOver ? 'Juego terminado' : 'Pausa', w/2, h/2 - 12);
      ctx.font = '16px ui-sans-serif, system-ui';
      ctx.fillText('Enter para iniciar | P para pausar o reanudar', w/2, h/2 + 16);
    }
  }
}

function overlap(a,b){
  return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
}

function drawStars(ctx, t){
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  for(let i=0;i<70;i++){
    const x = (i*97 + Math.sin(t*0.2+i)*w*0.5) % w;
    const y = (i*71 + t*40 + i*3) % h;
    ctx.globalAlpha = 0.25 + (i%5)/12;
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
}
