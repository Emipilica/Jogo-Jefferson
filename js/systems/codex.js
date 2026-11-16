/**
 * Sistema do Codex Mitológico e Enciclopédia Histórica
 */
import { CODEX_DATA } from '../data/codexData.js';
import { Storage } from '../core/storage.js';
import { Sound } from '../core/sound.js';
import { Input } from '../core/input.js';

class CodexSystem {
  constructor() {
    this.modal = document.getElementById('codex-modal');
    this.btnOpen = document.getElementById('btn-codex');
    this.btnClose = document.getElementById('codex-close');
    this.listEl = document.getElementById('codex-entry-list');
    this.detailEl = document.getElementById('codex-detail');
    this.searchInput = document.getElementById('codex-search');
    this.catButtons = document.querySelectorAll('.cat-btn');

    this.activeCategory = 'all';
    this.searchQuery = '';
    this.selectedEntryId = null;

    this.initEvents();
  }

  initEvents() {
    if (this.btnOpen) {
      this.btnOpen.addEventListener('click', () => this.open());
    }
    if (this.btnClose) {
      this.btnClose.addEventListener('click', () => this.close());
    }

    // Filtros de categoria
    this.catButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.catButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeCategory = btn.dataset.cat;
        this.renderList();
      });
    });

    // Busca em tempo real
    if (this.searchInput) {
      this.searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderList();
      });
    }
  }

  update() {
    // Tecla de atalho 'C' para abrir/fechar o Codex
    if (Input.isActionJustPressed('CODEX')) {
      if (this.isOpen()) {
        this.close();
      } else {
        this.open();
      }
    }
    // Fechar com ESC se aberto
    if (Input.isActionJustPressed('MENU') && this.isOpen()) {
      this.close();
    }
  }

  open() {
    this.modal.classList.remove('hidden');
    Sound.playInteract();
    this.renderList();
    if (!this.selectedEntryId && CODEX_DATA.length > 0) {
      this.selectEntry(CODEX_DATA[0].id);
    }
  }

  close() {
    this.modal.classList.add('hidden');
    Sound.playInteract();
  }

  isOpen() {
    return !this.modal.classList.contains('hidden');
  }

  renderList() {
    this.listEl.innerHTML = '';
    const unlocked = Storage.load().unlockedCodex;

    const filtered = CODEX_DATA.filter(entry => {
      const matchCat = this.activeCategory === 'all' || entry.category === this.activeCategory;
      const matchSearch = entry.name.toLowerCase().includes(this.searchQuery) ||
                          entry.subtitle.toLowerCase().includes(this.searchQuery);
      return matchCat && matchSearch;
    });

    filtered.forEach(entry => {
      const isUnlocked = unlocked.includes(entry.id);
      const li = document.createElement('li');
      li.className = `codex-entry-item ${this.selectedEntryId === entry.id ? 'active' : ''}`;

      li.innerHTML = `
        <span class="entry-icon">${isUnlocked ? entry.icon : '🔒'}</span>
        <span class="entry-name">${isUnlocked ? entry.name : 'Registro Oculto'}</span>
      `;

      li.addEventListener('click', () => {
        if (isUnlocked) {
          this.selectEntry(entry.id);
        }
      });

      this.listEl.appendChild(li);
    });
  }

  selectEntry(id) {
    this.selectedEntryId = id;
    const entry = CODEX_DATA.find(e => e.id === id);
    if (!entry) return;

    Sound.playInteract();
    this.renderList(); // Atualiza classe 'active'

    this.detailEl.innerHTML = `
      <div class="entry-header">
        <h3 class="entry-detail-title">${entry.icon} ${entry.name}</h3>
        <p class="entry-detail-subtitle">${entry.subtitle}</p>
      </div>

      <div class="entry-section">
        <h4>Quem é / Significado Histórico</h4>
        <p>${entry.who}</p>
      </div>

      ${entry.family ? `
        <div class="entry-section">
          <h4>Relações Familiares & Genealogia</h4>
          <p>${entry.family}</p>
        </div>
      ` : ''}

      ${entry.contendas ? `
        <div class="entry-section">
          <h4>Papel nas Contendas de Hórus e Seth</h4>
          <p>${entry.contendas}</p>
        </div>
      ` : ''}

      <div class="entry-section">
        <h4>Fontes Antigas e Museológicas</h4>
        <p><em>${entry.sources}</em></p>
      </div>
    `;
  }
}

export const Codex = new CodexSystem();