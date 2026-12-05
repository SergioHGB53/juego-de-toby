// Tipo de juego «Memoria»: cartas boca abajo (con una huella). El niño da vuelta dos;
// si son iguales quedan arriba y Gamora celebra; si no, Toby dice qué eran y se vuelven a tapar.
// Nunca hay error: es buscar y recordar. Si pasan varios intentos sin pareja, la pareja de la carta brilla un poco.
// Datos: rondas (parejas por tablero), elementos, cara(el, lado), nombre(el, lado), pareja(el) → frase al encontrarla,
// dos lados opcionales (dosCaras: true → la carta «b» muestra otra cosa, como el número y su cantidad).
import {$, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {mascotaGesto} from '../toby.js';
import {HUELLA} from '../../temas/comun.js';

const cap = s => s[0].toUpperCase() + s.slice(1);

registrarTipo('memoria', (G, api) => {
  const L = G.L, pares = L.rondas[G.i], t = G.t;
  const els = shuffle(L.elementos).slice(0, pares);
  const cartas = shuffle(els.flatMap(el => [{el, lado: 'a'}, {el, lado: L.dosCaras ? 'b' : 'a'}]));
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'memoria';
  const cols = pares <= 2 ? 2 : pares === 3 ? 3 : 4;
  const mesa = document.createElement('div'); mesa.className = 'cartas'; box.appendChild(mesa);
  mesa.style.setProperty('--cols', cols); mesa.style.setProperty('--filas', Math.ceil(cartas.length / cols));

  let abierta = null, bloqueo = false, encontradas = 0, fallos = 0, seguidos = 0;
  cartas.forEach(({el, lado}, i) => {
    const b = document.createElement('button'); b.className = 'carta'; b.dataset.el = el; b.style.animationDelay = (i * 70) + 'ms';
    b.setAttribute('aria-label', 'carta');
    b.innerHTML = `<span class="cara dorso">${HUELLA}</span><span class="cara frente">${L.cara(el, lado)}</span>`;
    b.addEventListener('click', () => tocar(b, el, lado));
    mesa.appendChild(b);
  });

  function tocar(b, el, lado) {
    if (bloqueo || G.t !== t || b.classList.contains('abierta')) return;
    SFX.pop(); b.classList.add('abierta'); api.mirar(b);
    box.querySelectorAll('.carta.hint').forEach(x => x.classList.remove('hint'));
    if (!abierta) {
      abierta = b;
      api.decir(cap(L.nombre(el, lado)) + '.', {guardar: false});
      // Ayuda suave después de varios intentos sin pareja.
      if (seguidos >= 3) [...box.querySelectorAll(`.carta[data-el="${el}"]:not(.abierta)`)].forEach(x => x.classList.add('hint'));
      return;
    }
    const a = abierta; abierta = null; bloqueo = true;
    if (a.dataset.el === String(el)) {
      encontradas++; seguidos = 0;
      setTimeout(() => { if (G.t !== t) return; a.classList.add('par'); b.classList.add('par'); SFX.brillo(); mascotaGesto('gamora', 'feliz', 1100); }, 250);
      if (encontradas === pares) { api.acierto(b, `${L.pareja(el)} ¡Encontraste todas las parejas!`, L.clave ? L.clave(el) : 'memoria', fallos <= pares); return; }
      SFX.cuenta(encontradas);
      api.decir(`${cap(L.nombre(el, lado))}. ${L.pareja(el)}`, {guardar: false});
      bloqueo = false;
      return;
    }
    fallos++; seguidos++;
    mascotaGesto('gamora', 'atento', 900);
    api.decir(`${cap(L.nombre(el, lado))}. No son iguales. ¡Sigue buscando!`, {guardar: false});
    setTimeout(() => { if (G.t !== t) return; a.classList.remove('abierta'); b.classList.remove('abierta'); bloqueo = false; }, 1600);
  }

  api.mirar(box);
  api.decir(pares === 2 && G.i === 0 ? 'Da vuelta dos cartas. ¡Busca las que son iguales!' : L.pedir(pares));
});
