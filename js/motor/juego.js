// Motor de juego común: intro, rondas, aciertos, errores con ayuda y final con estrellas.
// Cada tipo de juego (elegir, contar, relacionar…) solo arma la ronda; el resto lo pone este archivo.
//
// Un nivel se describe así (ver temas/colores.js):
//   {id, tramo: 1|2|3, tipo: 'elegir', icono: svg, sticker,
//    hola: texto o (nombre) => texto, intro: [elementos a presentar], muestra: el => svg, presentar: el => texto,
//    rondas: [opciones por ronda…], vuela: 'toby' | 'arriba' | 'ayudante' | 'atrapa', ayudante: svg, … datos propios del tipo}
// Con mascotas: {mascotas: ['gamora']} las pone a la derecha; con vuela: 'atrapa' la primera atrapa lo lanzado
// (color con colorDe(el)).
import {$, wait, pick, reduce, sesion} from './util.js';
import {decir} from './voz.js';
import {SFX, actx} from './sonidos.js';
import {datosTema, guardar, nombreVoz} from './progreso.js';
import {tobyFeliz, tobyAnimo, tobyMirar, montarMascotas, mascotaGesto, mascotaPresa, MASCOTAS} from './toby.js';
import {ICON} from './iconos.js';
import {g, elogio, elogioRacha} from './frases.js';
import {confeti, estrellas, lluvia} from './fiesta.js';

const TIPOS = {};
export const registrarTipo = (nombre, armarRonda) => { TIPOS[nombre] = armarRonda; };
export const tipo = nombre => TIPOS[nombre];

let G = null, H = {};
// H = {mostrar(id), resultado({tema, idx, estrellas, nuevo})}
export const configurarJuego = h => { H = h; };
export const salirDelJuego = () => { $('.go')?.remove(); G = null; };

export function iniciarNivel(tema, idx) {
  const L = tema.niveles[idx];
  G = {tema, L, idx, i: 0, errs: 0, racha: 0, t: sesion.nueva(), usados: {}, ultimo: null};
  $('.go')?.remove();
  H.mostrar('s-game');
  const h = $('#helper');
  // Gamora acompaña todos los niveles (salvo los que la tienen en el campo de juego).
  const ms = L.campo ? [] : (L.mascotas || []).includes('gamora') ? L.mascotas : ['gamora', ...(L.mascotas || [])];
  h.innerHTML = ms.map(q => `<svg class="toby" data-toby data-mascota="${q}" data-base="atento" aria-label="${MASCOTAS[q].nombre}"></svg>`).join('')
    + (L.ayudante ? `<span class="ayudante-obj">${L.ayudante}</span>` : '');
  h.dataset.n = ms.length; G.ms = ms;
  h.hidden = !h.innerHTML;
  $('#s-game').classList.toggle('escena-mascota', ms.length > 0);
  if (ms.length) montarMascotas(h, e => {
    const q = e.currentTarget.dataset.mascota; actx(); ladrar(q); mascotaGesto(q, 'cosquillas', 1000);
    decir(pick([`¡${MASCOTAS[q].nombre} está feliz!`, `¡Guau! ${MASCOTAS[q].nombre} te quiere mucho.`, `¡Ji, ji! A ${MASCOTAS[q].nombre} le dan cosquillas.`]), {guardar: false});
  });
  tobyMirar(null);
  puntos(); intro();
}
const vigente = t => G && t === G.t && t === sesion.actual();

function puntos() { $('#dots').innerHTML = G.L.rondas.map((_, i) => `<i class="${i < G.i ? 'done' : i === G.i ? 'now' : ''}"></i>`).join(''); }

