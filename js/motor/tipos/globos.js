// Tipo de juego «Globos»: los globos suben por el cielo y el niño revienta solo los que pide Toby
// (de un color, con un número o con una letra). Arriba flota cuántos lleva. Gamora salta con cada ¡pum!
// Datos: elementos (lo pedido), marca: 'color' | 'numero' | 'vocal', colores, cantidades, lento,
//        pedir(n, meta), nombre(meta) (para «Ese globo es…»).
import {$, pick, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {mascotaGesto} from '../toby.js';
import {gamoraEnCampo, flotar} from '../arrastre.js';
import {confeti} from '../fiesta.js';
import {C, NUM, DIBUJO, numeral, letra} from '../../temas/comun.js';

const cap = s => s[0].toUpperCase() + s.slice(1);

registrarTipo('globos', (G, api) => {
  const L = G.L, meta = api.objetivo(G, L.elementos), n = pick(L.cantidades), t = G.t;
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'campo';
  const campo = document.createElement('div'); campo.className = 'campo cielo'; box.appendChild(campo);
  const cont = document.createElement('div'); cont.className = 'contador arriba'; cont.hidden = true; campo.appendChild(cont);
  gamoraEnCampo(campo, 2, 70).classList.add('abajo');

  // Qué lleva cada globo: color (y marca, si el nivel usa números o letras).
  const otros = L.elementos.filter(e => e !== meta);
  const nuevo = () => {
    const toca = Math.random() < .45 || !campo.querySelector(`.globo-v[data-el="${meta}"]`);
    const el = toca ? meta : pick(otros);
    const color = L.marca === 'color' ? el : pick(L.colores);
    return {el, color};
  };
  let k = 0, intentos = 0, listo = false, carril = 0;
  const carriles = shuffle([3, 20, 37, 54, 70]);
  function soltarGlobo(avance = 0) {
    if (listo || G.t !== t || !campo.isConnected) return;
    const {el, color} = nuevo();
    const g = document.createElement('button'); g.className = 'globo-v'; g.dataset.el = el;
    g.setAttribute('aria-label', 'globo');
    g.innerHTML = DIBUJO.globo(C[color]) + (L.marca === 'numero' ? `<span class="marca">${numeral(el, 'blanco')}</span>` : L.marca === 'vocal' ? `<span class="marca">${letra(el, 'blanco')}</span>` : '');
    g.style.left = (carriles[carril++ % carriles.length] + Math.random() * 6) + '%';
    campo.appendChild(g);
    const alto = campo.getBoundingClientRect().height + g.getBoundingClientRect().height + 20;
    const dur = (L.lento ? 11000 : 8500) + Math.random() * 2500;
    const a = g.animate([{transform: 'translateY(0) rotate(-3deg)'}, {transform: `translateY(${-alto / 2}px) rotate(3deg)`}, {transform: `translateY(${-alto}px) rotate(-3deg)`}], {duration: dur, easing: 'linear'});
    a.currentTime = avance * dur;
    a.onfinish = () => g.remove();
    g.addEventListener('pointerdown', () => tocar(g, a));
  }
  [.62, .42, .22, .05].forEach(p => soltarGlobo(p));
  const timer = setInterval(() => {
    if (listo || G.t !== t || !campo.isConnected) { clearInterval(timer); return; }
    if (campo.querySelectorAll('.globo-v:not(.pum)').length < 6) soltarGlobo();
  }, 1300);

  function tocar(g, a) {
    if (listo || G.t !== t || g.classList.contains('pum')) return;
    const el = g.dataset.el;
    if (el !== String(meta)) {
      intentos++; api.error(g, {atenuar: false});
      api.decir(`¡Casi! ${L.nombre(el)}. ${L.busca(meta)}`);
      return;
    }
    a.pause(); g.classList.add('pum'); SFX.boom(); confeti(g, 18); setTimeout(() => g.remove(), 400);
    k++; flotar(cont, k); SFX.cuenta(k);
    mascotaGesto('gamora', 'atrapa', 900); setTimeout(() => SFX.guau(), 250);
    if (k < n) { api.decir(`¡Pum! ${cap(NUM[k])}.`, {guardar: false}); return; }
    listo = true; clearInterval(timer);
    api.acierto(cont, L.final(n, meta), L.clave ? L.clave(n, meta) : String(meta), intentos === 0);
  }

  api.mirar(campo);
  api.decir(L.pedir(n, meta));
});
