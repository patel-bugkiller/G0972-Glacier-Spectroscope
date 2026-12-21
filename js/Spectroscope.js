(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class Spectroscope {
    constructor(x = 0.22, y = 0.56) {
      this.x = x;
      this.y = y;
      this.alignment = 0; // degrees (-45 to +45)
      this.dispersion = 25; // degrees (8 to 55)
      this.wavelengthIndex = 1;
      this.active = true;
    }

    adjustAlignment(delta) {
      this.alignment = Math.max(-45, Math.min(45, this.alignment + delta));
    }

    adjustDispersion(delta) {
      this.dispersion = Math.max(8, Math.min(55, this.dispersion + delta));
    }

    cycleWavelength(dir) {
      const count = GS.Spectrum.getBands().length;
      this.wavelengthIndex = (this.wavelengthIndex + dir + count) % count;
    }

    render(ctx, width, height) {
      const px = this.x * width;
      const py = this.y * height;
      const band = GS.Spectrum.getBand(this.wavelengthIndex);

      ctx.save();
      ctx.translate(px, py);

      // Base ice-mount pedestal
      ctx.fillStyle = '#123d63';
      ctx.strokeStyle = '#6ee7ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-26, 22);
      ctx.lineTo(26, 22);
      ctx.lineTo(16, 4);
      ctx.lineTo(-16, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rotating prism housing
      ctx.rotate((this.alignment * Math.PI) / 180);
      ctx.fillStyle = 'rgba(77, 240, 255, 0.22)';
      ctx.strokeStyle = band.color;
      ctx.lineWidth = 2.5;
      ctx.shadowColor = band.color;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(-14, -14);
      ctx.lineTo(20, 0);
      ctx.lineTo(-14, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }
  }

  GS.Spectroscope = Spectroscope;
})(window);
