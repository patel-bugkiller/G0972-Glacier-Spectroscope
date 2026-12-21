(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class Fog {
    constructor(intensity = 0.25, speed = 22) {
      this.intensity = intensity;
      this.speed = speed;
      this.offset = 0;
      this.visibility = 1.0;
    }

    update(dt, timeFactor = 1) {
      this.offset += this.speed * dt;
      const wave = 0.5 + 0.5 * Math.sin(this.offset * 0.015);
      this.visibility = Math.max(0.22, 1 - this.intensity * (0.45 + 0.55 * wave) * timeFactor);
    }

    render(ctx, width, height) {
      if (this.intensity <= 0.02) return;
      ctx.save();
      const fogAlpha = (1 - this.visibility) * 0.72;
      const grad = ctx.createLinearGradient(width * 0.35, 0, width, 0);
      grad.addColorStop(0, 'rgba(180, 226, 248, 0)');
      grad.addColorStop(0.5, `rgba(180, 226, 248, ${fogAlpha * 0.55})`);
      grad.addColorStop(1, `rgba(205, 238, 255, ${fogAlpha})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
  }

  GS.Fog = Fog;
})(window);
