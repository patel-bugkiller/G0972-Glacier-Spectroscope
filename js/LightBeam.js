(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class LightBeam {
    static render(ctx, spectroscope, targetLock, width, height) {
      const sx = spectroscope.x * width;
      const sy = spectroscope.y * height;
      const tx = targetLock.x * width;
      const ty = targetLock.y * height;

      const rad = (spectroscope.alignment * Math.PI) / 180;
      const beamLength = Math.hypot(tx - sx, ty - sy) * 1.05;
      const bands = GS.Spectrum.getBands();
      const dispRad = (spectroscope.dispersion * Math.PI) / 180;

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Incoming alpine sunlight beam from upper-left
      const inGrad = ctx.createLinearGradient(sx - 180, sy - 110, sx, sy);
      inGrad.addColorStop(0, 'rgba(220, 248, 255, 0.05)');
      inGrad.addColorStop(1, 'rgba(220, 248, 255, 0.72)');
      ctx.strokeStyle = inGrad;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(sx - 180, sy - 110);
      ctx.lineTo(sx, sy);
      ctx.stroke();

      // Dispersed spectral bands
      bands.forEach((band, idx) => {
        const norm = (idx - (bands.length - 1) / 2) / ((bands.length - 1) / 2);
        const angle = rad + norm * dispRad * 0.45;
        const ex = sx + Math.cos(angle) * beamLength;
        const ey = sy + Math.sin(angle) * beamLength;

        const isSelected = idx === spectroscope.wavelengthIndex;
        ctx.strokeStyle = band.color;
        ctx.globalAlpha = spectroscope.active ? (isSelected ? 0.92 : 0.35) : (isSelected ? 0.48 : 0.16);
        ctx.lineWidth = isSelected ? (spectroscope.active ? 7 : 4) : 2.2;
        ctx.shadowColor = band.color;
        ctx.shadowBlur = isSelected ? 16 : 6;

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      });

      ctx.restore();
    }
  }

  GS.LightBeam = LightBeam;
})(window);
