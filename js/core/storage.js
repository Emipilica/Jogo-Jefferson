/**
 * Gerenciador de Armazenamento Local (Save/Load)
 */
class StorageManager {
  constructor() {
    this.STORAGE_KEY = 'ENNEAD_GAME_SAVE_V1';
    this.defaultData = {
      currentAct: 1,
      currentScene: 1,
      unlockedCodex: ['atum', 're', 'horus', 'seth', 'isis', 'heliopolis'],
      audioMuted: false,
      completedActs: []
    };
  }

  load() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (!data) return { ...this.defaultData };
      return { ...this.defaultData, ...JSON.parse(data) };
    } catch (_) {
      return { ...this.defaultData };
    }
  }

  save(data) {
    try {
      const current = this.load();
      const updated = { ...current, ...data };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
      return true;
    } catch (_) {
      return false;
    }
  }

  unlockCodexEntry(entryId) {
    const data = this.load();
    if (!data.unlockedCodex.includes(entryId)) {
      data.unlockedCodex.push(entryId);
      this.save(data);
      return true; // Acabou de desbloquear
    }
    return false;
  }
}

export const Storage = new StorageManager();