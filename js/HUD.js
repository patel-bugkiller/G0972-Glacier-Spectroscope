(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class HUD {
    constructor() {
      this.overlay = document.getElementById('hud-overlay');
      this.levelEl = document.getElementById('hud-level');
      this.scoreEl = document.getElementById('hud-score');
      this.locksEl = document.getElementById('hud-locks');
      this.timerEl = document.getElementById('hud-timer');
      this.visEl = document.getElementById('hud-visibility');
      this.banner = document.getElementById('hud-banner');
      this.bannerText = document.getElementById('hud-banner-text');

      this.targetNameEl = document.getElementById('hud-target-name');
      this.alignEl = document.getElementById('hud-alignment');
      this.dispEl = document.getElementById('hud-dispersion');
      this.waveEl = document.getElementById('hud-wavelength');
      this.accEl = document.getElementById('hud-accuracy');
      this.switchBtn = document.getElementById('ctrl-switch-target');
    }

    show(visible) {
      this.overlay.classList.toggle('hidden', !visible);
    }

    setBanner(text) {
      if (!text) {
        this.banner.classList.add('hidden');
      } else {
        this.bannerText.textContent = text;
        this.banner.classList.remove('hidden');
      }
    }

    update(game) {
      const cfg = game.currentLevelConfig;
      if (!cfg) return;

      this.levelEl.textContent = `LEVEL ${cfg.id}`;
      this.scoreEl.textContent = `SCORE: ${game.score}`;

      const lockedCount = game.locks.filter((l) => l.locked).length;
      this.locksEl.textContent = `LOCKS: ${lockedCount} / ${game.locks.length}`;

      if (cfg.timeLimit > 0) {
        this.timerEl.classList.remove('hidden');
        this.timerEl.textContent = `TIME: ${Math.max(0, Math.ceil(game.timeRemaining))}s`;
      } else {
        this.timerEl.classList.add('hidden');
      }

      this.visEl.textContent = `VISIBILITY: ${Math.round(game.fog.visibility * 100)}%`;

      const lock = game.getActiveLock();
      const band = GS.Spectrum.getBand(game.spectroscope.wavelengthIndex);

      if (lock) {
        this.targetNameEl.textContent = lock.name;
        this.accEl.textContent = `${lock.accuracy}%`;
        this.accEl.style.color = lock.accuracy >= 85 ? '#4dffb8' : '#eef9ff';
      }

      this.alignEl.textContent = `${game.spectroscope.alignment.toFixed(1)}°`;
      this.dispEl.textContent = `${game.spectroscope.dispersion.toFixed(1)}°`;
      this.waveEl.textContent = `${band.nm} nm (${band.name})`;
      this.waveEl.style.color = band.color;

      this.switchBtn.classList.toggle('hidden', game.locks.length <= 1);
    }
  }

  GS.HUD = HUD;
})(window);
