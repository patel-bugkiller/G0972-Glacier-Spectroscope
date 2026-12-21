(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class Renderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
    }

    render(game) {
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;

      ctx.save();
      ctx.clearRect(0, 0, w, h);
      ctx.translate(game.camera.offsetX, game.camera.offsetY);

      game.world.render(ctx, w, h);
      game.player.render(ctx, w, h);
      game.spectroscope.render(ctx, w, h);

      const activeLock = game.getActiveLock();
      if (activeLock) {
        GS.LightBeam.render(ctx, game.spectroscope, activeLock, w, h);
      }

      game.locks.forEach((lock, idx) => {
        lock.render(ctx, w, h, idx === game.activeLockIndex, game.fog.visibility);
      });

      game.cornices.forEach((c) => c.render(ctx, w, h));
      game.fog.render(ctx, w, h);
      game.particles.render(ctx);

      ctx.restore();
    }
  }

  GS.Renderer = Renderer;
})(window);
