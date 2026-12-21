(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class Camera {
    constructor(width, height) {
      this.width = width;
      this.height = height;
      this.shakeTime = 0;
      this.shakeIntensity = 0;
      this.offsetX = 0;
      this.offsetY = 0;
    }

    resize(width, height) {
      this.width = width;
      this.height = height;
    }

    shake(intensity, duration) {
      this.shakeIntensity = intensity;
      this.shakeTime = duration;
    }

    update(dt) {
      if (this.shakeTime > 0) {
        this.shakeTime -= dt;
        const mag = this.shakeIntensity * Math.max(0, this.shakeTime * 3);
        this.offsetX = (Math.random() - 0.5) * mag;
        this.offsetY = (Math.random() - 0.5) * mag;
      } else {
        this.offsetX = 0;
        this.offsetY = 0;
      }
    }
  }

  GS.Camera = Camera;
})(window);
