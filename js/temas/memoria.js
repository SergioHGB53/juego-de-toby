// Tema Memoria: dar vuelta cartas y encontrar las parejas.
// Colores y los perritos para empezar; después figuras, número con su cantidad y figuras de colores parecidas.
import {C, DIBUJO, NUM, numeral, grupo, cuantos, FIGURAS, figura, nombreFigura} from './comun.js';
import {MASCOTAS} from '../motor/toby.js';
import {PROPIO} from './figuras.js';

const NUM_COLOR = {1: 'rojo', 2: 'azul', 3: 'amarillo', 4: 'verde', 5: 'morado'};
const PELOTA = {sust: 'pelota', plural: 'pelotas'};
// Sin Dulce: se parece mucho a Rosita (solo cambia el color del moño) y confunde.
const PERRITOS = Object.keys(MASCOTAS).filter(q => q !== 'dulce');
const perrito = q => `<svg viewBox="0 0 200 240">${MASCOTAS[q].dibujo}</svg>`;

function memoria({id, titulo, tramo, elementos, cara, nombre, pareja, dosCaras = false, rondas, sticker, hola, icono}) {
  return {
    id, titulo, tramo, tipo: 'memoria', rondas, sticker, hola, intro: [], vuela: 'nada',
    icono, elementos, cara, nombre, pareja, dosCaras,
    pedir: p => `Hay ${NUM[p]} parejas escondidas. ¡Búscalas!`,
    clave: () => 'parejas'
  };
}

const cartaIcono = (a, b) => `<svg viewBox="0 0 100 100"><rect x="6" y="14" width="42" height="60" rx="8" fill="#5B6BE0" transform="rotate(-8 27 44)"/><g transform="rotate(8 71 54)"><rect x="50" y="24" width="42" height="60" rx="8" fill="#fff" stroke="#5B6BE0" stroke-width="4"/>${a.replace('<svg ', '<svg x="55" y="36" width="32" height="36" ')}</g>${b || ''}</svg>`;

export default {
  id: 'memoria',
  nombre: 'Memoria',
  decir: '¡Memoria!',
  saludo: n => `¡Vamos a jugar a la memoria, ${n}! Elige un juego.`,
  tinte: '#E2E6FF', tono: '#A6AEEB',
  icono: `<svg viewBox="0 0 100 100"><rect x="10" y="18" width="38" height="56" rx="8" fill="#5B6BE0" transform="rotate(-8 29 46)"/><path d="M22 40q7-8 14 0" stroke="#fff" stroke-width="4" fill="none" transform="rotate(-8 29 46)"/><rect x="52" y="26" width="38" height="56" rx="8" fill="#fff" stroke="#5B6BE0" stroke-width="4" transform="rotate(8 71 54)"/><path d="M71 40l4.5 9 10 1.4-7.2 7 1.7 10L71 62.6 62 67.4l1.7-10-7.2-7 10-1.4z" fill="#FFC21A" transform="rotate(8 71 54)"/></svg>`,
  niveles: [
    memoria({id: 'memo-colores', titulo: 'Parejas de colores', tramo: 1, elementos: ['rojo', 'azul', 'amarillo', 'verde', 'naranja', 'morado'],
      cara: c => DIBUJO.muestra(C[c]), nombre: c => C[c].m, pareja: c => `¡Dos ${C[c].mp}! Son iguales.`,
      rondas: [2, 2, 3, 3], sticker: '🃏', icono: cartaIcono(DIBUJO.muestra(C.rojo)),
      hola: n => `¡Hola, ${n}! Las cartas están dadas vuelta. Toca dos y busca las del mismo color.`}),
    memoria({id: 'memo-perritos', titulo: 'Parejas de perritos', tramo: 1, elementos: PERRITOS,
      cara: perrito, nombre: q => MASCOTAS[q].nombre, pareja: q => `¡Dos ${MASCOTAS[q].nombre}! Son iguales.`,
      rondas: [2, 3, 3, 4], sticker: '🐶', icono: cartaIcono(perrito('gamora')),
      hola: n => `${n}, Toby, Gamora y sus amigos se escondieron en las cartas. ¡Encuentra las parejas!`}),
    memoria({id: 'memo-figuras', titulo: 'Parejas de figuras', tramo: 2, elementos: Object.keys(FIGURAS),
      cara: f => figura(f, PROPIO[f]), nombre: f => nombreFigura(f), pareja: f => `¡Dos ${FIGURAS[f].plural}! Son iguales.`,
      rondas: [3, 3, 4, 4], sticker: '🔷', icono: cartaIcono(figura('estrella', 'naranja')),
      hola: n => `${n}, ahora las cartas tienen figuras. Busca las que son iguales.`}),
    memoria({id: 'memo-numeros', titulo: 'Número y cantidad', tramo: 2, elementos: [1, 2, 3, 4, 5], dosCaras: true,
      cara: (k, lado) => lado === 'a' ? numeral(k) : grupo(k, DIBUJO.pelota(C[NUM_COLOR[k]])),
      nombre: (k, lado) => lado === 'a' ? `el número ${NUM[k]}` : k === 1 ? 'una pelota' : `${NUM[k]} ${PELOTA.plural}`,
      pareja: k => `¡El ${NUM[k]} y ${k === 1 ? 'una pelota' : NUM[k] + ' pelotas'}! Van juntos.`,
      rondas: [3, 3, 4, 4], sticker: '🔢', icono: cartaIcono(numeral(3)),
      hola: n => `${n}, este juego es distinto: junta cada número con sus pelotas. El tres va con tres pelotas.`}),
    memoria({id: 'memo-figuras-colores', titulo: 'Figuras de colores', tramo: 2,
      elementos: ['circulo', 'cuadrado', 'triangulo'].flatMap(f => ['rojo', 'azul', 'amarillo'].map(c => `${f}-${c}`)),
      cara: el => figura(...el.split('-')), nombre: el => nombreFigura(...el.split('-')),
      pareja: el => { const [f, c] = el.split('-'), F = FIGURAS[f]; return `¡Son iguales! ${cuantos(2, {sust: F.m, plural: F.plural, g: F.g}, c)[0].toUpperCase() + cuantos(2, {sust: F.m, plural: F.plural, g: F.g}, c).slice(1)}.`; },
      rondas: [4, 4, 4], sticker: '🧠', icono: cartaIcono(figura('triangulo', 'azul')),
      hola: n => `${n}, ¡ojo! Hay figuras parecidas. Fíjate en la figura y en el color.`})
  ],
  estadistica: k => k === 'parejas' && {etiqueta: 'Parejas', muestra: '<span class="sw">🃏</span>'},
  orden: ['parejas']
};
