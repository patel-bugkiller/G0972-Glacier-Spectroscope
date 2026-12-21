(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  class Input {
    constructor(canvas) {
      this.canvas = canvas;
      this.keys = new Set();
      this.justPressed = new Set();
      this.mouse = {
        x: 0,
        y: 0,
        down: false,
        clicked: false,
        dragStartX: 0,
        dragStartY: 0,
        dx: 0,
        dy: 0
      };

      this._bindEvents();
    }

    _bindEvents() {
      const preventKeys = new Set([
        'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'
      ]);

      window.addEventListener('keydown', (e) => {
        if (preventKeys.has(e.code)) {
          e.preventDefault();
        }
        if (!this.keys.has(e.code)) {
          this.justPressed.add(e.code);
        }
        this.keys.add(e.code);
      });

      window.addEventListener('keyup', (e) => {
        this.keys.delete(e.code);
      });

      this.canvas.addEventListener('mousedown', (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        this.mouse.x = x;
        this.mouse.y = y;
        this.mouse.down = true;
        this.mouse.clicked = true;
        this.mouse.dragStartX = x;
        this.mouse.dragStartY = y;
      });

      window.addEventListener('mousemove', (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (this.mouse.down) {
          this.mouse.dx = x - this.mouse.x;
          this.mouse.dy = y - this.mouse.y;
        }
        this.mouse.x = x;
        this.mouse.y = y;
      });

      window.addEventListener('mouseup', () => {
        this.mouse.down = false;
        this.mouse.dx = 0;
        this.mouse.dy = 0;
      });
    }

    isDown(code) {
      return this.keys.has(code);
    }

    wasPressed(code) {
      return this.justPressed.has(code);
    }

    endFrame() {
      this.justPressed.clear();
      this.mouse.clicked = false;
      this.mouse.dx = 0;
      this.mouse.dy = 0;
    }
  }

  GS.Input = Input;
})(window);
