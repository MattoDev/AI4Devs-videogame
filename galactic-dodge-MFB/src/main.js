import { Game } from './modules/Game.js';
import { BrowserStorageBestScore } from './modules/storage.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('startBtn');
const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');
const levelEl = document.getElementById('level');
const resetBest = document.getElementById('resetBest');
const statusEl = document.getElementById('status');
const btnPause = document.getElementById('btnPause');
const toggleSound = document.getElementById('toggleSound');
const touchLeft = document.getElementById('touchLeft');
const touchRight = document.getElementById('touchRight');

const storage = new BrowserStorageBestScore('galactic-dodge-best');
const game = new Game({
  canvas, ctx,
  storage,
  onScore: s => scoreEl.textContent = s.toString(),
  onBest: b => bestEl.textContent = b.toString(),
  onLevel: lv => levelEl.textContent = lv.toString(),
  onStatus: text => { statusEl.textContent = text; },
});

bestEl.textContent = storage.getBest().toString();

let running = false;
let paused = false;
let raf = null;

function loop(ts){
  if(!paused) {
    game.update(ts);
    game.draw();
  }
  raf = requestAnimationFrame(loop);
}

function start(){
  if(running) return;
  startBtn.style.display = 'none';
  game.reset();
  running = true;
  paused = false;
  btnPause.textContent = 'Pausar';
  raf = requestAnimationFrame(loop);
}

function togglePause(){
  if(!running) return;
  paused = !paused;
  btnPause.textContent = paused ? 'Reanudar' : 'Pausar';
  game.setPaused(paused);
}

function handleGameOver(){
  running = false;
  cancelAnimationFrame(raf);
  startBtn.style.display = 'block';
}

startBtn.addEventListener('click', start);
resetBest.addEventListener('click', () => { storage.reset(); bestEl.textContent = '0'; });
btnPause.addEventListener('click', togglePause);
toggleSound.addEventListener('change', (e)=> game.setSoundEnabled(e.target.checked));

// Teclado
window.addEventListener('keydown', (e)=>{
  if(e.code === 'Enter') start();
  if(e.code === 'KeyP') togglePause();
});

// Toques en móvil
let leftHeld = false, rightHeld = false;
touchLeft?.addEventListener('touchstart', ()=>{ leftHeld = true; game.input.setLeft(true); });
touchLeft?.addEventListener('touchend', ()=>{ leftHeld = false; game.input.setLeft(false); });
touchRight?.addEventListener('touchstart', ()=>{ rightHeld = true; game.input.setRight(true); });
touchRight?.addEventListener('touchend', ()=>{ rightHeld = false; game.input.setRight(false); });

// Notificar fin de juego desde Game
game.onGameOver = handleGameOver;
