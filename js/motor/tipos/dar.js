// Tipo de juego «Dar»: hay un montón de objetos y el niño lanza a la mascota exactamente los que pide Toby,
// uno por uno, mientras Toby cuenta. Con colores mezclados, solo valen los del color pedido.
// Datos del nivel: elementos (cantidades), sust, plural, g, objeto(color) → svg, colores (de dónde sale el color pedido),
// mezclar (true: el montón trae otros colores), pedir(n, color).
import {$, pick, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {C, NUM, cuantos} from '../../temas/comun.js';

registrarTipo('dar', (G, api) => {
  const L = G.L, n = api.objetivo(G, L.elementos), color = pick(L.colores);
  const otros = L.mezclar ? shuffle(L.colores.filter(c => c !== color)) : [];
  const monton = shuffle([...Array(n + (L.mezclar ? 1 : 2)).fill(color), ...(L.mezclar ? [otros[0], otros[1] || otros[0], otros[0]] : [])]);
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'c';
  const objs = document.createElement('div'); objs.className = 'contar-objs'; box.appendChild(objs);
  const conColor = L.mezclar ? color : null;
  let dados = 0, listo = false, intentos = 0;
  monton.forEach((c, k) => {
    const b = document.createElement('button'); b.className = 'opt-obj'; b.dataset.el = c; b.style.animationDelay = (k * 70) + 'ms';
    b.setAttribute('aria-label', `${L.sust} ${C[c][L.g]}`); b.innerHTML = L.objeto(c);
    b.addEventListener('click', () => {
      if (listo || b.dataset.usada || b.classList.contains('dim')) return;
      if (c !== color) {
        intentos++; api.error(b);
        api.decir(`¡Casi! ${L.g === 'f' ? 'Esa' : 'Ese'} ${L.sust} es ${C[c][L.g]}. Busca ${L.plural} ${C[color][L.g + 'p']}.`);
        return;
      }
      dados++; b.dataset.usada = '1'; SFX.cuenta(dados);
      if (dados < n) { api.lanzar(b); api.decir(NUM[dados], {guardar: false}); return; }
      listo = true;
      api.acierto(b, `${NUM[n][0].toUpperCase() + NUM[n].slice(1)}. ¡Le diste ${cuantos(n, L, conColor)}!`, String(n), intentos === 0);
    });
    objs.appendChild(b);
  });
  api.mirar(objs);
  api.decir(L.pedir(n, conColor));
});
