// Tipo de juego «Arrear»: ovejas sueltas en el campo y uno o dos corrales de colores.
// El niño arrastra cada oveja al corral (o la toca y Gamora la arrea). Sobre el corral flota el número
// de ovejas que van entrando y Toby lo dice. Con dos corrales solo vale el del color pedido.
// Datos del nivel: elementos (cantidades), corrales (1 o 2), colores, pedir(n, color, corrales).
import {$, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {mascotaGesto} from '../toby.js';
import {arrastrable, ubicar, correrA, gamoraEnCampo, flotar} from '../arrastre.js';
import {C, cuantos, OVEJA, corral as dibujoCorral} from '../../temas/comun.js';

const OV = {sust: 'oveja', plural: 'ovejas', g: 'f'};
const cap = s => s[0].toUpperCase() + s.slice(1);

registrarTipo('arrear', (G, api) => {
  const L = G.L, n = api.objetivo(G, L.elementos), t = G.t;
  const colores = shuffle(L.colores).slice(0, L.corrales), meta = colores[0];
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'campo';
  const campo = document.createElement('div'); campo.className = 'campo'; box.appendChild(campo);

  // Corrales
  const fila = document.createElement('div'); fila.className = 'corrales' + (L.corrales === 1 ? ' uno' : ''); campo.appendChild(fila);
  const corrales = shuffle(colores).map(c => {
    const d = document.createElement('div'); d.className = 'corral'; d.dataset.color = c; d.dataset.cuenta = '0';
    const dib = dibujoCorral(C[c]);
    d.innerHTML = `${dib.fondo}<div class="dentro"></div>${dib.reja}<div class="contador" hidden></div>`;
    d.setAttribute('aria-label', `corral ${C[c].m}`);
    d.addEventListener('click', () => { if (elegida) soltar(elegida, d); });
    fila.appendChild(d); return d;
  });

  const gam = gamoraEnCampo(campo);

  // Ovejas sueltas (algunas más de las pedidas)
  const total = Math.min(n + 2, 7);
  const puestos = shuffle([[26, 3], [52, 1], [76, 6], [34, 20], [60, 19], [80, 26], [14, 34], [44, 37], [70, 41]]).slice(0, total);
  let elegida = null, intentos = 0, listo = false;
  puestos.forEach(([x, y], k) => {
    const o = document.createElement('div'); o.className = 'oveja'; o.innerHTML = OVEJA; o.setAttribute('role', 'button'); o.setAttribute('aria-label', 'oveja');
    ubicar(o, x, y); o.style.animationDelay = (k * 90) + 'ms';
    arrastrable(o, {destino: '.corral', activo: () => !listo && !o.dataset.dentro, alEmpezar: api.mirar, alTocar: tocar, alSoltar: soltar});
    campo.appendChild(o);
  });

  function tocar(o) {
    SFX.pop();
    if (L.corrales === 1) { soltar(o, corrales[0]); return; }
    if (elegida) elegida.classList.remove('elegida');
    elegida = o; o.classList.add('elegida');
    api.decir(`¿A qué corral la llevamos? Al corral ${C[meta].m}.`, {guardar: false});
  }

  function soltar(o, c) {
    if (listo || G.t !== t) return;
    if (elegida) { elegida.classList.remove('elegida'); elegida = null; }
    if (c.dataset.color !== meta) {
      intentos++; o.style.transform = ''; api.error(c, {atenuar: false});
      api.decir(`¡Casi! Ese es el corral ${C[c.dataset.color].m}. Llévala al corral ${C[meta].m}.`);
      return;
    }
    // Entra al corral
    const k = +c.dataset.cuenta + 1; c.dataset.cuenta = k;
    o.dataset.dentro = '1'; o.style.transform = ''; o.style.left = ''; o.style.top = '';
    c.querySelector('.dentro').appendChild(o);
    flotar(c.querySelector('.contador'), k);
    SFX.cuenta(k); correrA(campo, gam, c); setTimeout(() => { SFX.guau(); mascotaGesto('gamora', 'feliz', 900); }, 450);
    if (k < n) { api.decir(`¡${cap(cuantos(k, OV))}!`, {guardar: false}); return; }
    listo = true;
    api.acierto(c, `¡Hay ${cuantos(n, OV)} en el corral${L.corrales > 1 ? ' ' + C[meta].m : ''}!`, String(n), intentos === 0);
  }

  api.mirar(campo);
  api.decir(L.pedir(n, meta, L.corrales));
});
