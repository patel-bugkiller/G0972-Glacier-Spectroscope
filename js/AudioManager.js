(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class AudioManager {
    constructor() {
      this.muted = false;
      this.ctx = null;
      this._initContext();
    }

    _initContext() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      } catch (e) {
        this.ctx = null;
      }
    }

    _resume() {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    toggleMute() {
      this.muted = !this.muted;
      return this.muted;
    }

    playTone(freq, duration = 0.12, type = 'sine', volume = 0.12) {
      if (this.muted || !this.ctx) return;
      try {
        this._resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(volume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
      } catch (e) {
        // Ignore audio errors
      }
    }

    playAdjust() {
      this.playTone(420, 0.04, 'triangle', 0.05);
    }

    playActivate() {
      this.playTone(540, 0.14, 'sine', 0.12);
      setTimeout(() => this.playTone(720, 0.16, 'sine', 0.1), 60);
    }

    playMatch() {
      this.playTone(523.25, 0.14, 'sine', 0.14);
      setTimeout(() => this.playTone(659.25, 0.14, 'sine', 0.14), 80);
      setTimeout(() => this.playTone(783.99, 0.24, 'sine', 0.14), 160);
    }

    playMismatch() {
      this.playTone(210, 0.18, 'sawtooth', 0.08);
    }

    playVictory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        setTimeout(() => this.playTone(n, 0.26, 'sine', 0.15), idx * 110);
      });
    }

    playFail() {
      this.playTone(260, 0.22, 'sawtooth', 0.1);
      setTimeout(() => this.playTone(175, 0.35, 'sawtooth', 0.1), 160);
    }
  }

  GS.AudioManager = AudioManager;
})(window);
