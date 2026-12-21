(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class LevelManager {
    constructor() {
      this.currentIndex = 0;
    }

    getLevelConfig(index) {
      return GS.Levels[index] || GS.Levels[0];
    }

    hasNextLevel() {
      return this.currentIndex + 1 < GS.Levels.length;
    }
  }

  GS.LevelManager = LevelManager;
})(window);
