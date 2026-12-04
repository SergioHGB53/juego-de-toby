// Tipo de juego «Comer»: Gamora tiene hambre. El niño arrastra (o toca) huesos de colores hasta su plato.
// Sobre el plato flota cuántos van. Si el montón viene mezclado, solo valen los del color pedido.
// Al completar, Gamora se los come todos. Datos: elementos (cantidades), colores, mezclar, pedir(n, color).
import {$, pick, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {mascotaGesto, mascotaPresa} from '../toby.js';
import {arrastrable, ubicar, correrA, gamoraEnCampo, flotar} from '../arrastre.js';
import {C, NUM, cuantos, hueso, PLATO} from '../../temas/comun.js';

const HU = {sust: 'hueso', plural: 'huesos', g: 'm'};
const cap = s => s[0].toUpperCase() + s.slice(1);

registrarTipo('comer', (G, api) => {
  const L = G.L, n = api.objetivo(G, L.elementos), t = G.t, color = pick(L.colores);
  const otros = shuffle(L.colores.filter(c => c !== color));
  const pila = shuffle([...Array(Math.min(n + (L.mezclar ? 1 : 2), 6)).fill(color), ...(L.mezclar ? [otros[0], otros[1] || otros[0], otros[0]].slice(0, n > 3 ? 2 : 3) : [])]);
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'campo';
  const campo = document.createElement('div'); campo.className = 'campo'; box.appendChild(campo);

  const plato = document.createElement('div'); plato.className = 'plato destino';
  plato.innerHTML = `${PLATO.fondo}<div class="dentro"></div>${PLATO.frente}<div class="contador" hidden></div>`;
  plato.setAttribute('aria-label', 'plato de Gamora');
  campo.appendChild(plato);
  const gam = gamoraEnCampo(campo); gam.classList.add('junto-plato');

  const puestos = shuffle([[4, 4], [28, 2], [52, 4], [74, 2], [12, 22], [38, 20], [62, 22], [76, 26], [24, 40]]).slice(0, pila.length);
  let k = 0, intentos = 0, listo = false;
  pila.forEach((c, i) => {
    const o = document.createElement('div'); o.className = 'cosa hueso'; o.innerHTML = hueso(C[c]); o.dataset.color = c;
    o.setAttribute('role', 'button'); o.setAttribute('aria-label', `hueso ${C[c].m}`);
    ubicar(o, ...puestos[i]); o.style.animationDelay = (i * 80) + 'ms';
    arrastrable(o, {destino: '.plato', activo: () => !listo && !o.dataset.dentro, alEmpezar: api.mirar, alTocar: o => { SFX.pop(); dar(o); }, alSoltar: dar});
    campo.appendChild(o);
  });

  function dar(o) {
    if (listo || G.t !== t) return;
    const c = o.dataset.color;
    if (c !== color) {
      intentos++; o.style.transform = ''; api.error(o, {atenuar: false}); mascotaGesto('gamora', 'animo', 1200);
      api.decir(`¡Casi! Ese hueso es ${C[c].m}. Gamora quiere ${HU.plural} ${C[color].mp}.`);
      return;
    }
    k++; o.dataset.dentro = '1'; o.style.transform = ''; o.style.left = ''; o.style.top = '';
    plato.querySelector('.dentro').appendChild(o);
    flotar(plato.querySelector('.contador'), k); SFX.cuenta(k);
    mascotaGesto('gamora', 'atento', 600);
    if (k < n) { api.decir(`¡${cap(cuantos(k, HU))}!`, {guardar: false}); return; }
    listo = true;
    // Gamora se come todo: ñam, ñam.
    setTimeout(() => {
      if (G.t !== t) return;
      mascotaGesto('gamora', 'atrapa', 1000); mascotaPresa('gamora', C[color].hex, 1400);
      [0, 260, 520].forEach(d => setTimeout(() => SFX.atrapa(), d));
      plato.querySelectorAll('.dentro .cosa').forEach((h, i) => setTimeout(() => h.classList.add('comido'), i * 120));
      setTimeout(() => { SFX.guau(); mascotaGesto('gamora', 'feliz', 1300); }, 1100);
    }, 350);
    api.acierto(plato, `${cap(NUM[n])}. ¡Gamora se comió ${cuantos(n, HU, L.mezclar ? color : null)}! Ñam, ñam.`, L.clave ? L.clave(n, color) : String(n), intentos === 0);
  }

  requestAnimationFrame(() => correrA(campo, gam, plato, {abajo: true}));
  api.mirar(campo);
  api.decir(L.pedir(n, L.mezclar ? color : null));
});
