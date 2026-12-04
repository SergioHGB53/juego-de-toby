import {SFX} from './sonidos.js';
import {montarMascotas, mascotaGesto} from './toby.js';
import {numeral} from '../temas/comun.js';
// Arrastrar con el dedo (o el mouse) un elemento del campo hasta un destino.
// Si apenas se mueve cuenta como un toque. Al soltar, busca el destino que quedó bajo el dedo.
//   arrastrable(el, {destino: '.corral', activo: () => bool, alTocar(el), alSoltar(el, destinoOnull), alEmpezar(el)})
export function arrastrable(o, {destino, activo = () => true, alTocar, alSoltar, alEmpezar}) {
  let x0 = 0, y0 = 0, mov = false, id = null;
  o.addEventListener('pointerdown', e => {
    if (!activo(o)) return;
    id = e.pointerId; x0 = e.clientX; y0 = e.clientY; mov = false;
    try { o.setPointerCapture(id); } catch (err) { /* sin captura */ }
    o.classList.add('arrastrando'); alEmpezar?.(o);
  });
  o.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (Math.hypot(dx, dy) > 8) mov = true;
    if (mov) o.style.transform = `translate(${dx}px,${dy}px) scale(1.1)`;
  });
  o.addEventListener('pointerup', e => {
    if (e.pointerId !== id) return; id = null;
    o.classList.remove('arrastrando');
    if (!mov) { o.style.transform = ''; alTocar?.(o); return; }
    o.style.visibility = 'hidden';
    const debajo = document.elementFromPoint(e.clientX, e.clientY);
    o.style.visibility = '';
    const d = debajo?.closest?.(destino) || null;
    if (d) alSoltar(o, d); else o.style.transform = '';
  });
  o.addEventListener('pointercancel', e => { if (e.pointerId === id) { id = null; o.classList.remove('arrastrando'); o.style.transform = ''; } });
}

// Pone un elemento en el campo en porcentaje (x, y) del ancho y alto.
export const ubicar = (el, x, y) => { el.style.left = x + '%'; el.style.top = y + '%'; };

// Lleva a una mascota del campo al costado de un elemento (sin taparlo).
export function correrA(campo, gam, el, {abajo = false} = {}) {
  const a = campo.getBoundingClientRect(), b = el.getBoundingClientRect(), g = gam.getBoundingClientRect();
  const izq = b.left + b.width / 2 < a.left + a.width / 2;
  const xpx = (izq ? b.left : b.right) - a.left - g.width / 2;
  const x = xpx / a.width * 100, y = ((abajo ? b.bottom - g.height : b.top - g.height * .55) - a.top) / a.height * 100;
  gam.classList.toggle('izq', x < parseFloat(gam.style.left));
  gam.style.left = Math.max(0, Math.min(100 - g.width / a.width * 100, x)) + '%'; gam.style.top = Math.max(-6, y) + '%';
}

// Pone a Gamora dentro del campo de juego (tocarla la hace ladrar).
export function gamoraEnCampo(campo, x = 4, y = 8) {
  campo.insertAdjacentHTML('beforeend', '<svg class="toby campo-gamora" data-toby data-mascota="gamora" data-base="atento" aria-label="Gamora"></svg>');
  const gam = campo.querySelector('.campo-gamora');
  montarMascotas(campo, () => { SFX.guau(); mascotaGesto('gamora', 'cosquillas', 1000); });
  ubicar(gam, x, y);
  return gam;
}

// Número que flota sobre un grupo y salta cada vez que cambia.
export function flotar(cont, k) {
  cont.hidden = false; cont.innerHTML = numeral(k);
  cont.classList.remove('pop'); void cont.offsetWidth; cont.classList.add('pop');
}
