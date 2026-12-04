// Tipo de juego «Esconder»: Gamora juega a las escondidas detrás de un arbusto. Toby da una pista
// (el color de las flores, cuántas flores tiene o el número del letrero) y el niño toca el arbusto.
// Si se equivoca, de ese arbusto sale otro animalito y Toby repite la pista. Al encontrarla, Gamora salta.
// Datos: pista: 'color' | 'cantidad' | 'numero', elementos, rondas (arbustos por ronda), pedir, casi, final.
import {$, pick, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {mascotaGesto, montarMascotas} from '../toby.js';
import {C, DIBUJO, OVEJA, GALLINA, arbusto, numeral} from '../../temas/comun.js';

const AMIGOS = [DIBUJO.pollito(), OVEJA, GALLINA];

registrarTipo('esconder', (G, api) => {
  const L = G.L, cuantos = L.rondas[G.i], meta = api.objetivo(G, L.elementos), t = G.t;
  const otros = shuffle(L.elementos.filter(e => e !== meta)).slice(0, cuantos - 1);
  const flor = pick(L.colores || ['rosado']);
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'campo';
  const campo = document.createElement('div'); campo.className = 'campo'; box.appendChild(campo);
  const fila = document.createElement('div'); fila.className = 'arbustos' + (cuantos > 3 ? ' muchos' : ''); campo.appendChild(fila);

  let intentos = 0, listo = false;
  const amigos = shuffle(AMIGOS);
  const arbs = shuffle([meta, ...otros]).map((el, i) => {
    const b = document.createElement('button'); b.className = 'arbusto'; b.dataset.el = el;
    b.setAttribute('aria-label', 'arbusto');
    const dib = L.pista === 'color' ? arbusto(C[el], 3) : L.pista === 'cantidad' ? arbusto(C[flor], el) : arbusto(C[flor], 2);
    b.innerHTML = `<span class="asoma"></span>${dib}${L.pista === 'numero' ? `<span class="letrero">${numeral(el)}</span>` : ''}`;
    b.style.animationDelay = (i * 110) + 'ms';
    b.addEventListener('click', () => tocar(b));
    fila.appendChild(b); return b;
  });

  function tocar(b) {
    if (listo || G.t !== t || b.dataset.visto) return;
    SFX.susurro(); b.classList.remove('mueve'); void b.offsetWidth; b.classList.add('mueve');
    const el = L.pista === 'color' ? b.dataset.el : +b.dataset.el;
    if (el !== meta) {
      intentos++; b.dataset.visto = '1';
      const a = b.querySelector('.asoma'); a.innerHTML = amigos[intentos % amigos.length]; a.classList.add('sale');
      api.error(b, {atenuar: false}); setTimeout(() => b.classList.add('dim'), 2000);
      if (intentos >= 2) arbs.find(x => String(x.dataset.el) === String(meta))?.classList.add('hint');
      api.decir(L.casi(el, meta));
      return;
    }
    listo = true; arbs.forEach(x => x.classList.remove('hint'));
    const a = b.querySelector('.asoma');
    a.innerHTML = '<svg class="toby" data-toby data-mascota="gamora" data-base="feliz" aria-label="Gamora"></svg>';
    montarMascotas(a); a.classList.add('sale', 'gamora');
    setTimeout(() => { SFX.guau(); mascotaGesto('gamora', 'fiesta', 1500); }, 350);
    api.acierto(b, L.final(meta), L.clave ? L.clave(meta) : String(meta), intentos === 0);
  }

  api.mirar(fila);
  api.decir(L.pedir(meta));
});
