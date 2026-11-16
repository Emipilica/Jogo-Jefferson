/**
 * Classe Base de Cena
 */
export class Scene {
  constructor(name = 'Scene') {
    this.name = name;
  }

  enter() {}
  exit() {}
  update(dt) {}
  render(ctx) {}
}