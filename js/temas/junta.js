// Tema «Junta tres»: tablero de 3 en línea (tipo «combinar») con figuras de colores, pelotas, números y vocales.
// Cada nivel ganado agrega algo al patio de Toby, que se ve en el mapa del tema.
import {C, DIBUJO, NUM, FIGURAS, figura, cuantos, numeral, letra} from './comun.js';

const fig = k => k.split('-');
const FIGS = {
  dibujar: k => figura(...fig(k)),
  cuantas: (k, n) => { const [f, c] = fig(k), F = FIGURAS[f]; return cuantos(n, {sust: F.m, plural: F.plural, g: F.g}, c); }
};
const PELOTAS = {
  dibujar: c => DIBUJO.pelota(C[c]),
  cuantas: (c, n) => cuantos(n, {sust: 'pelota', plural: 'pelotas', g: 'f'}, c)
};
const NUMEROS = {
  dibujar: k => numeral(+k),
  cuantas: (k, n) => n === 1 ? `un número ${NUM[+k]}` : `${NUM[n]} números ${NUM[+k]}`,
  clave: k => k
};
const LETRAS = {
  dibujar: v => letra(v),
  cuantas: (v, n) => n === 1 ? `una letra ${v}` : `${NUM[n]} letras ${v}`
};

const COMO = 'Desliza una pieza con el dedo para cambiarla con la de al lado. ¡Cuando hay tres iguales en fila, revientan!';
function nivel({id, titulo, tramo, juego, piezas, filas = 5, cols = 5, rondas, premio, icono, hola}) {
  return {id, titulo, tramo, tipo: 'combinar', vuela: 'nada', intro: [], sticker: premio, ...juego, piezas, filas, cols, rondas, icono, hola};
}
const fila3 = dibujos => `<svg viewBox="0 0 100 100">${dibujos.map((d, i) => d.replace('<svg ', `<svg x="${1 + i * 33}" y="34" width="32" height="32" `)).join('')}</svg>`;

// El patio de Toby: cada premio tiene su lugar. Los que faltan no se muestran.
const PATIO = [
  {premio: '🏠', x: 14, y: 46, tam: 30},
  {premio: '🌳', x: 84, y: 40, tam: 30},
  {premio: '🛝', x: 50, y: 58, tam: 22},
  {premio: '🌻', x: 30, y: 82, tam: 16},
  {premio: '⛲', x: 72, y: 76, tam: 20},
  {premio: '⚽', x: 50, y: 88, tam: 12},
  {premio: '🦋', x: 60, y: 22, tam: 12}
];

// Sol, nubes y reja del patio (siempre están).
const FONDO = `<svg class="patio-fondo" viewBox="0 0 200 100" preserveAspectRatio="none"><circle cx="178" cy="14" r="10" fill="#FFD21F"/><ellipse cx="30" cy="14" rx="14" ry="6" fill="#fff"/><ellipse cx="120" cy="10" rx="12" ry="5" fill="#fff"/>${Array.from({length: 21}, (_, i) => `<rect x="${i * 10 + 2}" y="32" width="5" height="16" rx="2" fill="#fff" stroke="#D9C9A8" stroke-width=".6"/>`).join('')}<rect x="0" y="36" width="200" height="3" fill="#fff"/><rect x="0" y="43" width="200" height="3" fill="#fff"/></svg>`;

