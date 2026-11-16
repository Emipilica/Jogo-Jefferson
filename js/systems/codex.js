/**
 * Sistema do Codex de Deuses (Fiel à Imagem 4)
 * Controla navegação em 3 colunas, abas temáticas e notificações de desbloqueio.
 */
import { CODEX_DATA } from '../data/codexData.js';
import { Storage } from '../core/storage.js';
import { Sound } from '../core/sound.js';
import { Input } from '../core/input.js';

class CodexSystem {
  constructor() {
    this.modal = document.getElementById('codex-modal');
    this.btnClose = document.getElementById('codex-close');
    this.godsListUl = document.getElementById('codex-gods-ul');

    // Coluna 2 (Perfil e Metadados)
    this.profileAvatar = document.getElementById('profile-big-avatar');
    this.profileName = document.getElementById('profile-name');
    this.profileTitle = document.getElementById('profile-title');
    this.metaTradition = document.getElementById('meta-tradition');
    this.metaSource = document.getElementById('meta-source');
    this.metaPeriod = document.getElementById('meta-period');

    // Coluna 3 (Abas e Conteúdo)
    this.tabButtons = document.querySelectorAll('.dtab-btn');
    this.tabContentArea = document.getElementById('tab-content-area');

    // Card de Notificação de Desbloqueio (Topo Direito da Imagem 4)
    this.unlockCard = document.getElementById('unlock-card');
    this.unlockIcon = document.getElementById('unlock-icon');
    this.unlockName = document.getElementById('unlock-name');
    this.unlockSubtitle = document.getElementById('unlock-subtitle');

    this.selectedGodId = 'thoth';
    this.activeTab = 'sobre'; // 'sobre', 'papel', 'iconografia', 'curiosidades'

    this.initEvents();
  }

  initEvents() {
    if (this.btnClose) {
      this.btnClose.addEventListener('click', () => this.close());
    }

    // Botão Voltar [A]
    const backBtn = document.querySelector('.back-hint-btn');
    if (backBtn) {
      backBtn.addEventListener('click', () => this.close());
    }

    // Alternância de Abas na Coluna 3
    this.tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeTab = btn.dataset.tab;
        this.renderTabContent();
        Sound.playInteract();
      });
    });

    // Clique na notificação de desbloqueio abre direto o deus no codex
    if (this.unlockCard) {
      this.unlockCard.addEventListener('click', () => {
        this.unlockCard.classList.add('hidden');
        this.open(this.pendingUnlockedGodId || 'thoth');
      });
    }
  }

  update() {
    if (Input.isActionJustPressed('CODEX')) {
      if (this.isOpen()) {
        this.close();
      } else {
        this.open();
      }
    }
    if (Input.isActionJustPressed('MENU') && this.isOpen()) {
      this.close();
    }
  }

  open(godId = null) {
    this.modal.classList.remove('hidden');
    Sound.playInteract();
    this.renderGodsList();
    this.selectGod(godId || this.selectedGodId || 'thoth');
  }

  close() {
    this.modal.classList.add('hidden');
    Sound.playInteract();
  }

  isOpen() {
    return !this.modal.classList.contains('hidden');
  }

  // Notificação com diamante de "NOVO PERSONAGEM DESBLOQUEADO" (Imagem 4)
  showUnlockNotification(godId) {
    const god = CODEX_DATA.find(g => g.id === godId);
    if (!god) return;

    this.pendingUnlockedGodId = godId;
    if (this.unlockIcon) this.unlockIcon.textContent = god.icon;
    if (this.unlockName) this.unlockName.textContent = god.name;
    if (this.unlockSubtitle) this.unlockSubtitle.textContent = god.title;

    if (this.unlockCard) {
      this.unlockCard.classList.remove('hidden');
      Sound.playFanfare();
      setTimeout(() => {
        this.unlockCard.classList.add('hidden');
      }, 7000);
    }
  }

  renderGodsList() {
    if (!this.godsListUl) return;
    this.godsListUl.innerHTML = '';
    const unlocked = Storage.load().unlockedCodex;

    CODEX_DATA.forEach(god => {
      const isUnlocked = unlocked.includes(god.id);
      const li = document.createElement('li');
      li.className = `god-nav-item ${this.selectedGodId === god.id ? 'active' : ''} ${!isUnlocked ? 'locked' : ''}`;

      li.innerHTML = `
        <span class="nav-god-icon">${isUnlocked ? god.icon : '🔒'}</span>
        <span class="nav-god-name">${isUnlocked ? god.name : 'BLOQUEADO'}</span>
      `;

      li.addEventListener('click', () => {
        if (isUnlocked) {
          this.selectGod(god.id);
        }
      });

      this.godsListUl.appendChild(li);
    });
  }

  selectGod(id) {
    this.selectedGodId = id;
    const god = CODEX_DATA.find(g => g.id === id);
    if (!god) return;

    // Atualiza seleção na lista da esquerda
    document.querySelectorAll('.god-nav-item').forEach(item => {
      item.classList.remove('active');
      if (item.textContent.includes(god.name)) {
        item.classList.add('active');
      }
    });

    // Coluna 2: Perfil e Metadados
    if (this.profileAvatar) this.profileAvatar.textContent = god.icon;
    if (this.profileName) this.profileName.textContent = god.name;
    if (this.profileTitle) this.profileTitle.textContent = god.title;
    if (this.metaTradition) this.metaTradition.textContent = god.tradition;
    if (this.metaSource) this.metaSource.textContent = god.source;
    if (this.metaPeriod) this.metaPeriod.textContent = god.period;

    // Coluna 3: Conteúdo da Aba Ativa
    this.renderTabContent();
  }

  renderTabContent() {
    const god = CODEX_DATA.find(g => g.id === this.selectedGodId);
    if (!god || !this.tabContentArea) return;

    let tabHTML = '';
    const textContent = god.tabs[this.activeTab] || god.tabs.sobre;

    tabHTML += `<p class="detail-bio-p">${textContent}</p>`;

    // Na aba "sobre", adiciona citação, atributos e relacionamentos (Imagem 4)
    if (this.activeTab === 'sobre') {
      if (god.quote) {
        tabHTML += `<div class="quote-box">${god.quote}</div>`;
      }

      if (god.attributes && god.attributes.length > 0) {
        tabHTML += `
          <div class="attributes-section">
            <h4>PRINCIPAIS ATRIBUTOS</h4>
            <div class="attributes-grid">
              ${god.attributes.map(a => `
                <div class="attr-card">
                  <div class="attr-icon">${a.icon}</div>
                  <div class="attr-label">${a.label}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      if (god.relationships && god.relationships.length > 0) {
        tabHTML += `
          <div class="relationships-section">
            <h4>RELACIONAMENTOS</h4>
            <ul class="relationships-list">
              ${god.relationships.map(r => `<li>${r}</li>`).join('')}
            </ul>
          </div>
        `;
      }
    }

    this.tabContentArea.innerHTML = tabHTML;
  }
}

export const Codex = new CodexSystem();