(function (global) {
  window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('game-canvas');
    const game = new global.GlacierGame.Game(canvas);
    game.start();
  });
})(window);
