(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class World {
    constructor() {
      this.crevasseX = 0.48;
      this.bridgeActive = false;
    }

    render(ctx, width, height) {
      // Sky & distant alpine peaks
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#071b30');
      skyGrad.addColorStop(0.55, '#0e3556');
      skyGrad.addColorStop(1, '#082036');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Mountain silhouettes
      ctx.fillStyle = '#0d2c49';
      ctx.beginPath();
      ctx.moveTo(0, height * 0.55);
      ctx.lineTo(width * 0.18, height * 0.25);
      ctx.lineTo(width * 0.36, height * 0.48);
      ctx.lineTo(width * 0.58, height * 0.2);
      ctx.lineTo(width * 0.8, height * 0.44);
      ctx.lineTo(width, height * 0.28);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      // Left glacier shelf
      ctx.fillStyle = '#124268';
      ctx.beginPath();
      ctx.moveTo(0, height * 0.6);
      ctx.lineTo(width * 0.38, height * 0.6);
      ctx.lineTo(width * 0.42, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      // Right glacier shelf
      ctx.fillStyle = '#103b5e';
      ctx.beginPath();
      ctx.moveTo(width * 0.58, height * 0.52);
      ctx.lineTo(width, height * 0.52);
      ctx.lineTo(width, height);
      ctx.lineTo(width * 0.54, height);
      ctx.closePath();
      ctx.fill();

      // Crevasse chasm
      const chGrad = ctx.createLinearGradient(0, height * 0.55, 0, height);
      chGrad.addColorStop(0, '#041220');
      chGrad.addColorStop(1, '#020810');
      ctx.fillStyle = chGrad;
      ctx.beginPath();
      ctx.moveTo(width * 0.38, height * 0.6);
      ctx.lineTo(width * 0.58, height * 0.52);
      ctx.lineTo(width * 0.54, height);
      ctx.lineTo(width * 0.42, height);
      ctx.closePath();
      ctx.fill();

      // Hard-light crevasse bridge when established
      if (this.bridgeActive) {
        ctx.save();
        ctx.strokeStyle = '#4dffb8';
        ctx.lineWidth = 6;
        ctx.shadowColor = '#4dffb8';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.moveTo(width * 0.36, height * 0.6);
        ctx.lineTo(width * 0.6, height * 0.54);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  GS.World = World;
})(window);
