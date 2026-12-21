(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class ParticleSystem {
    constructor(maxParticles = 220) {
      this.particles = [];
      this.maxParticles = maxParticles;
    }

    initSnow(width, height, count = 85) {
      this.particles = [];
      for (let i = 0; i < count; i++) {
        this.particles.push({
          type: 'snow',
          x: Math.random() * width,
          y: Math.random() * height,
          vx: -18 - Math.random() * 25,
          vy: 22 + Math.random() * 35,
          size: 1.4 + Math.random() * 2.6,
          alpha: 0.35 + Math.random() * 0.55,
          life: Infinity,
          maxLife: Infinity,
          color: '#e8f7ff'
        });
      }
    }

    emitBurst(x, y, color, count = 18, speed = 110) {
      for (let i = 0; i < count; i++) {
        if (this.particles.length >= this.maxParticles) break;
        const angle = Math.random() * Math.PI * 2;
        const spd = 25 + Math.random() * speed;
        this.particles.push({
          type: 'spark',
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          size: 2 + Math.random() * 3,
          alpha: 1,
          life: 0.45 + Math.random() * 0.55,
          maxLife: 1,
          color
        });
      }
    }

    update(dt, width, height) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.type === 'snow') {
          if (p.x < -10) p.x = width + 10;
          if (p.y > height + 10) {
            p.y = -10;
            p.x = Math.random() * width;
          }
        } else {
          p.life -= dt;
          p.alpha = Math.max(0, p.life);
          if (p.life <= 0) {
            this.particles.splice(i, 1);
          }
        }
      }
    }

    render(ctx) {
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  GS.ParticleSystem = ParticleSystem;
})(window);
