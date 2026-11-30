/**
 * Cena de Prólogo: Registro das Paredes do Antigo Egito
 * Inspirada na Seção 6 do Documento-codex-ENNEAD.pdf (Murais de Templos e Tumbas).
 */
import { Scene } from './scene.js';
import { CONFIG } from '../config.js';
import { Input } from '../core/input.js';
import { Sound } from '../core/sound.js';
import { Scenes } from './sceneManager.js';

export class IntroScene extends Scene {
  constructor() {
    super('Intro');
    this.panels = [
      {
        title: 'I. A Gênese Heliopolitana',
        subtitle: 'Do Nun primordial à Enéade dos Nove Deuses',
        text: 'No princípio era o Nun, as águas inertes e infinitas. Dele ergueu-se Atum, o Todo existente em potência. De seu sopro nasceram Shu (o ar) e Tefnut (a umidade), que por sua vez geraram Geb (a terra) e Nut (o céu estrelado). Deles vieram quatro irmãos: Osíris, Ísis, Seth e Néftis.',
        symbol: '🌅 🌬️ 🌍 🌌'
      },
      {
        title: 'II. A Ordem e a Ruptura',
        subtitle: 'O reinado da fertilidade e a traição no Nilo',
        text: 'Osíris tornou-se rei benevolente dos deuses e dos homens, ensinando o cultivo dos grãos e as leis da ordem divina (Maat). Mas Seth, irmão movido pela ambição e pelo ardor do deserto, armou-lhe uma cilada mortal, encerrando-o em uma arca e lançando-o nas correntes do Nilo.',
        symbol: '👑 🌾 🌊 ⚡'
      },
      {
        title: 'III. A Restauração nos Pântanos',
        subtitle: 'A magia de Ísis e a infância oculta de Hórus',
        text: 'Ísis, a Grande da Magia, percorreu a terra até recuperar o corpo de seu esposo. Por ritos sagrados, concebeu póstumo seu filho Hórus. Escondida entre os juncos de Chemmis, no Delta, protegeu o jovem príncipe contra venenos e feras enviadas por Seth até que ele alcançasse a idade de reivindicar o trono.',
        symbol: '🪶 🌿 🏺 🦅'
      },
      {
        title: 'IV. O Tribunal dos Deuses',
        subtitle: 'Abertura do Papiro Chester Beatty I (XX Dinastia)',
        text: 'Agora, Hórus adentra a grande corte de Heliópolis diante de Rá, o Senhor do Universo, e da assembleia da Enéade. A disputa pelo trono de seu pai Osíris atravessará oitenta anos de confrontos, astúcia, debates e provações cósmicas.',
        symbol: '⚖️ 🏛️ 📜 ☀️'
      }
    ];
    this.currentPanel = 0;
    this.timer = 0;
  }

  enter() {
    this.currentPanel = 0;
    const hud = document.getElementById('game-hud');
    const objBanner = document.getElementById('objective-banner');
    if (hud) hud.classList.add('hidden');
    if (objBanner) objBanner.classList.add('hidden');
  }

  update(dt) {
    this.timer += dt;

    if (Input.isActionJustPressed('INTERACT') || Input.isActionJustPressed('JUMP')) {
      Sound.playInteract();
      if (this.currentPanel >= this.panels.length - 1) {
        Scenes.goTo('Act1');
        return;
      }
      this.currentPanel++;
    }

    if (Input.isActionJustPressed('MENU')) {
      Sound.playInteract();
      Scenes.goTo('Menu');
    }
  }

  render(ctx) {
    const validIdx = Math.min(Math.max(0, this.currentPanel), this.panels.length - 1);
    const panel = this.panels[validIdx];
    if (!panel) return;

    // Fundo de parede de arenito entalhada
    ctx.fillStyle = '#1c1710';
    ctx.fillRect(0, 0, CONFIG.VIRTUAL_WIDTH, CONFIG.VIRTUAL_HEIGHT);

    // Painel central de papiro envelhecido
    const pad = 36;
    ctx.fillStyle = '#262016';
    ctx.fillRect(pad, pad, CONFIG.VIRTUAL_WIDTH - pad * 2, CONFIG.VIRTUAL_HEIGHT - pad * 2);

    ctx.strokeStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad, CONFIG.VIRTUAL_WIDTH - pad * 2, CONFIG.VIRTUAL_HEIGHT - pad * 2);

    // Faixa decorativa superior
    ctx.fillStyle = CONFIG.COLORS.LAPIS_BLUE;
    ctx.fillRect(pad, pad, CONFIG.VIRTUAL_WIDTH - pad * 2, 28);
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.fillRect(pad, pad + 28, CONFIG.VIRTUAL_WIDTH - pad * 2, 3);

    // Indicador de Painel
    ctx.save();
    ctx.font = 'bold 11px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.textAlign = 'center';
    ctx.fillText(`REGISTRO MURAL ${this.currentPanel + 1} DE ${this.panels.length}`, CONFIG.VIRTUAL_WIDTH / 2, pad + 18);

    // Símbolos centrais
    ctx.font = '28px serif';
    ctx.fillText(panel.symbol, CONFIG.VIRTUAL_WIDTH / 2, pad + 68);

    // Título do Painel
    ctx.font = '700 20px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.ROYAL_GOLD;
    ctx.fillText(panel.title, CONFIG.VIRTUAL_WIDTH / 2, pad + 104);

    // Subtítulo
    ctx.font = 'italic 11px Cinzel, serif';
    ctx.fillStyle = CONFIG.COLORS.SAND_GOLD;
    ctx.fillText(panel.subtitle, CONFIG.VIRTUAL_WIDTH / 2, pad + 122);

    // Texto Narrativo do Mural (Com quebra de linha ajustada)
    ctx.font = '14px MedievalSharp, serif';
    ctx.fillStyle = '#f5eedc';
    ctx.textAlign = 'left';
    this.drawWrappedText(ctx, panel.text, pad + 28, pad + 155, CONFIG.VIRTUAL_WIDTH - pad * 2 - 56, 22);

    // Rodapé
    ctx.textAlign = 'center';
    ctx.font = '10px Cinzel, serif';
    ctx.fillStyle = '#a0aec0';
    ctx.fillText('Pressione [ESPAÇO / ENTER] para continuar  ·  [ESC] Voltar ao Menu', CONFIG.VIRTUAL_WIDTH / 2, CONFIG.VIRTUAL_HEIGHT - pad - 12);
    ctx.restore();
  }

  drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currY = y;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, currY);
        line = words[n] + ' ';
        currY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, currY);
  }
}