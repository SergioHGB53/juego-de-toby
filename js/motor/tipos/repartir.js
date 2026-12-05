// Tipo de juego «Repartir»: cosas grandes y pequeñas sueltas en el campo.
// Las grandes son para Gamora y las pequeñas para el pollito: el niño las arrastra (o toca la cosa y luego a quién va).
// Datos: cantidad (cosas por ronda), elementos ('grande|objeto|color' y 'pequeno|…'), dibujar(el), nombre(el), tam(el) → 'grande'|'pequeno', adj(el) → «grande», «pequeña».
import {$, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {montarMascotas, mascotaGesto} from '../toby.js';
import {arrastrable, ubicar} from '../arrastre.js';
import {DIBUJO, PLATO} from '../../temas/comun.js';

const QUIEN = {grande: 'Gamora', pequeno: 'el pollito'};
const cap = s => s[0].toUpperCase() + s.slice(1);

registrarTipo('repartir', (G, api) => {
  const L = G.L, t = G.t, n = L.cantidad[G.i] || 4;
  const grandes = shuffle(L.elementos.filter(e => L.tam(e) === 'grande')), chicos = shuffle(L.elementos.filter(e => L.tam(e) === 'pequeno'));
  const cosas = shuffle(Array.from({length: n}, (_, i) => (i % 2 ? chicos : grandes)[Math.floor(i / 2) % (i % 2 ? chicos : grandes).length]));
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'campo';
  const campo = document.createElement('div'); campo.className = 'campo'; box.appendChild(campo);

  // Gamora (grande) a la izquierda y el pollito (pequeño) a la derecha, cada uno con su plato.
  const fila = document.createElement('div'); fila.className = 'duenios'; campo.appendChild(fila);
  const duenios = ['grande', 'pequeno'].map(tam => {
    const d = document.createElement('div'); d.className = 'duenio destino ' + tam; d.dataset.tam = tam;
    d.setAttribute('aria-label', QUIEN[tam]);
    d.innerHTML = `${tam === 'grande' ? '<svg class="toby" data-toby data-mascota="gamora" data-base="atento" aria-hidden="true"></svg>' : `<span class="pollito-d">${DIBUJO.pollito()}</span>`}<div class="plato-d">${PLATO.fondo}<div class="dentro"></div>${PLATO.frente}</div>`;
    d.addEventListener('click', () => { if (elegida) soltar(elegida, d); else saluda(tam); });
    fila.appendChild(d); return d;
  });
  montarMascotas(fila);

  const puestos = shuffle([[4, 2], [26, 6], [50, 1], [72, 5], [14, 24], [40, 26], [62, 22], [80, 28]]).slice(0, cosas.length);
  let elegida = null, intentos = 0, errsCosa = 0, hechas = 0, listo = false;
  cosas.forEach((el, i) => {
    const o = document.createElement('div'); o.className = 'cosa ' + L.tam(el); o.innerHTML = L.dibujar(el); o.dataset.el = el;
    o.setAttribute('role', 'button'); o.setAttribute('aria-label', L.nombre(el));
    ubicar(o, ...puestos[i]); o.style.animationDelay = (i * 80) + 'ms';
    arrastrable(o, {destino: '.duenio', activo: () => !listo && !o.dataset.dentro, alEmpezar: api.mirar, alTocar: tocar, alSoltar: soltar});
    campo.appendChild(o);
  });

  function saluda(tam) {
    if (tam === 'grande') { SFX.guau(); mascotaGesto('gamora', 'cosquillas', 900); } else { SFX.pio(); salta(duenios[1]); }
  }
  function salta(d) { d.classList.remove('feliz'); void d.offsetWidth; d.classList.add('feliz'); }

  function tocar(o) {
    SFX.pop(); errsCosa = 0;
    if (elegida) elegida.classList.remove('elegida');
    elegida = o; o.classList.add('elegida');
    api.decir(`${cap(L.nombre(o.dataset.el))}. ¿Es para Gamora o para el pollito?`, {guardar: false});
  }

  function soltar(o, d) {
    if (listo || G.t !== t) return;
    if (elegida) { elegida.classList.remove('elegida'); elegida = null; }
    const el = o.dataset.el, tam = L.tam(el);
    o.style.transform = '';
    if (d.dataset.tam !== tam) {
      intentos++; errsCosa++; api.error(d, {atenuar: false});
      if (errsCosa >= 2) duenios.find(x => x.dataset.tam === tam).classList.add('hint');
      api.decir(`¡Casi! ${L.ese(el)} es ${L.adj(el)}. Las cosas ${tam === 'grande' ? 'grandes son para Gamora' : 'pequeñas son para el pollito'}.`);
      return;
    }
    errsCosa = 0; duenios.forEach(x => x.classList.remove('hint'));
    hechas++; o.dataset.dentro = '1'; o.style.left = ''; o.style.top = '';
    d.querySelector('.dentro').appendChild(o);
    SFX.cuenta(hechas);
    if (tam === 'grande') { mascotaGesto('gamora', 'feliz', 1000); setTimeout(() => SFX.guau(), 200); } else { salta(d); setTimeout(() => SFX.pio(), 150); }
    if (hechas < cosas.length) { api.decir(`¡${cap(L.adj(el))}, para ${QUIEN[tam]}!`, {guardar: false}); return; }
    listo = true;
    api.acierto(d, 'Las cosas grandes son para Gamora y las pequeñas para el pollito.', 'repartir', intentos === 0);
  }

  api.mirar(campo);
  api.decir(G.i === 0 ? L.pedir() : pick2());
  function pick2() { return shuffle(['Reparte otra vez: lo grande para Gamora, lo pequeño para el pollito.', '¡Más cosas! ¿Cuáles son grandes y cuáles pequeñas?'])[0]; }
});