async function intro() {
  const {t, L} = G, box = $('#options');
  box.innerHTML = ''; box.dataset.n = Math.min(L.intro?.length || 1, 3);
  (G.ms || []).forEach((q, k) => setTimeout(() => { if (vigente(t)) { ladrar(q); mascotaGesto(q, 'saluda', 1800); } }, 900 + k * 500));
  await decir(typeof L.hola === 'function' ? L.hola(nombreVoz()) : L.hola); if (!vigente(t)) return;
  for (const el of L.intro || []) {
    const b = document.createElement('button'); b.className = 'opt swatch'; b.setAttribute('aria-label', L.presentar(el)); b.innerHTML = L.muestra(el);
    b.addEventListener('click', () => { SFX.pop(); tobyMirar(b); decir(L.presentar(el), {guardar: false}); });
    box.appendChild(b); SFX.pop(); tobyMirar(b);
    await decir(L.presentar(el)); if (!vigente(t)) return; await wait(250);
  }
  const go = document.createElement('button'); go.className = 'big round go'; go.setAttribute('aria-label', 'A jugar'); go.innerHTML = ICON.play;
  go.addEventListener('click', () => { SFX.pop(); go.remove(); ronda(); });
  $('#s-game').appendChild(go); tobyMirar(go);
  decir(`¿${g('Listo', 'Lista')}? ¡A jugar!`);
}

function ronda() {
  if (!G) return;
  if (G.i >= G.L.rondas.length) return terminar();
  puntos();
  TIPOS[G.L.tipo || 'elegir'](G, api);
}

// Lo que cada tipo de juego puede usar.
export const api = {
  decir,
  mirar: tobyMirar,
  // Lanza un objeto (sin contar como acierto todavía), con el vuelo del nivel.
  lanzar: b => volar(b, G.L.vuela, G.L),
  // Elige el elemento objetivo repartiendo parejo y sin repetir el anterior.
  objetivo(G, pool) {
    const p = pool.filter(c => c !== G.ultimo).length ? pool.filter(c => c !== G.ultimo) : pool;
    const min = Math.min(...p.map(c => G.usados[c] || 0));
    const el = pick(p.filter(c => (G.usados[c] || 0) === min));
    G.ultimo = el; G.usados[el] = (G.usados[el] || 0) + 1;
    return el;
  },
  // Acierto: estadística, sonido, Toby feliz, confeti y estrellitas, felicitación con lo aprendido.
  // Cada tres aciertos seguidos a la primera: lluvia de confeti y aplausos.
  async acierto(b, frase, clave, aLaPrimera) {
    const t = G.t, {tema, L} = G;
    const d = datosTema(tema.id), s = d.stats[clave] || (d.stats[clave] = {ok: 0, help: 0});
    aLaPrimera ? s.ok++ : s.help++; guardar();
    G.racha = aLaPrimera ? G.racha + 1 : 0;
    const fiesta = G.racha > 0 && G.racha % 3 === 0;
    actx(); SFX.ok(); SFX.brillo(); tobyMirar(b); tobyFeliz();
    volar(b, L.vuela, L); if (L.vuela !== 'atrapa') { confeti(b); estrellas(b); (G.ms || []).forEach((q, k) => setTimeout(() => { mascotaGesto(q, 'feliz', 1300); if (!k) ladrar(q); }, 150 + k * 120)); }
    if (fiesta) { setTimeout(() => { lluvia(45); SFX.aplausos(1.4); }, 250); }
    const e = fiesta ? elogioRacha() : elogio(aLaPrimera);
    const texto = fiesta || Math.random() < .7 ? `${e} ${frase}` : `¡Sí! ${frase} ${e}`;
    await decir(texto); if (!vigente(t)) return;
    G.i++; puntos(); await wait(300); if (!vigente(t)) return;
    ronda();
  },
  // Error: nunca «perdiste». Se sacude, se atenúa y Toby anima.
  error(b, {atenuar = true} = {}) {
    G.errs++; G.racha = 0; actx(); SFX.no(); tobyMirar(b); tobyAnimo(); (G.ms || []).forEach(q => mascotaGesto(q, 'animo', 1400));
    b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
    if (atenuar) setTimeout(() => b.classList.add('dim'), 450);
  }
};

