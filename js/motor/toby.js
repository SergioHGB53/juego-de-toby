// Toby, la mascota: un perrito sentado, de cuerpo entero, con partes que se mueven por separado.
// Estados de base (según la pantalla): reposo, atento, fiesta.
// Gestos pasajeros: feliz, animo, saluda, cosquillas. Además: hablando (mueve la boca) y mirar (ojos).
import {GAMORA} from './mascotas/gamora.js';
import {poodle} from './mascotas/poodle.js';
import {yorkie} from './mascotas/yorkie.js';

const C = {pelo: '#E9A863', mancha: '#C98543', crema: '#F8DDB8', oreja: '#8A5A34', tinta: '#2A1B12'};

const DIBUJO = `
<ellipse class="tb-sombra" cx="100" cy="236" rx="60" ry="6" fill="#000" opacity=".12"/>
<g class="tb-todo">
  <g class="tb-cola"><path d="M138 200C170 196 182 168 170 144" stroke="${C.mancha}" stroke-width="14" fill="none" stroke-linecap="round"/></g>
  <g class="tb-cuerpo">
    <ellipse cx="100" cy="182" rx="50" ry="52" fill="${C.pelo}"/>
    <ellipse cx="100" cy="192" rx="31" ry="37" fill="${C.crema}"/>
    <ellipse cx="62" cy="225" rx="24" ry="12" fill="${C.pelo}"/><ellipse cx="138" cy="225" rx="24" ry="12" fill="${C.pelo}"/>
    <path d="M53 228v-6M62 229v-7M71 228v-6M129 228v-6M138 229v-7M147 228v-6" stroke="${C.mancha}" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <path d="M68 134q32 16 64 0" stroke="#E5262A" stroke-width="10" fill="none" stroke-linecap="round"/>
  <circle cx="100" cy="148" r="7.5" fill="#FFD21F" stroke="#C79A00" stroke-width="2"/>
  <g class="tb-cabeza">
    <g class="tb-oreja tb-oreja-i"><ellipse cx="50" cy="74" rx="18" ry="36" fill="${C.oreja}" transform="rotate(22 50 74)"/></g>
    <g class="tb-oreja tb-oreja-d"><ellipse cx="150" cy="74" rx="18" ry="36" fill="${C.oreja}" transform="rotate(-22 150 74)"/></g>
    <circle cx="100" cy="80" r="50" fill="${C.pelo}"/>
    <ellipse cx="81" cy="69" rx="18" ry="16" fill="${C.mancha}"/>
    <ellipse cx="100" cy="105" rx="31" ry="21" fill="${C.crema}"/>
    <g class="tb-mejillas"><ellipse cx="69" cy="97" rx="8" ry="5" fill="#FF8FA3"/><ellipse cx="131" cy="97" rx="8" ry="5" fill="#FF8FA3"/></g>
    <path class="tb-cejas" d="M73 53q9-7 18-2M109 51q9-5 18 2" stroke="#7A4A22" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <g class="tb-mirar"><g class="tb-ojos">
      <circle cx="84" cy="73" r="7.5" fill="${C.tinta}"/><circle cx="86.8" cy="70.2" r="2.6" fill="#fff"/>
      <circle cx="116" cy="73" r="7.5" fill="${C.tinta}"/><circle cx="118.8" cy="70.2" r="2.6" fill="#fff"/>
    </g></g>
    <path class="tb-ojos-feliz" d="M76 76q8-11 16 0M108 76q8-11 16 0" stroke="${C.tinta}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="93" rx="10" ry="7" fill="${C.tinta}"/><ellipse cx="96.5" cy="90.8" rx="3.2" ry="1.8" fill="#fff" opacity=".55"/>
    <path class="tb-sonrisa" d="M100 100v5M88 105q12 10 24 0" stroke="${C.tinta}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g class="tb-boca"><path d="M86 103q14 27 28 0z" fill="#7A2F3A" stroke="${C.tinta}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="100" cy="117" rx="8" ry="5" fill="#FF7B8A"/></g>
    <g class="tb-gorro"><path d="M100 2L83 38h34z" fill="#8E3FC2"/><path d="M93 17h14M88 28h24" stroke="#FFD21F" stroke-width="4"/><circle cx="100" cy="3" r="6" fill="#FF7A1A"/></g>
  </g>
  <g class="tb-brazo tb-brazo-i"><path d="M78 150C66 170 67 196 72 213" stroke="${C.pelo}" stroke-width="22" fill="none" stroke-linecap="round"/><ellipse cx="72" cy="216" rx="14" ry="10" fill="${C.crema}"/></g>
  <g class="tb-brazo tb-brazo-d"><path d="M122 150C134 170 133 196 128 213" stroke="${C.pelo}" stroke-width="22" fill="none" stroke-linecap="round"/><ellipse cx="128" cy="216" rx="14" ry="10" fill="${C.crema}"/></g>
</g>`;