const niveles = [
  nivel({id: 'junta-figuras', titulo: 'Figuras en fila', tramo: 1, juego: FIGS, piezas: ['circulo-rojo', 'cuadrado-azul', 'triangulo-amarillo'], rondas: [3, 4, 5], premio: '🏠',
    icono: fila3([figura('circulo', 'rojo'), figura('circulo', 'rojo'), figura('circulo', 'rojo')]),
    hola: n => `¡Hola, ${n}! Vamos a armar el patio de Toby. ${COMO} Si juntas lo que te pido, ganas una casita para el patio.`}),
  nivel({id: 'junta-pelotas', titulo: 'Pelotas de colores', tramo: 1, juego: PELOTAS, piezas: ['rojo', 'azul', 'amarillo', 'verde'], rondas: [4, 5, 6], premio: '🌳',
    icono: fila3([DIBUJO.pelota(C.azul), DIBUJO.pelota(C.azul), DIBUJO.pelota(C.azul)]),
    hola: n => `${n}, ahora hay pelotas de colores. Junta las que te pido y contamos juntos. ¡Ganas un árbol para el patio!`}),
  nivel({id: 'junta-numeros', titulo: 'Números en fila', tramo: 1, juego: NUMEROS, piezas: ['1', '2', '3'], rondas: [3, 4, 5], premio: '🛝',
    icono: fila3([numeral(2), numeral(2), numeral(2)]),
    hola: n => `${n}, ahora las piezas son números. Escucha qué número hay que juntar. ¡El premio es un resbalín!`}),
  nivel({id: 'junta-vocales', titulo: 'Vocales en fila', tramo: 1, juego: LETRAS, piezas: ['a', 'e', 'i'], rondas: [3, 4, 5], premio: '🌻',
    icono: fila3([letra('a'), letra('a'), letra('a')]),
    hola: n => `${n}, ahora las piezas son letras. Escucha qué letra hay que juntar. ¡Ganas flores para el patio!`}),
  nivel({id: 'junta-figuras-mas', titulo: 'Más figuras', tramo: 2, juego: FIGS, piezas: ['circulo-rojo', 'cuadrado-azul', 'triangulo-amarillo', 'estrella-verde'], filas: 6, cols: 6, rondas: [5, 6, 7], premio: '⛲',
    icono: fila3([figura('estrella', 'verde'), figura('estrella', 'verde'), figura('estrella', 'verde')]),
    hola: n => `${n}, el tablero creció y hay una figura nueva: la estrella. ¡Ganas una pileta de agua!`}),
  nivel({id: 'junta-numeros-mas', titulo: 'Números hasta el 4', tramo: 2, juego: NUMEROS, piezas: ['1', '2', '3', '4'], filas: 6, cols: 6, rondas: [5, 6, 7], premio: '⚽',
    icono: fila3([numeral(4), numeral(4), numeral(4)]),
    hola: n => `${n}, ahora hay cuatro números. ¡Junta los que te pido y ganas una pelota!`}),
  nivel({id: 'junta-vocales-todas', titulo: 'Todas las vocales', tramo: 2, juego: LETRAS, piezas: ['a', 'e', 'i', 'o', 'u'], filas: 6, cols: 6, rondas: [4, 5, 6], premio: '🦋',
    icono: fila3([letra('o'), letra('o'), letra('o')]),
    hola: n => `${n}, aquí están todas las vocales. ¡Busca bien y ganas mariposas para el patio!`})
];

export default {
  id: 'junta',
  nombre: 'Junta tres',
  decir: '¡Junta tres!',
  saludo: n => `¡Vamos a juntar tres iguales, ${n}! Cada juego trae algo nuevo para el patio de Toby.`,
  tinte: '#FFE6F4', tono: '#EBA6CC',
  icono: `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#fff" stroke="#EBA6CC" stroke-width="4"/>${[[28, 30, 'rojo'], [50, 30, 'rojo'], [72, 30, 'rojo']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${C[c].hex}"/>`).join('')}<rect x="19" y="44" width="18" height="18" rx="3" fill="${C.azul.hex}"/><path d="M50 43l10 18H40z" fill="${C.amarillo.hex}"/><rect x="63" y="44" width="18" height="18" rx="3" fill="${C.azul.hex}"/><path d="M28 70l10 18H18z" fill="${C.amarillo.hex}"/><circle cx="50" cy="79" r="9" fill="${C.rojo.hex}"/><path d="M72 70l10 18H62z" fill="${C.amarillo.hex}"/></svg>`,
  niveles,
  // En el mapa, en vez de la fila de stickers, el patio con lo ganado.
  album: d => `<div class="patio" aria-label="El patio de Toby">${FONDO}${PATIO.filter(p => niveles.some(L => L.sticker === p.premio && d.stickers.includes(L.id)))
    .map(p => `<span style="left:${p.x}%;top:${p.y}%;font-size:${p.tam}cqw">${p.premio}</span>`).join('')}</div>`,
  estadistica: () => null,
  orden: []
};
