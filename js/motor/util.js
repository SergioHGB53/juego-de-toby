// Utilidades comunes.
export const $ = s => document.querySelector(s);
export const $$ = s => [...document.querySelectorAll(s)];
export const wait = ms => new Promise(r => setTimeout(r, ms));
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

// Cada cambio de pantalla abre una sesión nueva: las secuencias habladas de la anterior se detienen.
let n = 0;
export const sesion = {nueva: () => ++n, actual: () => n};

// Números del 21 al 99 en palabras (para la pregunta de adultos).
const U = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
const D = {2: 'veinte', 3: 'treinta', 4: 'cuarenta', 5: 'cincuenta', 6: 'sesenta', 7: 'setenta', 8: 'ochenta', 9: 'noventa'};
const VEINTI = ['', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
export function enPalabras(num) {
  const d = Math.floor(num / 10), u = num % 10;
  if (!u) return D[d];
  return d === 2 ? VEINTI[u] : `${D[d]} y ${U[u]}`;
}

// Edad a partir de la fecha de nacimiento (AAAA-MM-DD).
export function edadEnMeses(fecha, hoy = new Date()) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha || '');
  if (!m) return null;
  const [y, mo, d] = [+m[1], +m[2], +m[3]];
  let meses = (hoy.getFullYear() - y) * 12 + (hoy.getMonth() + 1 - mo);
  if (hoy.getDate() < d) meses--;
  return meses;
}
export function edadTexto(meses) {
  if (meses == null || meses < 0) return '';
  const a = Math.floor(meses / 12), m = meses % 12;
  const ta = a === 1 ? '1 año' : `${a} años`, tm = m === 1 ? '1 mes' : `${m} meses`;
  return a && m ? `${ta} y ${tm}` : a ? ta : tm;
}

// Tramos de edad: 1 = Inicial (3 a 4), 2 = Medio (4 a 5), 3 = Avanzado (5 a 6).
export const TRAMOS = {1: {nombre: 'Inicial', edad: '3 a 4 años', icono: '🐣'}, 2: {nombre: 'Medio', edad: '4 a 5 años', icono: '🐥'}, 3: {nombre: 'Avanzado', edad: '5 a 6 años', icono: '🐓'}};
export const tramoDeEdad = meses => meses == null || meses < 48 ? 1 : meses < 60 ? 2 : 3;