// Las mascotas: Toby (el guía) y los perritos de la familia. ladrido: grande, mediano, chico.
export const MASCOTAS = {
  toby: {nombre: 'Toby', dibujo: DIBUJO, ladrido: 'toby'},
  gamora: {nombre: 'Gamora', dibujo: GAMORA, ladrido: 'grande'},
  perla: {nombre: 'Perla', dibujo: poodle({pelo: '#FBF8F3', sombra: '#DCD3C6', hocico: '#F2EBE0', perlas: true}), ladrido: 'mediano'},
  aurora: {nombre: 'Aurora', dibujo: poodle({pelo: '#EDB98C', sombra: '#CF9566', hocico: '#F6D3B3', collar: '#FF6FA3', mono: '#FF6FA3'}), ladrido: 'mediano'},
  rosita: {nombre: 'Rosita', dibujo: yorkie({mono: '#FF6FA3', collar: '#FF6FA3'}), ladrido: 'chico'},
  dulce: {nombre: 'Dulce', dibujo: yorkie({mono: '#8E3FC2', collar: '#8E3FC2'}), ladrido: 'chico'}
};
const ESTADOS = ['reposo', 'atento', 'fiesta', 'feliz', 'animo', 'saluda', 'cosquillas', 'atrapa'];
const timers = new WeakMap();
const quien = t => t.dataset.mascota || 'toby';
const visibles = (q = 'toby') => [...document.querySelectorAll('.screen:not([hidden]) [data-toby]')].filter(t => quien(t) === q);

function poner(t, e) { ESTADOS.forEach(x => t.classList.toggle('e-' + x, x === e)); }

// Dibuja las mascotas de un contenedor (data-toby; data-mascota elige cuál, por defecto Toby).
export function montarMascotas(root, alTocar) {
  root.querySelectorAll('[data-toby]').forEach(s => {
    s.setAttribute('viewBox', '0 0 200 240');
    s.innerHTML = (MASCOTAS[quien(s)] || MASCOTAS.toby).dibujo;
    poner(s, s.dataset.base || 'reposo');
    if (alTocar) s.addEventListener('click', alTocar);
  });
}
export const montarToby = alTocar => montarMascotas(document, alTocar);

// Gesto pasajero de una mascota; después vuelve al estado de base de su pantalla.
export function mascotaGesto(q, e, ms = 1300) {
  visibles(q).forEach(t => {
    clearTimeout(timers.get(t));
    poner(t, ''); void t.getBoundingClientRect(); poner(t, e);
    timers.set(t, setTimeout(() => poner(t, t.dataset.base || 'reposo'), ms));
  });
}
export const tobyGesto = (e, ms) => mascotaGesto('toby', e, ms);
export const tobyFeliz = () => tobyGesto('feliz', 1400);
export const tobyAnimo = () => tobyGesto('animo', 1600);
export const tobySaluda = () => tobyGesto('saluda', 1800);
export const tobyCosquillas = () => tobyGesto('cosquillas', 1000);
export const tobyHablando = on => visibles('toby').forEach(t => t.classList.toggle('hablando', on));
// Muestra algo atrapado en la boca (Gamora con la piedra) durante un rato.
export function mascotaPresa(q, color, ms = 1500) {
  visibles(q).forEach(t => {
    const p = t.querySelector('.tb-presa-p'); if (!p) return;
    p.setAttribute('fill', color); t.classList.add('con-presa');
    setTimeout(() => t.classList.remove('con-presa'), ms);
  });
}
// Mueve los ojos hacia un elemento de la pantalla (o al centro si no hay).
export function tobyMirar(el, q = 'toby') {
  visibles(q).forEach(t => {
    const m = t.querySelector('.tb-mirar'); if (!m) return;
    if (!el) { m.style.setProperty('--mx', '0px'); m.style.setProperty('--my', '0px'); return; }
    const a = t.getBoundingClientRect(), b = el.getBoundingClientRect();
    const dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height * .3);
    const d = Math.hypot(dx, dy) || 1;
    m.style.setProperty('--mx', (dx / d * 4).toFixed(1) + 'px'); m.style.setProperty('--my', (dy / d * 3.5).toFixed(1) + 'px');
  });
}
