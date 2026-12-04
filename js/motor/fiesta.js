// Efectos de celebración: confeti, estrellitas, lluvia de confeti y globos.
import {reduce, pick} from './util.js';
import {CONFETI} from './iconos.js';

const centro = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const pieza = (cls, x, y, html = '') => {
  const d = document.createElement('i'); d.className = cls; d.style.left = x + 'px'; d.style.top = y + 'px'; d.innerHTML = html;
  document.body.appendChild(d); return d;
};
const ESTRELLA = c => `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.3l6.6-.8z" fill="${c}"/></svg>`;

// Explosión de confeti desde un elemento.
export function confeti(el, n = 26) {
  if (reduce || !el) return;
  const [cx, cy] = centro(el);
  for (let k = 0; k < n; k++) {
    const d = pieza('confetti', cx, cy); d.style.background = pick(CONFETI);
    const ang = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 160;
    d.animate([{transform: 'translate(0,0) rotate(0)', opacity: 1}, {transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist + 120}px) rotate(${Math.random() * 720}deg)`, opacity: 0}],
      {duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards'}).onfinish = () => d.remove();
  }
}
// Estrellitas que salen girando desde un elemento.
export function estrellas(el, n = 9) {
  if (reduce || !el) return;
  const [cx, cy] = centro(el);
  for (let k = 0; k < n; k++) {
    const d = pieza('chispa', cx - 16, cy - 16, ESTRELLA(pick(['#FFC21A', '#FFD21F', '#FF8A1C', '#fff'])));
    const ang = (k / n) * Math.PI * 2 + Math.random() * .4, dist = 80 + Math.random() * 70;
    d.animate([{transform: 'translate(0,0) scale(.3) rotate(0)', opacity: 1}, {transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist}px) scale(1.2) rotate(200deg)`, opacity: 1, offset: .7},
      {transform: `translate(${Math.cos(ang) * dist * 1.15}px,${Math.sin(ang) * dist * 1.15 + 20}px) scale(.6) rotate(260deg)`, opacity: 0}],
      {duration: 900 + Math.random() * 300, easing: 'ease-out', fill: 'forwards'}).onfinish = () => d.remove();
  }
}
// Lluvia de confeti en toda la pantalla.
export function lluvia(n = 70) {
  if (reduce) return;
  const w = innerWidth, h = innerHeight;
  for (let k = 0; k < n; k++) {
    const d = pieza('confetti', Math.random() * w, -20); d.style.background = pick(CONFETI);
    const dx = (Math.random() - .5) * 160;
    d.animate([{transform: 'translate(0,0) rotate(0)'}, {transform: `translate(${dx}px,${h + 40}px) rotate(${360 + Math.random() * 720}deg)`}],
      {duration: 1800 + Math.random() * 1800, delay: Math.random() * 900, easing: 'cubic-bezier(.3,.1,.6,1)', fill: 'backwards'}).onfinish = () => d.remove();
  }
}
// Globos que suben desde abajo.
export function globos(n = 7) {
  if (reduce) return;
  const w = innerWidth, h = innerHeight;
  for (let k = 0; k < n; k++) {
    const c = pick(CONFETI);
    const d = pieza('globo-fiesta', (k + .5) / n * w - 30 + (Math.random() - .5) * 40, h + 10,
      `<svg viewBox="0 0 60 110"><path d="M30 76q-5 14 2 32" stroke="#7A6F86" stroke-width="2" fill="none"/><ellipse cx="30" cy="38" rx="25" ry="32" fill="${c}"/><path d="M25 70h10l-5-6z" fill="${c}"/><ellipse cx="21" cy="25" rx="5" ry="10" fill="#fff" opacity=".45" transform="rotate(20 21 25)"/></svg>`);
    const sway = (Math.random() - .5) * 80;
    d.animate([{transform: 'translate(0,0) rotate(-4deg)'}, {transform: `translate(${sway}px,${-(h * .55)}px) rotate(5deg)`, offset: .5}, {transform: `translate(${-sway / 2}px,${-(h + 160)}px) rotate(-4deg)`}],
      {duration: 3800 + Math.random() * 1600, delay: k * 140, easing: 'ease-in', fill: 'backwards'}).onfinish = () => d.remove();
  }
}
