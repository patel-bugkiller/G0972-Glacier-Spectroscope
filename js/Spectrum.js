(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  const BANDS = [
    { id: 0, nm: 434, name: 'Violet', color: '#8b5cf6' },
    { id: 1, nm: 486, name: 'Cyan', color: '#38bdf8' },
    { id: 2, nm: 527, name: 'Emerald', color: '#34d399' },
    { id: 3, nm: 589, name: 'Amber', color: '#fbbf24' },
    { id: 4, nm: 656, name: 'Crimson', color: '#f87171' }
  ];

  class Spectrum {
    static getBands() {
      return BANDS;
    }

    static getBand(index) {
      return BANDS[((index % BANDS.length) + BANDS.length) % BANDS.length];
    }
  }

  GS.Spectrum = Spectrum;
})(window);
