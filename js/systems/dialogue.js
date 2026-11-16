/**
 * Sistema de Diálogo e Escolhas Narrativas
 * Fielmente desenhado conforme as Imagens 3 e 4
 */
import { Sound } from '../core/sound.js';
import { Input } from '../core/input.js';

class DialogueSystem {
  constructor() {
    this.box = document.getElementById('dialogue-box');
    this.speakerName = document.getElementById('speaker-name');
    this.speakerSymbol = document.getElementById('speaker-symbol');
    this.sourceBadge = document.getElementById('source-badge');
    this.dialogueText = document.getElementById('dialogue-text');
    this.choicesContainer = document.getElementById('dialogue-choices');
    this.skipPrompt = document.getElementById('skip-prompt');

    this.eduCard = document.getElementById('educational-card');
    this.eduContent = document.getElementById('edu-content');
    this.eduClose = document.getElementById('edu-close');

    this.queue = [];
    this.currentIndex = 0;
    this.currentText = '';
    this.displayedChars = 0;
    this.typeSpeed = 0.02;
    this.typeTimer = 0;
    this.isTyping = false;
    this.onComplete = null;
    this.pendingEduNote = null;
    this.hasActiveChoices = false;

    this.initEvents();
  }

  initEvents() {
    if (this.box) {
      this.box.addEventListener('click', () => {
        if (!this.hasActiveChoices) this.advance();
      });
    }
    if (this.skipPrompt) {
      this.skipPrompt.addEventListener('click', () => this.skipAll());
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
    if (this.skipPrompt) this.skipPrompt.classList.remove('hidden');
    this.showLine(this.queue[0]);
  }

  showLine(line) {
    this.speakerName.textContent = line.speaker;
    this.currentText = line.text;
    this.displayedChars = 0;
    this.dialogueText.textContent = '';
    this.isTyping = true;
    this.typeTimer = 0;
    this.hasActiveChoices = false;

    // Configura o selo de fidelidade [D] / [A] / [I]
    this.updateSourceBadge(line.tag || 'D');

    // Prepara escolhas se existirem na linha (Imagem 4)
    if (this.choicesContainer) {
      this.choicesContainer.innerHTML = '';
      if (line.choices && line.choices.length > 0) {
        this.choicesContainer.classList.remove('hidden');
        this.hasActiveChoices = true;
        line.choices.forEach(ch => {
          const btn = document.createElement('button');
          btn.className = 'dialogue-choice-item';
          btn.textContent = `> ${ch.text}`;
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            Sound.playInteract();
            if (ch.onSelect) ch.onSelect();
            this.advance();
          });
          this.choicesContainer.appendChild(btn);
        });
      } else {
        this.choicesContainer.classList.add('hidden');
      }
    }
  }

  updateSourceBadge(tag) {
    this.sourceBadge.className = 'source-badge';
    if (tag === 'D') {
      this.sourceBadge.classList.add('badge-d');
      this.sourceBadge.textContent = '[D] Documentado na Fonte';
      this.sourceBadge.title = 'Fato ou fala preservado no Papiro Chester Beatty I';
    } else if (tag === 'A') {
      this.sourceBadge.classList.add('badge-a');
      this.sourceBadge.textContent = '[A] Adaptação';
      this.sourceBadge.title = 'Adaptação realizada para tornar a cena jogável';
    } else if (tag === 'I') {
      this.sourceBadge.classList.add('badge-i');
      this.sourceBadge.textContent = '[I] Inferência';
      this.sourceBadge.title = 'Interpretação acadêmica onde as fontes divergem';
    }
  }

  update(dt) {
    if (this.isTyping) {
      this.typeTimer += dt;
      if (this.typeTimer >= this.typeSpeed) {
        this.typeTimer = 0;
        this.displayedChars++;
        this.dialogueText.textContent = this.currentText.slice(0, this.displayedChars);

        if (this.displayedChars % 3 === 0) {
          Sound.playTextBlip();
        }

        if (this.displayedChars >= this.currentText.length) {
          this.isTyping = false;
        }
      }
    }

    if (Input.isActionJustPressed('INTERACT') && this.isActive() && !this.hasActiveChoices) {
      this.advance();
    }
  }

  advance() {
    if (this.isTyping) {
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

  skipAll() {
    Sound.playInteract();
    this.close();
  }

  close() {
    this.box.classList.add('hidden');
    if (this.skipPrompt) this.skipPrompt.classList.add('hidden');
    this.queue = [];
    this.hasActiveChoices = false;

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