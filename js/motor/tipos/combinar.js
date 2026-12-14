// Tipo de juego «Junta tres»: un tablero de piezas grandes. El niño desliza una pieza hacia su vecina
// (o toca una y después la vecina) para cambiarlas; tres o más iguales en fila revientan, las de arriba
// caen y llegan nuevas. Toby pide juntar cierta cantidad de una pieza y cuenta en voz alta.
// Un cambio que no junta nada vuelve a su lugar sin contar como error. Si el niño se queda quieto,
// dos piezas brillan para mostrarle un buen cambio.
// Datos: piezas (claves), dibujar(k), cuantas(k, n) → «tres triángulos rojos», filas, cols,
// rondas (cuántas hay que juntar en cada ronda), clave(k) opcional.
import {$, wait, pick, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {mascotaGesto} from '../toby.js';
import {NUM} from '../../temas/comun.js';

registrarTipo('combinar', (G, api) => {
  const L = G.L, t = G.t, meta = api.objetivo(G, L.piezas), total = L.rondas[G.i];
  const F = L.filas || 5, K = L.cols || 5, piezas = L.piezas;
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'tablero';
  const vigente = () => G.t === t && document.body.contains(tablero);

  // Arriba: lo que hay que juntar, con un casillero por pieza.
  const meta$ = document.createElement('div'); meta$.className = 'junta-meta';
  meta$.innerHTML = `<span class="junta-pieza">${L.dibujar(meta)}</span><span class="junta-casillas">${Array.from({length: total}, () => '<i></i>').join('')}</span>`;
  box.appendChild(meta$);
  const tablero = document.createElement('div'); tablero.className = 'tablero';
  box.appendChild(tablero);
  const alto = box.clientHeight - meta$.offsetHeight - 24, ancho = box.clientWidth - 8;
  const s = Math.floor(Math.min(ancho / K, alto / F, 92));
  tablero.style.width = K * s + 'px'; tablero.style.height = F * s + 'px'; tablero.style.setProperty('--s', s + 'px');

  const grid = Array.from({length: F}, () => Array(K).fill(null));
  let juntas = 0, ocupado = false, sel = null, quieto = null, cambiosMalos = 0, ayudas = 0;

  const ubicar = (p, r, c) => { p.r = r; p.c = c; p.el.style.transform = `translate(${c * s}px,${r * s}px)`; };
  function crear(k, r, c, desde = r) {
    const el = document.createElement('div'); el.className = 'pz'; el.innerHTML = L.dibujar(k); el.style.width = el.style.height = s + 'px';
    const p = {k, el, r, c}; el._p = p;
    el.style.transform = `translate(${c * s}px,${desde * s}px)`;
    tablero.appendChild(el);
    grid[r][c] = p;
    if (desde !== r) requestAnimationFrame(() => requestAnimationFrame(() => ubicar(p, r, c))); else ubicar(p, r, c);
    return p;
  }
  // Al llenar el tablero se evita armar tres de entrada.
  const prohibido = (r, c, k) => (c >= 2 && grid[r][c - 1]?.k === k && grid[r][c - 2]?.k === k) || (r >= 2 && grid[r - 1][c]?.k === k && grid[r - 2][c]?.k === k);
  for (let r = 0; r < F; r++) for (let c = 0; c < K; c++) {
    const ops = shuffle(piezas).filter(k => !prohibido(r, c, k));
    crear(ops[0] || pick(piezas), r, c, r - F);
  }

  // Grupos de 3 o más iguales en fila o en columna.
  function grupos() {
    const marcadas = new Set();
    for (let r = 0; r < F; r++) for (let c = 0; c < K; c++) {
      const k = grid[r][c]?.k; if (!k) continue;
      let n = 1; while (c + n < K && grid[r][c + n]?.k === k) n++;
      if (n >= 3) for (let i = 0; i < n; i++) marcadas.add(grid[r][c + i]);
      n = 1; while (r + n < F && grid[r + n]?.[c]?.k === k) n++;
      if (n >= 3) for (let i = 0; i < n; i++) marcadas.add(grid[r + i][c]);
    }
    return [...marcadas];
  }
  const intercambiar = (a, b) => { const {r: ra, c: ca} = a, {r: rb, c: cb} = b; grid[ra][ca] = b; grid[rb][cb] = a; ubicar(a, rb, cb); ubicar(b, ra, ca); };
  // Busca un cambio que junte tres (para la pista y para saber si el tablero sirve).
  function buenCambio() {
    for (let r = 0; r < F; r++) for (let c = 0; c < K; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) {
      const a = grid[r][c], b = grid[r + dr]?.[c + dc]; if (!a || !b || a.k === b.k) continue;
      grid[r][c] = b; grid[r + dr][c + dc] = a; [a.r, b.r, a.c, b.c] = [b.r, a.r, b.c, a.c];
      const sirve = grupos().length > 0;
      grid[r][c] = a; grid[r + dr][c + dc] = b; [a.r, b.r, a.c, b.c] = [b.r, a.r, b.c, a.c];
      if (sirve) return [a, b];
    }
    return null;
  }

  function esperarQuieto() {
    clearTimeout(quieto);
    quieto = setTimeout(() => {
      if (!vigente() || ocupado) return;
      const par = buenCambio(); if (!par) return;
      par.forEach(p => p.el.classList.add('pista'));
      if (ayudas++ < 2) api.decir(pick(['Mira, estas dos brillan. ¡Cámbialas de lugar!', 'Prueba con las que brillan.']), {guardar: false});
    }, 7000);
  }
  const quitarPista = () => tablero.querySelectorAll('.pista').forEach(e => e.classList.remove('pista'));

  async function mover(a, b) {
    if (ocupado || !vigente()) return;
    ocupado = true; clearTimeout(quieto); quitarPista(); deseleccionar();
    SFX.pop(); intercambiar(a, b); await wait(230); if (!vigente()) return;
    if (!grupos().length) {
      intercambiar(a, b); await wait(230); ocupado = false;
      if (cambiosMalos++ % 3 === 0) api.decir(pick(['Así no se juntan tres iguales. ¡Prueba otra vez!', 'Busca tres iguales en fila.']), {guardar: false});
      esperarQuieto(); return;
    }
    await resolver(); if (!vigente()) return;
    ocupado = false;
    if (juntas >= total) return ganar();
    if (!buenCambio()) await revolver();
    esperarQuieto();
  }

  // Revienta, cuenta lo que pidió Toby, hace caer las de arriba y rellena; repite si se arman más.
  async function resolver() {
    for (let vuelta = 0; ; vuelta++) {
      const g = grupos(); if (!g.length) return;
      const nuevas = g.filter(p => p.k === meta).length, antes = juntas;
      g.forEach(p => { p.el.classList.add('revienta'); grid[p.r][p.c] = null; });
      SFX.boom();
      if (nuevas && antes < total) {
        juntas = Math.min(total, antes + nuevas);
        const cas = meta$.querySelectorAll('.junta-casillas i');
        for (let i = antes; i < juntas; i++) setTimeout(() => { cas[i].classList.add('llena'); cas[i].innerHTML = L.dibujar(meta); SFX.cuenta(i + 1); }, (i - antes) * 160);
        api.decir('¡' + Array.from({length: juntas - antes}, (_, i) => NUM[antes + i + 1] || String(antes + i + 1)).join(', ') + '!', {guardar: false});
        mascotaGesto('gamora', 'feliz', 900);
      } else if (vuelta > 0) mascotaGesto('gamora', 'feliz', 700);
      await wait(320); if (!vigente()) return;
      g.forEach(p => p.el.remove());
      // Caída: en cada columna, las piezas bajan a los huecos y arriba aparecen nuevas.
      for (let c = 0; c < K; c++) {
        let hueco = F - 1;
        for (let r = F - 1; r >= 0; r--) if (grid[r][c]) { const p = grid[r][c]; grid[r][c] = null; grid[hueco][c] = p; ubicar(p, hueco, c); hueco--; }
        for (let r = hueco, n = 1; r >= 0; r--, n++) {
          // Las nuevas traen más seguido la pieza pedida, para que no se haga largo.
          const k = juntas < total && Math.random() < .4 ? meta : pick(piezas);
          crear(k, r, c, -n);
        }
      }
      await wait(380); if (!vigente()) return;
    }
  }

  async function revolver() {
    api.decir('¡Revolvemos las piezas!', {guardar: false});
    let intentos = 0;
    do {
      const todas = shuffle(grid.flat().map(p => p.k));
      grid.flat().forEach((p, i) => { p.k = todas[i]; p.el.innerHTML = L.dibujar(p.k); });
    } while ((grupos().length || !buenCambio()) && ++intentos < 300);
    await wait(300);
  }

  function ganar() {
    // El tablero queda quieto mientras Toby felicita (así no se cuenta dos veces).
    ocupado = true; clearTimeout(quieto); quitarPista(); deseleccionar();
    api.acierto(meta$, `¡Juntaste ${L.cuantas(meta, total)}!`, L.clave ? L.clave(meta) : meta, cambiosMalos <= 3);
  }

  // Tocar y deslizar.
  function deseleccionar() { sel?.el.classList.remove('sel'); sel = null; }
  let ini = null;
  tablero.addEventListener('pointerdown', e => {
    const el = e.target.closest('.pz'); if (!el || ocupado) return;
    ini = {p: el._p, x: e.clientX, y: e.clientY};
  });
  tablero.addEventListener('pointermove', e => {
    if (!ini || ocupado) return;
    const dx = e.clientX - ini.x, dy = e.clientY - ini.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < s * .35) return;
    const {p} = ini; ini = null;
    const [dr, dc] = Math.abs(dx) > Math.abs(dy) ? [0, Math.sign(dx)] : [Math.sign(dy), 0];
    const b = grid[p.r + dr]?.[p.c + dc]; if (b) mover(p, b);
  });
  tablero.addEventListener('pointerup', () => {
    if (!ini) return;
    const {p} = ini; ini = null;
    if (sel && sel !== p && Math.abs(sel.r - p.r) + Math.abs(sel.c - p.c) === 1) return mover(sel, p);
    deseleccionar(); sel = p; p.el.classList.add('sel'); SFX.pop();
  });
  tablero.addEventListener('pointercancel', () => { ini = null; });

  api.mirar(meta$);
  api.decir(`Junta ${L.cuantas(meta, total)}.`).then(() => { if (vigente()) esperarQuieto(); });
});
