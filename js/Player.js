(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class Player {
    constructor(x = 0.16, y = 0.57) {
      this.x = x;
      this.y = y;
    }

    render(ctx, width, height) {
      const px = this.x * width;
      const py = this.y * height;

      ctx.save();
      // Parka / explorer silhouette
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(px, py - 14, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.roundRect(px - 8, py - 6, 16, 20, 5);
      ctx.fill();
      ctx.restore();
    }
  }

  GS.Player = Player;
})(window);
