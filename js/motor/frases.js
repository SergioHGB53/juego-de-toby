// Frases de Toby. «{, n}» se reemplaza por «, Mateo» algunas veces (no siempre, para que no canse).
import {P, nombreVoz} from './progreso.js';
import {pick} from './util.js';

// Palabra según cómo los padres indicaron que Toby le hable (niño o niña).
export const g = (m, f) => (P.perfil?.genero === 'a' ? f : m);

const ACIERTO = () => [
  '¡Muy bien{, n}!', '¡Excelente{, n}!', `¡Eres muy ${g('bueno', 'buena')}{, n}!`, '¡Bravo{, n}!',
  `¡Eres ${g('un campeón', 'una campeona')}{, n}!`, '¡Increíble{, n}!', '¡Así se hace{, n}!', '¡Fantástico!',
  '¡Qué inteligente eres{, n}!', '¡Lo hiciste genial{, n}!', '¡Súper bien!', '¡Bien hecho{, n}!', '¡Perfecto!', '¡Sí, sí, sí! ¡Muy bien!'
];
const CON_AYUDA = () => ['¡Eso es{, n}!', '¡Lo encontraste{, n}!', '¡Muy bien! Lo lograste.', '¡Bien! Así se hace.', '¡Sí! Ahí estaba.'];
const RACHA = () => [
  `¡Tres seguidas! ¡Eres ${g('un campeón', 'una campeona')}{, n}!`, '¡Otra más! ¡Estás imparable{, n}!',
  '¡Guau! ¡Lo estás haciendo increíble{, n}!', `¡Qué ${g('rápido', 'rápida')} eres{, n}!`
];
const FINAL = () => [`¡Eres ${g('un campeón', 'una campeona')}!`, '¡Toby está muy feliz!', '¡Qué gran trabajo!', '¡Lo hiciste muy bien!'];

let ultima = '';
export function frase(lista, prob = .55) {
  let f; do { f = pick(lista); } while (f === ultima && lista.length > 1);
  ultima = f;
  const n = nombreVoz();
  return f.replace(/\{, n\}/g, n && Math.random() < prob ? `, ${n}` : '');
}
export const elogio = aLaPrimera => frase(aLaPrimera ? ACIERTO() : CON_AYUDA());
export const elogioRacha = () => frase(RACHA(), .85);
export const elogioFinal = () => frase(FINAL());