async function terminar() {
  const {tema, L, idx, errs} = G, d = datosTema(tema.id);
  const est = errs <= 1 ? 3 : errs <= 3 ? 2 : 1;
  d.estrellas[L.id] = Math.max(d.estrellas[L.id] || 0, est);
  const nuevo = !d.stickers.includes(L.id); if (nuevo) d.stickers.push(L.id);
  guardar(); G = null;
  H.resultado({tema, idx, estrellas: est, nuevo});
}

function volar(b, modo = 'toby', L = {}) {
  if (modo === 'nada') return;
  const svg = b.querySelector('svg'), r = b.getBoundingClientRect();
  if (reduce || !svg) { b.style.visibility = 'hidden'; return; }
  const clon = svg.cloneNode(true);
  Object.assign(clon.style, {position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', zIndex: 15, pointerEvents: 'none'});
  document.body.appendChild(clon); b.style.visibility = 'hidden';
  let kf;
  if (modo === 'atrapa') return lanzar(b, clon, r, L);
  if (modo === 'arriba') { SFX.boom(); kf = [{transform: 'translate(0,0) scale(1)'}, {transform: 'translate(0,-30px) scale(1.25)', offset: .25}, {transform: 'translate(0,-30px) scale(1.5)', opacity: 0}]; }
  else {
    const dest = (modo === 'ayudante' ? ($('#helper .ayudante-obj') || $('#helper')) : $('#game-toby')).getBoundingClientRect();
    const dx = dest.left + dest.width / 2 - (r.left + r.width / 2), dy = dest.top + dest.height * .7 - (r.top + r.height / 2);
    kf = [{transform: 'translate(0,0) scale(1) rotate(0)'}, {transform: `translate(${dx * .5}px,${dy * .5 - 80}px) scale(.8) rotate(180deg)`}, {transform: `translate(${dx}px,${dy}px) scale(.3) rotate(360deg)`, opacity: .2}];
  }
  clon.animate(kf, {duration: modo === 'arriba' ? 650 : 900, easing: 'ease-in-out', fill: 'forwards'}).onfinish = () => clon.remove();
}

// Lanza lo tocado en curva hasta la boca de la mascota, que salta y lo atrapa.
function lanzar(b, clon, r, L) {
  const q = L.mascotas[0], m = document.querySelector(`#helper [data-mascota="${q}"]`);
  if (!m) { clon.remove(); return; }
  const a = m.getBoundingClientRect();
  const bx = a.left + a.width * .5, by = a.top + a.height * (108 / 240); // boca en el dibujo (200×240)
  const dx = bx - (r.left + r.width / 2), dy = by - (r.top + r.height / 2), alto = Math.max(140, Math.abs(dx) * .45);
  tobyMirar(b, q); SFX.lanza();
  setTimeout(() => mascotaGesto(q, 'atrapa', 950), 220);
  clon.animate([
    {transform: 'translate(0,0) scale(1) rotate(0)'},
    {transform: `translate(${dx * .5}px,${dy * .5 - alto}px) scale(.55) rotate(300deg)`, offset: .5},
    {transform: `translate(${dx}px,${dy}px) scale(.16) rotate(600deg)`}
  ], {duration: 720, easing: 'cubic-bezier(.35,.1,.45,1)', fill: 'forwards'}).onfinish = () => {
    clon.remove(); SFX.atrapa();
    mascotaPresa(q, L.colorDe ? L.colorDe(b.dataset.el) : '#999', 1700);
    estrellas(m, 8); confeti(m, 20); tobyMirar(null, q);
    setTimeout(() => { ladrar(q); mascotaGesto(q, 'feliz', 1300); }, 1100);
  };
}

const ladrar = q => SFX.ladrido(MASCOTAS[q]?.ladrido);
