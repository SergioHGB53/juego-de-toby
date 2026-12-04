// Tipo de juego «Tren»: Gamora maneja un tren cuyos vagones llevan una secuencia (rojo, azul, rojo, azul…).
// El último vagón va vacío: el niño arrastra (o toca) lo que sigue. Toby dice la secuencia en voz alta.
// Al completarla, el tren pita y se va. Datos: elementos, patrones (['AB', 'AAB'…]), rondas (cuántas opciones),
// dibujo(el), decir(el), largo (cuántos vagones llenos: 4 o 5).
import {$, pick, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {mascotaGesto, montarMascotas} from '../toby.js';
import {arrastrable} from '../arrastre.js';
import {C, LOCOMOTORA, VAGON} from '../../temas/comun.js';

const COLORES_VAGON = ['verde', 'naranja', 'celeste', 'morado', 'amarillo', 'rosado'];

registrarTipo('tren', (G, api) => {
  const L = G.L, ops = L.rondas[G.i], t = G.t;
  const patron = pick(L.patrones), letras = [...new Set(patron)];
  // Elige qué elemento va en cada letra (el objetivo reparte parejo el elemento A).
  const a = api.objetivo(G, L.elementos);
  const resto = shuffle(L.elementos.filter(e => e !== a));
  const valor = {A: a, B: resto[0], C: resto[1]};
  const largo = patron.length === 2 ? pick(L.largo || [4]) : 5;
  const serie = Array.from({length: largo + 1}, (_, i) => valor[patron[i % patron.length]]);
  const meta = serie[largo];
  const opciones = shuffle([meta, ...shuffle([...letras.map(l => valor[l]), ...resto.slice(2)].filter((e, i, arr) => e !== meta && arr.indexOf(e) === i)).slice(0, ops - 1)]);

  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'tren';
  const via = document.createElement('div'); via.className = 'via'; box.appendChild(via);
  const tren = document.createElement('div'); tren.className = 'tren'; via.appendChild(tren);
  tren.style.setProperty('--vagones', largo + 1);
  const loco = document.createElement('div'); loco.className = 'loco';
  loco.innerHTML = `<svg class="toby" data-toby data-mascota="gamora" data-base="atento" aria-label="Gamora"></svg>${LOCOMOTORA}`;
  montarMascotas(loco, () => { SFX.guau(); mascotaGesto('gamora', 'cosquillas', 1000); });
  const vagones = serie.map((el, i) => {
    const v = document.createElement('div'); v.className = 'vagon' + (i === largo ? ' vacio' : '');
    v.innerHTML = `<span class="carga">${i < largo ? L.dibujo(el) : ''}</span>${VAGON(C[COLORES_VAGON[i % COLORES_VAGON.length]])}`;
    v.style.animationDelay = (i * 120) + 'ms';
    return v;
  });
  // La locomotora va a la izquierda (mirando a la izquierda) y la secuencia se lee de izquierda a derecha.
  tren.appendChild(loco); vagones.forEach(v => tren.appendChild(v));
  const vacio = vagones[largo];

  const fila = document.createElement('div'); fila.className = 'piezas'; box.appendChild(fila);
  let intentos = 0, listo = false;
  opciones.forEach((el, i) => {
    const p = document.createElement('div'); p.className = 'pieza'; p.dataset.el = el; p.style.animationDelay = (400 + i * 90) + 'ms';
    p.setAttribute('role', 'button'); p.setAttribute('aria-label', L.decir(el)); p.innerHTML = L.dibujo(el);
    arrastrable(p, {destino: '.vagon.vacio', activo: () => !listo, alEmpezar: api.mirar, alTocar: p => { SFX.pop(); poner(p); }, alSoltar: poner});
    fila.appendChild(p);
  });

  const cantar = () => { const s = serie.slice(0, largo).map(L.decir).join(", "); return s[0].toUpperCase() + s.slice(1); };
  function poner(p) {
    if (listo || G.t !== t) return;
    if (p.dataset.el !== String(meta)) {
      intentos++; p.style.transform = ''; api.error(p, {atenuar: intentos < 2});
      if (intentos >= 2) fila.querySelector(`[data-el="${meta}"]`)?.classList.add('hint');
      api.decir(`¡Casi! Escucha: ${cantar()}… ¿Qué sigue?`);
      return;
    }
    listo = true; p.style.transform = ''; p.classList.remove('hint');
    vacio.querySelector('.carga').innerHTML = L.dibujo(meta); vacio.classList.remove('vacio'); vacio.classList.add('lleno');
    p.style.visibility = 'hidden'; SFX.cuenta(5);
    setTimeout(() => {
      if (G.t !== t) return;
      SFX.tren(); mascotaGesto('gamora', 'fiesta', 2200); setTimeout(() => SFX.guau(), 500);
      tren.classList.add('parte');
    }, 600);
    api.acierto(vacio, `${cantar()}, ${L.decir(meta)}. ¡Chu, chu! El tren está completo.`, L.clave ? L.clave(meta) : patron, intentos === 0);
  }

  api.mirar(tren);
  api.decir(pick([`Mira el tren de Gamora. ${cantar()}… ¿Qué sigue?`, `${cantar()}… ¿Qué va en el último vagón?`]));
});
