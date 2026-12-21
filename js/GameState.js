(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  GS.GameState = {
    MENU: 'MENU',
    INSTRUCTIONS: 'INSTRUCTIONS',
    LEVEL_SELECT: 'LEVEL_SELECT',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    LEVEL_COMPLETE: 'LEVEL_COMPLETE',
    GAME_OVER: 'GAME_OVER',
    GAME_COMPLETE: 'GAME_COMPLETE'
  };
})(window);
