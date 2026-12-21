(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class UI {
    constructor(game) {
      this.game = game;
      this.screens = {
        MENU: document.getElementById('screen-menu'),
        LEVEL_SELECT: document.getElementById('screen-levels'),
        INSTRUCTIONS: document.getElementById('screen-instructions'),
        PAUSED: document.getElementById('screen-pause'),
        LEVEL_COMPLETE: document.getElementById('screen-level-complete'),
        GAME_OVER: document.getElementById('screen-game-over'),
        GAME_COMPLETE: document.getElementById('screen-game-complete')
      };

      this._bindButtons();
    }

    _bindButtons() {
      const g = this.game;

      document.getElementById('btn-start').onclick = () => g.startLevel(0);
      document.getElementById('btn-level-select').onclick = () => g.setState(GS.GameState.LEVEL_SELECT);
      document.getElementById('btn-instructions').onclick = () => g.setState(GS.GameState.INSTRUCTIONS);

      document.getElementById('btn-select-lvl1').onclick = () => g.startLevel(0);
      document.getElementById('btn-select-lvl2').onclick = () => g.startLevel(1);
      document.getElementById('btn-levels-back').onclick = () => g.setState(GS.GameState.MENU);
      document.getElementById('btn-instructions-back').onclick = () => g.setState(GS.GameState.MENU);

      document.getElementById('btn-pause').onclick = () => g.togglePause();
      document.getElementById('btn-resume').onclick = () => g.togglePause();
      document.getElementById('btn-restart-hud').onclick = () => g.restartLevel();
      document.getElementById('btn-restart-pause').onclick = () => g.restartLevel();
      document.getElementById('btn-quit-menu').onclick = () => g.setState(GS.GameState.MENU);

      document.getElementById('btn-mute').onclick = (e) => {
        const muted = g.audio.toggleMute();
        e.target.textContent = muted ? '🔇' : '🔊';
      };

      document.getElementById('btn-next-level').onclick = () => g.nextLevel();
      document.getElementById('btn-lc-replay').onclick = () => g.restartLevel();
      document.getElementById('btn-lc-menu').onclick = () => g.setState(GS.GameState.MENU);

      document.getElementById('btn-retry').onclick = () => g.restartLevel();
      document.getElementById('btn-go-menu').onclick = () => g.setState(GS.GameState.MENU);

      document.getElementById('btn-play-again').onclick = () => g.startLevel(0);
      document.getElementById('btn-gc-menu').onclick = () => g.setState(GS.GameState.MENU);

      // On-screen spectroscope controls
      document.getElementById('ctrl-align-left').onclick = () => g.nudgeAlignment(-2.5);
      document.getElementById('ctrl-align-right').onclick = () => g.nudgeAlignment(2.5);
      document.getElementById('ctrl-disp-down').onclick = () => g.nudgeDispersion(-2.5);
      document.getElementById('ctrl-disp-up').onclick = () => g.nudgeDispersion(2.5);
      document.getElementById('ctrl-wave-prev').onclick = () => g.cycleWavelength(-1);
      document.getElementById('ctrl-wave-next').onclick = () => g.cycleWavelength(1);
      document.getElementById('ctrl-switch-target').onclick = () => g.switchTarget();
      document.getElementById('ctrl-activate').onclick = () => g.attemptLock();
    }

    updateScreens(state) {
      Object.entries(this.screens).forEach(([key, el]) => {
        el.classList.toggle('hidden', key !== state);
      });
      this.game.hud.show(state === GS.GameState.PLAYING);
    }

    showLevelComplete(score, bonus) {
      document.getElementById('lc-score').textContent = score;
      document.getElementById('lc-bonus').textContent = bonus;
    }

    showGameOver(reason) {
      document.getElementById('go-reason').textContent = reason;
    }

    showGameComplete(score) {
      document.getElementById('gc-score').textContent = score;
    }
  }

  GS.UI = UI;
})(window);
