(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class Game {
    constructor(canvas) {
      this.canvas = canvas;
      this.state = GS.GameState.MENU;
      this.input = new GS.Input(canvas);
      this.camera = new GS.Camera(canvas.width, canvas.height);
      this.audio = new GS.AudioManager();
      this.particles = new GS.ParticleSystem();
      this.world = new GS.World();
      this.player = new GS.Player();
      this.spectroscope = new GS.Spectroscope();
      this.levelManager = new GS.LevelManager();
      this.renderer = new GS.Renderer(canvas);
      this.hud = new GS.HUD();
      this.ui = new GS.UI(this);

      this.currentLevelConfig = null;
      this.locks = [];
      this.activeLockIndex = 0;
      this.fog = new GS.Fog(0.1, 10);
      this.cornices = [];
      this.score = 0;
      this.timeRemaining = 0;
      this.tutorialStep = 0;

      this.lastTime = 0;
      this._handleResize();
      window.addEventListener('resize', () => this._handleResize());
      this.particles.initSnow(this.canvas.width, this.canvas.height, 85);
      this.setState(GS.GameState.MENU);
    }

    _handleResize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
      this.camera.resize(this.canvas.width, this.canvas.height);
    }

    setState(newState) {
      this.state = newState;
      this.ui.updateScreens(newState);
    }

    startLevel(index) {
      this.levelManager.currentIndex = index;
      const cfg = this.levelManager.getLevelConfig(index);
      this.currentLevelConfig = cfg;

      if (index === 0) {
        this.score = 0;
      }

      this.world.bridgeActive = false;
      this.spectroscope = new GS.Spectroscope();
      this.locks = cfg.locks.map((l) => new GS.ElementLock(l));
      this.activeLockIndex = 0;
      this.fog = new GS.Fog(cfg.fogIntensity, cfg.fogSpeed);
      this.cornices = cfg.cornices.map((c) => {
        const sc = new GS.SnowCornice(c.x, c.y, c.rangeY, c.speed);
        sc.active = c.initiallyActive;
        return sc;
      });

      this.timeRemaining = cfg.timeLimit;
      this.tutorialStep = 0;
      this.hud.setBanner(cfg.tutorialSteps[0] || '');
      this.setState(GS.GameState.PLAYING);
    }

    restartLevel() {
      this.startLevel(this.levelManager.currentIndex);
    }

    nextLevel() {
      if (this.levelManager.hasNextLevel()) {
        this.startLevel(this.levelManager.currentIndex + 1);
      } else {
        this.ui.showGameComplete(this.score);
        this.setState(GS.GameState.GAME_COMPLETE);
      }
    }

    togglePause() {
      if (this.state === GS.GameState.PLAYING) {
        this.setState(GS.GameState.PAUSED);
      } else if (this.state === GS.GameState.PAUSED) {
        this.setState(GS.GameState.PLAYING);
      }
    }

    getActiveLock() {
      return this.locks[this.activeLockIndex] || null;
    }

    nudgeAlignment(delta) {
      if (this.state !== GS.GameState.PLAYING) return;
      this.spectroscope.adjustAlignment(delta);
      this.audio.playAdjust();
    }

    nudgeDispersion(delta) {
      if (this.state !== GS.GameState.PLAYING) return;
      this.spectroscope.adjustDispersion(delta);
      this.audio.playAdjust();
    }

    cycleWavelength(dir) {
      if (this.state !== GS.GameState.PLAYING) return;
      this.spectroscope.cycleWavelength(dir);
      this.audio.playAdjust();
    }

    switchTarget() {
      if (this.state !== GS.GameState.PLAYING || this.locks.length <= 1) return;
      this.activeLockIndex = (this.activeLockIndex + 1) % this.locks.length;
      this.audio.playAdjust();
    }

    attemptLock() {
      if (this.state !== GS.GameState.PLAYING) return;
      const lock = this.getActiveLock();
      if (!lock || lock.locked) return;

      this.audio.playActivate();

      // Check if a snow cornice is blocking the beam path
      const sx = this.spectroscope.x * this.canvas.width;
      const sy = this.spectroscope.y * this.canvas.height;
      const lx = lock.x * this.canvas.width;
      const ly = lock.y * this.canvas.height;

      const blocked = this.cornices.some(
        (c) => c.active && GS.Collision.segmentIntersectsRect(sx, sy, lx, ly, c.getBounds(this.canvas.width, this.canvas.height))
      );

      if (blocked) {
        this.audio.playMismatch();
        this.camera.shake(6, 0.25);
        this.hud.setBanner('Beam obstructed by shearing snow cornice! Wait for a clear path.');
        return;
      }

      if (lock.isMatchValid(this.spectroscope)) {
        lock.locked = true;
        this.score += 500;
        this.audio.playMatch();
        this.particles.emitBurst(lx, ly, '#4dffb8', 28, 140);

        // Activate cornices in Level 1 after first lock or progress
        if (this.locks.every((l) => l.locked)) {
          this.world.bridgeActive = true;
          const bonus = this.currentLevelConfig.timeLimit > 0 ? Math.round(this.timeRemaining * 10) : 250;
          this.score += bonus;
          this.audio.playVictory();
          this.particles.emitBurst(this.canvas.width * 0.5, this.canvas.height * 0.55, '#4df0ff', 40, 170);

          if (this.levelManager.hasNextLevel()) {
            this.ui.showLevelComplete(this.score, bonus);
            this.setState(GS.GameState.LEVEL_COMPLETE);
          } else {
            this.ui.showGameComplete(this.score);
            this.setState(GS.GameState.GAME_COMPLETE);
          }
        } else {
          this.hud.setBanner(`${lock.name} harmonized! Press TAB to switch to the remaining target.`);
          this.switchTarget();
        }
      } else {
        this.audio.playMismatch();
        this.camera.shake(4, 0.18);
        this.hud.setBanner('Spectral mismatch! Adjust alignment, dispersion, or wavelength.');
      }
    }

    _handleGameplayInput(dt) {
      if (this.input.wasPressed('Escape')) {
        this.togglePause();
        return;
      }
      if (this.input.wasPressed('KeyR')) {
        this.restartLevel();
        return;
      }

      if (this.state !== GS.GameState.PLAYING) return;

      const alignSpeed = 28 * dt;
      const dispSpeed = 24 * dt;

      if (this.input.isDown('KeyA') || this.input.isDown('ArrowLeft')) {
        this.spectroscope.adjustAlignment(-alignSpeed);
      }
      if (this.input.isDown('KeyD') || this.input.isDown('ArrowRight')) {
        this.spectroscope.adjustAlignment(alignSpeed);
      }
      if (this.input.isDown('KeyW') || this.input.isDown('ArrowUp')) {
        this.spectroscope.adjustDispersion(dispSpeed);
      }
      if (this.input.isDown('KeyS') || this.input.isDown('ArrowDown')) {
        this.spectroscope.adjustDispersion(-dispSpeed);
      }

      if (this.input.wasPressed('KeyQ')) this.cycleWavelength(-1);
      if (this.input.wasPressed('KeyE')) this.cycleWavelength(1);
      if (this.input.wasPressed('Tab')) this.switchTarget();
      if (this.input.wasPressed('Space')) this.attemptLock();

      // Mouse drag on canvas adjusts alignment/dispersion
      if (this.input.mouse.down) {
        this.spectroscope.adjustAlignment(this.input.mouse.dx * 0.18);
        this.spectroscope.adjustDispersion(-this.input.mouse.dy * 0.18);
      }

      // Click on target lock to select it
      if (this.input.mouse.clicked) {
        this.locks.forEach((lock, idx) => {
          const lx = lock.x * this.canvas.width;
          const ly = lock.y * this.canvas.height;
          if (GS.Collision.pointInCircle(this.input.mouse.x, this.input.mouse.y, lx, ly, 36)) {
            this.activeLockIndex = idx;
          }
        });
      }
    }

    update(dt) {
      this._handleGameplayInput(dt);
      this.camera.update(dt);
      this.particles.update(dt, this.canvas.width, this.canvas.height);

      if (this.state !== GS.GameState.PLAYING) {
        this.input.endFrame();
        return;
      }

      // Timer
      if (this.currentLevelConfig.timeLimit > 0) {
        this.timeRemaining -= dt;
        if (this.timeRemaining <= 0) {
          this.timeRemaining = 0;
          this.audio.playFail();
          this.ui.showGameOver('Mission timer expired before all elemental locks were harmonized.');
          this.setState(GS.GameState.GAME_OVER);
          this.input.endFrame();
          return;
        }
      }

      // Fog & Cornices
      this.fog.update(dt);
      this.cornices.forEach((c) => c.update(dt));

      // Evaluate locks & tutorial progression
      this.locks.forEach((lock) => {
        lock.update(dt);
        lock.evaluate(this.spectroscope);
      });

      if (this.currentLevelConfig.id === 1 && this.tutorialStep < 2) {
        const lock = this.getActiveLock();
        if (this.tutorialStep === 0 && Math.abs(this.spectroscope.alignment - lock.targetAlignment) < 10) {
          this.tutorialStep = 1;
          this.hud.setBanner(this.currentLevelConfig.tutorialSteps[1]);
        } else if (this.tutorialStep === 1 && lock.accuracy >= 85) {
          this.tutorialStep = 2;
          this.hud.setBanner(this.currentLevelConfig.tutorialSteps[2]);
          if (this.cornices[0]) this.cornices[0].active = true;
        }
      }

      this.hud.update(this);
      this.input.endFrame();
    }

    start() {
      const loop = (timestamp) => {
        const dt = Math.min(0.05, (timestamp - this.lastTime) / 1000 || 0.016);
        this.lastTime = timestamp;
        this.update(dt);
        this.renderer.render(this);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  GS.Game = Game;
})(window);
