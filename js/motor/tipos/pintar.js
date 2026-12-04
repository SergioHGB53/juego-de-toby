// Tipo de juego «Pintar»: arriba figuras sin pintar; abajo tarros de pintura.
// Toby pide «Pinta el círculo de rojo»: el niño toca un tarro (o lo arrastra) y luego toca la figura.
// Datos: elementos (figuras), colores, rondas (cuántas figuras), tarros (cuántos colores), pedir(f, c).
import {$, pick, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {mascotaGesto} from '../toby.js';
import {arrastrable} from '../arrastre.js';
import {confeti} from '../fiesta.js';
import {C, figura, nombreFigura, tarro} from '../../temas/comun.js';

registrarTipo('pintar', (G, api) => {
  const L = G.L, cuantas = L.rondas[G.i], meta = api.objetivo(G, L.elementos), t = G.t;
  const color = pick(L.colores);
  const figs = shuffle([meta, ...shuffle(L.elementos.filter(f => f !== meta)).slice(0, cuantas - 1)]);
  const colores = shuffle([color, ...shuffle(L.colores.filter(c => c !== color)).slice(0, (L.tarros || 3) - 1)]);
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'pintar';
  const fila = document.createElement('div'); fila.className = 'figs'; box.appendChild(fila);
  const tarros = document.createElement('div'); tarros.className = 'tarros'; box.appendChild(tarros);

  let elegido = null, intentos = 0, listo = false;
  figs.forEach((f, i) => {
    const b = document.createElement('button'); b.className = 'fig'; b.dataset.el = f; b.style.animationDelay = (i * 90) + 'ms';
    b.setAttribute('aria-label', nombreFigura(f)); b.innerHTML = figura(f);
    b.addEventListener('click', () => { if (elegido) pintar(b, elegido); else pedirColor(b); });
    fila.appendChild(b);
  });
  colores.forEach((c, i) => {
    const p = document.createElement('div'); p.className = 'tarro'; p.dataset.color = c; p.style.animationDelay = (300 + i * 90) + 'ms';
    p.setAttribute('role', 'button'); p.setAttribute('aria-label', `pintura ${C[c].f}`); p.innerHTML = tarro(C[c]);
    arrastrable(p, {destino: '.fig', activo: () => !listo, alEmpezar: api.mirar, alTocar: elegir, alSoltar: (p, b) => { p.style.transform = ''; elegir(p, true); pintar(b, c); }});
    tarros.appendChild(p);
  });

  function elegir(p, callado) {
    if (listo) return;
    SFX.pop(); tarros.querySelectorAll('.tarro').forEach(x => x.classList.toggle('elegido', x === p));
    elegido = p.dataset.color;
    if (!callado) api.decir(`${C[elegido].m[0].toUpperCase() + C[elegido].m.slice(1)}. Ahora toca una figura.`, {guardar: false});
  }
  function pedirColor(b) { SFX.pop(); api.mirar(tarros); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); api.decir('Primero toca un tarro de pintura.', {guardar: false}); }

  function pintar(b, c) {
    if (listo || G.t !== t || b.dataset.pintada) return;
    const f = b.dataset.el;
    if (f !== meta) {
      intentos++; api.error(b, {atenuar: false});
      if (intentos >= 2) fila.querySelector(`[data-el="${meta}"]`)?.classList.add('hint');
      api.decir(`¡Casi! Ese es ${nombreFigura(f)}. Pinta ${nombreFigura(meta)}.`);
      return;
    }
    if (c !== color) {
      intentos++; api.error(tarros.querySelector(`[data-color="${c}"]`) || b, {atenuar: false});
      if (intentos >= 2) tarros.querySelector(`[data-color="${color}"]`)?.classList.add('hint');
      api.decir(`¡Casi! Esa pintura es ${C[c].f}. Busca la pintura ${C[color].f}.`);
      return;
    }
    listo = true; b.dataset.pintada = '1'; b.classList.remove('hint');
    b.innerHTML = figura(f, c); b.classList.add('pintada'); SFX.lanza(); confeti(b, 16);
    (G.ms || []).forEach(q => mascotaGesto(q, 'feliz', 1200));
    api.acierto(b, `¡Pintaste ${nombreFigura(f, c)}!`, L.clave ? L.clave(f, c) : f, intentos === 0);
  }

  api.mirar(fila);
  api.decir(L.pedir(meta, color));
});
