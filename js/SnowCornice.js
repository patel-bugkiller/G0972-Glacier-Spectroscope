(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class SnowCornice {
    constructor(xNorm, yNorm, rangeY = 0.14, speed = 1.2, width = 54, height = 22) {
      this.xNorm = xNorm;
      this.baseYNorm = yNorm;
      this.yNorm = yNorm;
      this.rangeY = rangeY;
      this.speed = speed;
      this.width = width;
      this.height = height;
      this.phase = Math.random() * Math.PI * 2;
      this.active = true;
    }

    update(dt) {
      if (!this.active) return;
      this.phase += dt * this.speed;
      this.yNorm = this.baseYNorm + Math.sin(this.phase) * this.rangeY;
    }

    getBounds(canvasW, canvasH) {
      const cx = this.xNorm * canvasW;
      const cy = this.yNorm * canvasH;
      return {
        x: cx - this.width / 2,
        y: cy - this.height / 2,
        w: this.width,
        h: this.height
      };
    }

    render(ctx, canvasW, canvasH) {
      if (!this.active) return;
      const b = this.getBounds(canvasW, canvasH);
      ctx.save();
      ctx.fillStyle = '#d9f2ff';
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y + b.h * 0.4);
      ctx.lineTo(b.x + b.w * 0.25, b.y);
      ctx.lineTo(b.x + b.w * 0.85, b.y + 4);
      ctx.lineTo(b.x + b.w, b.y + b.h);
      ctx.lineTo(b.x + b.w * 0.15, b.y + b.h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  GS.SnowCornice = SnowCornice;
})(window);
