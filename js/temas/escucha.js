// Niveles «Toby escucha»: Toby muestra algo y el niño responde hablando (tipo «escuchar»).
// Sin micrófono se juegan tocando, por eso también llevan nombre/pedir/rondas como «elegir».
import {pick} from '../motor/util.js';
import {NUM} from './comun.js';

const MIC_ICONO = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#E5262A"/><rect x="38" y="18" width="24" height="40" rx="12" fill="#fff"/><path d="M28 48a22 22 0 0 0 44 0M50 70v12M38 82h24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`;
export const iconoEscucha = dibujo => `<svg viewBox="0 0 100 100">${dibujo.replace('<svg ', '<svg x="0" y="0" width="70" height="70" ')}${MIC_ICONO.replace('<svg ', '<svg x="52" y="52" width="46" height="46" ')}</svg>`;

// Palabras que valen para un número: «3», «tres» (y «un»/«una» para el uno).
export const dichoNumero = k => [String(k), NUM[k], ...(k === 1 ? ['un', 'una'] : [])];

export function escucha({id, titulo, tramo, elementos, rondas, sticker, hola, icono, dibujar, pregunta, respuestas, confirmar, decirla, nombre, pedir, clave}) {
  return {
    id, titulo, tramo, tipo: 'escuchar', rondas, sticker, hola, icono, intro: [], vuela: 'toby',
    elementos, dibujar, respuestas, confirmar, decirla, nombre, clave,
    pregunta: el => typeof pregunta === 'function' ? pregunta(el) : pick(pregunta),
    pedir
  };
}
