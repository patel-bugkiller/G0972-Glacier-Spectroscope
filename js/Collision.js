(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class Collision {
    static pointInRect(px, py, rect) {
      return px >= rect.x && px <= rect.x + rect.w && py >= rect.y && py <= rect.y + rect.h;
    }

    static pointInCircle(px, py, cx, cy, r) {
      return Math.hypot(px - cx, py - cy) <= r;
    }

    static segmentIntersectsRect(x1, y1, x2, y2, rect) {
      const steps = 12;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const sx = x1 + (x2 - x1) * t;
        const sy = y1 + (y2 - y1) * t;
        if (Collision.pointInRect(sx, sy, rect)) {
          return true;
        }
      }
      return false;
    }
  }

  GS.Collision = Collision;
})(window);
