(function (global) {
  const GS = (global.GlacierGame = global.GlacierGame || {});

  GS.Levels = [
    {
      id: 1,
      name: 'Sector 01: Spectroscope Training',
      timeLimit: 0, // No time pressure initially
      fogIntensity: 0.12,
      fogSpeed: 12,
      locks: [
        {
          id: 'lock-alpha',
          name: 'ICE LOCK α',
          x: 0.76,
          y: 0.45,
          targetAlignment: -12,
          targetDispersion: 28,
          targetWavelength: 1, // Cyan 486nm
          toleranceAlign: 7,
          toleranceDisp: 7
        }
      ],
      cornices: [
        { x: 0.5, y: 0.34, rangeY: 0.08, speed: 0.85, initiallyActive: false }
      ],
      tutorialSteps: [
        'Use A/D (or ←/→) to align the beam toward ICE LOCK α (-12°).',
        'Use W/S (or ↑/↓) to set Dispersion near 28° and Q/E to select Cyan (486 nm).',
        'When Match reaches ~85%+, press SPACE (or click ACTIVATE) to establish the bridge!'
      ]
    },
    {
      id: 2,
      name: 'Sector 02: Dual-Target Alpine Challenge',
      timeLimit: 90,
      fogIntensity: 0.62,
      fogSpeed: 28,
      locks: [
        {
          id: 'lock-beta',
          name: 'GLACIAL SEAL β',
          x: 0.74,
          y: 0.36,
          targetAlignment: -18,
          targetDispersion: 20,
          targetWavelength: 2, // Emerald 527nm
          toleranceAlign: 5,
          toleranceDisp: 5
        },
        {
          id: 'lock-gamma',
          name: 'SUMMIT SEAL γ',
          x: 0.82,
          y: 0.60,
          targetAlignment: 6,
          targetDispersion: 38,
          targetWavelength: 4, // Crimson 656nm
          toleranceAlign: 5,
          toleranceDisp: 5
        }
      ],
      cornices: [
        { x: 0.48, y: 0.38, rangeY: 0.12, speed: 1.35, initiallyActive: true },
        { x: 0.60, y: 0.54, rangeY: 0.11, speed: 1.15, initiallyActive: true }
      ],
      tutorialSteps: [
        'Dual-Target Mode: Press TAB (or click a lock) to switch between β and γ. Beat the timer & fog!'
      ]
    }
  ];
})(window);
