(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class ElementLock {
    constructor(config) {
      this.id = config.id;
      this.name = config.name;
      this.x = config.x;
      this.y = config.y;
      this.targetAlignment = config.targetAlignment;
      this.targetDispersion = config.targetDispersion;
      this.targetWavelength = config.targetWavelength;
      this.toleranceAlign = config.toleranceAlign || 6;
      this.toleranceDisp = config.toleranceDisp || 6;
      this.locked = false;
      this.accuracy = 0;
      this.pulse = 0;
    }

    evaluate(spectroscope) {
      if (this.locked) {
        this.accuracy = 100;
        return 100;
      }

      const alignDiff = Math.abs(spectroscope.alignment - this.targetAlignment);
      const dispDiff = Math.abs(spectroscope.dispersion - this.targetDispersion);
      const waveMatch = spectroscope.wavelengthIndex === this.targetWavelength ? 1 : 0;

      const alignScore = Math.max(0, 1 - alignDiff / 30);
      const dispScore = Math.max(0, 1 - dispDiff / 25);

      const raw = (alignScore * 0.45 + dispScore * 0.35 + waveMatch * 0.2) * 100;
      this.accuracy = Math.round(raw);
      return this.accuracy;
    }

    isMatchValid(spectroscope) {
      const alignOk = Math.abs(spectroscope.alignment - this.targetAlignment) <= this.toleranceAlign;
      const dispOk = Math.abs(spectroscope.dispersion - this.targetDispersion) <= this.toleranceDisp;
      const waveOk = spectroscope.wavelengthIndex === this.targetWavelength;
      return alignOk && dispOk && waveOk;
    }

    update(dt) {
      this.pulse += dt * 3;
    }

    render(ctx, width, height, isSelected, visibility) {
      const px = this.x * width;
      const py = this.y * height;
      const band = GS.Spectrum.getBand(this.targetWavelength);
      const alpha = Math.max(0.18, visibility);

      ctx.save();
      ctx.globalAlpha = alpha;

      // Outer crystal ring
      const radius = isSelected ? 30 + Math.sin(this.pulse) * 2.5 : 24;
      ctx.strokeStyle = this.locked ? '#4dffb8' : (isSelected ? band.color : '#8de8ff');
      ctx.lineWidth = isSelected ? 3.5 : 2;
      ctx.shadowColor = this.locked ? '#4dffb8' : band.color;
      ctx.shadowBlur = this.locked ? 22 : (isSelected ? 14 : 6);

      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        const vx = px + Math.cos(a) * radius;
        const vy = py + Math.sin(a) * radius;
        if (i === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.stroke();

      // Inner absorption core
      ctx.fillStyle = this.locked ? 'rgba(77, 255, 184, 0.35)' : 'rgba(10, 36, 62, 0.85)';
      ctx.fill();

      // Absorption bar indicator
      ctx.fillStyle = band.color;
      ctx.fillRect(px - 12, py - 4, 24, 8);

      // Label
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#eef9ff';
      ctx.font = '600 12px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(this.locked ? `${this.name} [LOCKED]` : this.name, px, py + radius + 18);

      ctx.restore();
    }
  }

  GS.ElementLock = ElementLock;
})(window);
