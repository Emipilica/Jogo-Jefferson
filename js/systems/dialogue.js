/**
 * Sistema de Diálogo e Narrativa Interativa
 * Controla efeito máquina de escrever, crachás de fonte [D]/[A]/[I] e notas educativas.
 */
import { Sound } from '../core/sound.js';
import { Input } from '../core/input.js';

class DialogueSystem {
  constructor() {
    this.box = document.getElementById('dialogue-box');
    this.speakerName = document.getElementById('speaker-name');
    this.speakerAvatar = document.getElementById('speaker-avatar');
    this.sourceBadge = document.getElementById('source-badge');
    this.dialogueText = document.getElementById('dialogue-text');
    this.choicesContainer = document.getElementById('dialogue-choices');

    this.eduCard = document.getElementById('educational-card');
    this.eduContent = document.getElementById('edu-content');
    this.eduClose = document.getElementById('edu-close');

    this.queue = [];
    this.currentIndex = 0;
    this.currentText = '';
    this.displayedChars = 0;
    this.typeSpeed = 0.025; // segundos por caractere
    this.typeTimer = 0;
    this.isTyping = false;
    this.onComplete = null;
    this.pendingEduNote = null;

    this.initEvents();
  }

  initEvents() {
    if (this.box) {
      this.box.addEventListener('click', () => this.advance());
    }
    if (this.eduClose) {
      this.eduClose.addEventListener('click', () => {
        this.eduCard.classList.add('hidden');
      });
    }
  }

  startSequence(dialogues, onComplete = null, educationalNote = null) {
    if (!dialogues || dialogues.length === 0) return;
    this.queue = dialogues;
    this.currentIndex = 0;
    this.onComplete = onComplete;
    this.pendingEduNote = educationalNote;

    this.box.classList.remove('hidden');
    this.showLine(this.queue[0]);
  }

  showLine(line) {
    this.speakerName.textContent = line.speaker;
    this.currentText = line.text;
    this.displayedChars = 0;
    this.dialogueText.textContent = '';
    this.isTyping = true;
    this.typeTimer = 0;

    // Configura selo de fidelidade histórica
    this.updateSourceBadge(line.tag || 'D');

    // Avatar representativo
    this.updateAvatar(line.speaker);

    // Esconde escolhas enquanto digita
    this.choicesContainer.classList.add('hidden');
    this.choicesContainer.innerHTML = '';
  }

  updateSourceBadge(tag) {
    this.sourceBadge.className = 'source-badge';
    if (tag === 'D') {
      this.sourceBadge.classList.add('badge-d');
      this.sourceBadge.textContent = '[D] Documentado na Fonte';
      this.sourceBadge.title = 'Fato ou fala diretamente preservado no Papiro Chester Beatty I';
    } else if (tag === 'A') {
      this.sourceBadge.classList.add('badge-a');
      this.sourceBadge.textContent = '[A] Adaptação';
      this.sourceBadge.title = 'Adaptação realizada pelo grupo para tornar a cena compreensível e jogável';
    } else if (tag === 'I') {
      this.sourceBadge.classList.add('badge-i');
      this.sourceBadge.textContent = '[I] Inferência';
      this.sourceBadge.title = 'Interpretação acadêmica ou inferência onde as fontes divergem';
    }
  }

  updateAvatar(speaker) {
    const emojis = {
      'Hórus': '🦅',
      'Seth': '🐺',
      'Rá': '☀️',
      'Thoth': '📝',
      'Shu': '🌬️',
      'Ísis': '🪶',
      'Atum': '🌅',
      'Banebdjedet': '🐏',
      'Neith (Resposta)': '🏹'
    };
    this.speakerAvatar.textContent = emojis[speaker] || '🏺';
    this.speakerAvatar.style.display = 'flex';
    this.speakerAvatar.style.alignItems = 'center';
    this.speakerAvatar.style.justifyContent = 'center';
    this.speakerAvatar.style.fontSize = '1.2rem';
  }

  update(dt) {
    if (this.isTyping) {
      this.typeTimer += dt;
      if (this.typeTimer >= this.typeSpeed) {
        this.typeTimer = 0;
        this.displayedChars++;
        this.dialogueText.textContent = this.currentText.slice(0, this.displayedChars);

        if (this.displayedChars % 2 === 0) {
          Sound.playTextBlip();
        }

        if (this.displayedChars >= this.currentText.length) {
          this.isTyping = false;
        }
      }
    }

    // Tecla de avanço do diálogo
    if (Input.isActionJustPressed('INTERACT') && this.isActive()) {
      this.advance();
    }
  }

  advance() {
    if (this.isTyping) {
      // Pula direto para o fim do texto atual
      this.displayedChars = this.currentText.length;
      this.dialogueText.textContent = this.currentText;
      this.isTyping = false;
      return;
    }

    Sound.playInteract();
    this.currentIndex++;
    if (this.currentIndex < this.queue.length) {
      this.showLine(this.queue[this.currentIndex]);
    } else {
      this.close();
    }
  }

  close() {
    this.box.classList.add('hidden');
    this.queue = [];

    // Mostra a nota educativa associada à cena se houver
    if (this.pendingEduNote) {
      this.showEducationalNote(this.pendingEduNote);
      this.pendingEduNote = null;
    }

    if (this.onComplete) {
      const cb = this.onComplete;
      this.onComplete = null;
      cb();
    }
  }

  showEducationalNote(text) {
    if (!this.eduCard || !this.eduContent) return;
    this.eduContent.textContent = text;
    this.eduCard.classList.remove('hidden');
    Sound.playFanfare();
  }

  isActive() {
    return !this.box.classList.contains('hidden');
  }
}

export const Dialogue = new DialogueSystem();