/** Abstracción de almacenamiento para respetar DIP */
export class BrowserStorageBestScore {
  constructor(key = 'best-score'){ this.key = key; }
  getBest(){ return Number(localStorage.getItem(this.key) ?? 0); }
  setBest(score){
    const current = this.getBest();
    if(score > current) localStorage.setItem(this.key, String(score));
  }
  reset(){ localStorage.removeItem(this.key); }
}
