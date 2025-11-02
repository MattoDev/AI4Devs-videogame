export class Input {
  constructor(){
    this.left = false;
    this.right = false;
    this._onDown = this.onDown.bind(this);
    this._onUp = this.onUp.bind(this);
    window.addEventListener('keydown', this._onDown);
    window.addEventListener('keyup', this._onUp);
  }
  setLeft(v){ this.left = v; }
  setRight(v){ this.right = v; }
  onDown(e){
    if(e.code === 'ArrowLeft' || e.code === 'KeyA') this.left = true;
    if(e.code === 'ArrowRight' || e.code === 'KeyD') this.right = true;
    if(e.code === 'Space') e.preventDefault();
  }
  onUp(e){
    if(e.code === 'ArrowLeft' || e.code === 'KeyA') this.left = false;
    if(e.code === 'ArrowRight' || e.code === 'KeyD') this.right = false;
  }
}
