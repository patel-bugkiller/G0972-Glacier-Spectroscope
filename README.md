# G0972: Glacier Spectroscope

A 2D HTML5 Canvas puzzle-adventure game set in an alpine icefield. Operate a crevasse-bridge spectroscope to disperse incoming sunlight into spectral bands and match elemental absorption locks before drifting fog and shearing snow cornices obscure your targets.

## How to Launch

Open `index.html` directly in any modern web browser (supports the `file://` protocol with zero build steps or external dependencies).

## Technologies Used

- HTML5 & HTML5 Canvas
- CSS3 (glassmorphism HUD, animations, responsive layout)
- Vanilla JavaScript (ES6+)

## Controls

### Keyboard
- **A / D** or **← / →**: Adjust spectroscope alignment angle
- **W / S** or **↑ / ↓**: Adjust prism dispersion angle
- **Q / E**: Cycle spectral wavelength band
- **SPACE**: Activate / confirm spectroscope lock
- **TAB**: Switch active target (Level 2)
- **ESC**: Pause / Resume
- **R**: Restart current level

### Mouse
- Click HUD control buttons to adjust alignment, dispersion, wavelength, or activate
- Drag on the canvas to adjust alignment and dispersion
- Click directly on target locks to select them

## Levels

- **Level 1 — Spectroscope Training**: Single crevasse, guided tutorial steps, no timer, and delayed snow cornice activation.
- **Level 2 — Dual-Target Alpine Challenge**: Two independent elemental locks, dynamic drifting fog, active shearing snow cornices, and a 90-second mission timer.
