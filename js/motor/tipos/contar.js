// Tipo de juego «Contar»: aparecen n objetos; el niño los toca uno por uno mientras Toby cuenta en voz alta.
// Al terminar, Toby dice cuántos hay y el niño elige el número.
// Datos del nivel: elementos (números posibles), numeros (números que se muestran como opciones),
// objeto(k) → svg, sust, plural, g ('m'|'f'), color (opcional), pedir(n), opciones (cuántos números mostrar).
import {$, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {NUM, numeral, cuantos} from '../../temas/comun.js';

registrarTipo('contar', (G, api) => {
  const L = G.L, n = api.objetivo(G, L.elementos), t = G.t;
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'c';
  const objs = document.createElement('div'); objs.className = 'contar-objs';
  const nums = document.createElement('div'); nums.className = 'contar-nums';
  box.append(objs, nums);
  let contados = 0;
  for (let k = 0; k < n; k++) {
    const o = document.createElement('button'); o.className = 'opt-obj'; o.style.animationDelay = (k * 110) + 'ms';
    o.setAttribute('aria-label', L.sust); o.innerHTML = L.objeto(k);
    o.addEventListener('click', () => {
      if (o.classList.contains('contado')) { SFX.pop(); return; }
      contados++; o.classList.add('contado'); SFX.cuenta(contados);
      o.insertAdjacentHTML('beforeend', `<span class="badge">${contados}</span>`);
      api.mirar(o);
      if (contados < n) { api.decir(NUM[contados], {guardar: false}); return; }
      const total = cuantos(n, L, L.color);
      api.decir(`${NUM[contados]}. ¡Hay ${total}! ¿Dónde está el número ${NUM[n]}?`).then(() => {});
      mostrarNumeros();
    });
    objs.appendChild(o);
  }
  api.mirar(objs);
  api.decir(L.pedir(n));

  function mostrarNumeros() {
    const otros = shuffle(L.numeros.filter(x => x !== n)).slice(0, (L.opciones || 3) - 1);
    let intentos = 0, listo = false;
    shuffle([n, ...otros]).forEach((x, k) => {
      const b = document.createElement('button'); b.className = 'opt'; b.dataset.el = x; b.style.animationDelay = (k * 90) + 'ms';
      b.setAttribute('aria-label', `el número ${NUM[x]}`); b.innerHTML = numeral(x);
      b.addEventListener('click', () => {
        if (listo || G.t !== t) return;
        if (x === n) { listo = true; api.acierto(b, `Es el número ${NUM[n]}. ¡Hay ${cuantos(n, L, L.color)}!`, String(n), intentos === 0); return; }
        if (b.classList.contains('dim')) return;
        intentos++; api.error(b);
        if (intentos === 1) api.decir(`¡Casi! Ese es el número ${NUM[x]}. Busca el ${NUM[n]}.`);
        else { nums.querySelector(`[data-el="${n}"]`)?.classList.add('hint'); api.decir(`¡Mira! Aquí está el número ${NUM[n]}.`); }
      });
      nums.appendChild(b);
    });
  }
});
