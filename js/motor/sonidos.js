// Sonidos generados con Web Audio (sin archivos).
let ac = null;
export function actx() {
  if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
  if (ac && ac.state === 'suspended') ac.resume();
  return ac;
}
function tone(f, t, d, type = 'sine', v = .18, f2) {
  const a = actx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), s = a.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d);
  g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .015); g.gain.exponentialRampToValueAtTime(.001, s + d);
  o.connect(g).connect(a.destination); o.start(s); o.stop(s + d + .05);
}
export const SFX = {
  ok: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .08, .25, 'triangle', .2)),
  no: () => { tone(330, 0, .18, 'sine', .14); tone(262, .14, .25, 'sine', .14); },
  pop: () => tone(900, 0, .08, 'square', .06, 300),
  boom: () => { tone(220, 0, .18, 'triangle', .25, 60); tone(1200, 0, .06, 'square', .05, 400); },
  win: () => [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, i === 5 ? .6 : .22, 'triangle', .2)),
  bark: () => { tone(520, 0, .11, 'sawtooth', .12, 200); tone(560, .17, .12, 'sawtooth', .12, 210); },
  // Ladrido grave (Gamora), silbido del lanzamiento y golpecito al atrapar.
  guau: () => { tone(300, 0, .15, 'sawtooth', .15, 140); tone(330, .22, .17, 'sawtooth', .15, 150); },
  // Ladrido según el tamaño del perro.
  ladrido: tipo => {
    if (tipo === 'grande') return SFX.guau();
    if (tipo === 'mediano') { tone(430, 0, .12, 'sawtooth', .12, 220); tone(460, .18, .12, 'sawtooth', .12, 230); return; }
    if (tipo === 'chico') { [0, .13, .26].forEach(t => tone(760, t, .08, 'sawtooth', .1, 420)); return; }
    SFX.bark();
  },
  // Cacareo de la gallina y pío del pollito.
  cacareo: () => [0, .1, .2, .34].forEach((t, i) => tone(i === 3 ? 820 : 620, t, i === 3 ? .22 : .08, 'square', .06, i === 3 ? 520 : 760)),
  pio: () => [0, .16].forEach(t => tone(2200, t, .1, 'sine', .12, 3000)),
  // Hojas que se mueven (arbusto).
  susurro: () => {
    const a = actx(); if (!a) return;
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime;
    s.buffer = ruido(a); f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = .6;
    g.gain.setValueAtTime(0, t); [0, .12, .24].forEach(d => { g.gain.linearRampToValueAtTime(.22, t + d + .03); g.gain.linearRampToValueAtTime(.02, t + d + .11); });
    g.gain.linearRampToValueAtTime(0, t + .4);
    s.connect(f).connect(g).connect(a.destination); s.start(t, 0, .45);
  },
  // Pitazo del tren y su chucu-chucu.
  tren: () => { tone(740, 0, .5, 'square', .05); tone(880, 0, .5, 'square', .04); tone(740, .55, .7, 'square', .05); tone(880, .55, .7, 'square', .04); [1.3, 1.5, 1.7, 1.9, 2.1, 2.3].forEach(t => tone(120, t, .08, 'triangle', .2, 70)); },
  // Cada objeto contado suena un poquito más agudo.
  cuenta: k => tone(392 * Math.pow(2, (k - 1) * 2 / 12), 0, .18, 'triangle', .2),
  lanza: () => tone(500, 0, .5, 'sine', .08, 1400),
  atrapa: () => { tone(160, 0, .12, 'triangle', .3, 90); tone(900, .02, .05, 'square', .04); },
  // Destellos agudos que acompañan a las estrellitas.
  brillo: () => [1568, 2093, 2637, 3136].forEach((f, i) => tone(f, .05 + i * .06, .18, 'sine', .07)),
  // Fanfarria de trompetas (fin del nivel).
  fanfarria: () => {
    const n = [[523, 0, .14], [523, .15, .14], [523, .3, .14], [659, .45, .4], [587, .9, .14], [659, 1.05, .14], [784, 1.2, .8]];
    n.forEach(([f, t, d]) => { tono(f, t, d, 'sawtooth', .07); tono(f * 2, t, d, 'square', .025); tono(f * 1.5, t, d, 'triangle', .04); });
  },
  // Aplausos: muchos golpecitos de ruido filtrado.
  aplausos: (dur = 1.8) => {
    const a = actx(); if (!a) return;
    const buf = ruido(a);
    for (let k = 0; k < dur * 28; k++) {
      const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime + Math.random() * dur;
      s.buffer = buf; f.type = 'bandpass'; f.frequency.value = 900 + Math.random() * 1800; f.Q.value = .8;
      const v = .25 * (1 - (t - a.currentTime) / dur * .6);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .004); g.gain.exponentialRampToValueAtTime(.001, t + .06);
      s.connect(f).connect(g).connect(a.destination); s.start(t, Math.random() * .5, .08);
    }
  }
};
function tono(f, t, d, type, v) { tone(f, t, d, type, v); }
let _ruido = null;
function ruido(a) {
  if (_ruido) return _ruido;
  _ruido = a.createBuffer(1, a.sampleRate, a.sampleRate);
  const c = _ruido.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1;
  return _ruido;
}
