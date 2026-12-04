// Tipo de juego «Huevos»: arriba, una o dos gallinas (blanca y café) en sus nidos; abajo, la canasta.
// Al tocar una gallina, cacarea y pone un huevo de su color. El niño lleva los huevos a la canasta
// (arrastrando o tocando) y sobre la canasta flota cuántos van. Al completar, de un huevo sale un pollito.
// Datos: elementos (cantidades), gallinas: ['blanco'] o ['blanco', 'cafe'], pedir(n, color|null).
import {$, pick, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {mascotaGesto} from '../toby.js';
import {arrastrable, ubicar, correrA, gamoraEnCampo, flotar} from '../arrastre.js';
import {C, NUM, cuantos, huevo, gallina, NIDO, CANASTA, DIBUJO} from '../../temas/comun.js';

const HV = {sust: 'huevo', plural: 'huevos', g: 'm'};
const cap = s => s[0].toUpperCase() + s.slice(1);

registrarTipo('huevos', (G, api) => {
  const L = G.L, n = api.objetivo(G, L.elementos), t = G.t;
  const dos = L.gallinas.length > 1, color = dos ? pick(L.gallinas) : null;
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'campo';
  const campo = document.createElement('div'); campo.className = 'campo'; box.appendChild(campo);

  const canasta = document.createElement('div'); canasta.className = 'canasta destino';
  canasta.innerHTML = `${CANASTA.fondo}<div class="dentro"></div>${CANASTA.frente}<div class="contador" hidden></div>`;
  canasta.setAttribute('aria-label', 'canasta');
  campo.appendChild(canasta);
  const gam = gamoraEnCampo(campo, 70, 60);

  let k = 0, intentos = 0, listo = false, puestos = 0;
  const xs = dos ? shuffle([[8, 'izq'], [56, 'der']]) : [[30, 'centro']];
  L.gallinas.forEach((c, i) => {
    const [x] = xs[i];
    const h = document.createElement('button'); h.className = 'gallina-campo'; h.dataset.color = c;
    h.setAttribute('aria-label', `gallina ${C[c].f}`);
    h.innerHTML = `<span class="ave">${gallina(C[c])}</span><span class="nido">${NIDO}</span>`;
    ubicar(h, x, 2); h.style.animationDelay = (i * 150) + 'ms';
    h.addEventListener('click', () => poner(h, c));
    campo.appendChild(h);
  });

  function poner(h, c) {
    if (listo || G.t !== t) return;
    SFX.cacareo(); h.classList.remove('pone'); void h.offsetWidth; h.classList.add('pone');
    const sueltos = campo.querySelectorAll(`:scope > .cosa[data-color="${c}"]`).length;
    if (sueltos >= 3) return;
    puestos++;
    const a = campo.getBoundingClientRect(), b = h.getBoundingClientRect();
    const x = (b.left - a.left + b.width * (.15 + Math.random() * .5)) / a.width * 100;
    const y = (b.bottom - a.top) / a.height * 100 + 2 + Math.random() * 10;
    const o = document.createElement('div'); o.className = 'cosa huevo cae'; o.dataset.color = c; o.innerHTML = huevo(C[c]);
    o.setAttribute('role', 'button'); o.setAttribute('aria-label', `huevo ${C[c].m}`);
    ubicar(o, Math.min(x, 84), y);
    arrastrable(o, {destino: '.canasta', activo: () => !listo && !o.dataset.dentro, alEmpezar: api.mirar, alTocar: o => { SFX.pop(); guardar(o); }, alSoltar: guardar});
    campo.appendChild(o); api.mirar(o);
    if (puestos === 1) api.decir(pick(['¡Puso un huevo! Llévalo a la canasta.', '¡Un huevo! Ponlo en la canasta.']), {guardar: false});
  }

  function guardar(o) {
    if (listo || G.t !== t) return;
    const c = o.dataset.color;
    if (color && c !== color) {
      intentos++; o.style.transform = ''; api.error(o, {atenuar: false});
      api.decir(`¡Casi! Ese huevo es ${C[c].m}. Junta ${HV.plural} ${C[color].mp}.`);
      return;
    }
    k++; o.dataset.dentro = '1'; o.classList.remove('cae'); o.style.transform = ''; o.style.left = ''; o.style.top = '';
    canasta.querySelector('.dentro').appendChild(o);
    flotar(canasta.querySelector('.contador'), k); SFX.cuenta(k);
    setTimeout(() => { SFX.guau(); mascotaGesto('gamora', 'feliz', 900); }, 300);
    if (k < n) { api.decir(`¡${cap(cuantos(k, HV))}!`, {guardar: false}); return; }
    listo = true;
    // De un huevo sale un pollito.
    setTimeout(() => {
      if (G.t !== t) return;
      const ult = canasta.querySelector('.dentro .cosa:last-child'); ult?.classList.add('rompe');
      const p = document.createElement('div'); p.className = 'pollito-sale'; p.innerHTML = DIBUJO.pollito();
      canasta.appendChild(p); SFX.pio(); setTimeout(() => SFX.pio(), 600);
    }, 500);
    api.acierto(canasta, `${cap(NUM[n])}. ¡Hay ${cuantos(n, HV, color)} en la canasta!`, L.clave ? L.clave(n, color) : String(n), intentos === 0);
  }

  requestAnimationFrame(() => correrA(campo, gam, canasta, {abajo: true}));
  api.mirar(campo);
  api.decir(L.pedir(n, color));
});
