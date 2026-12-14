// Tema Cantidad y número: más y menos, relacionar número con cantidad y dar la cantidad exacta.
import {pick, shuffle} from '../motor/util.js';
import {comer, huevos, globos, esconder} from './juegos.js';
import {C, DIBUJO, NUM, numeral, cuantos, grupo, PRIMARIOS, OVEJA, corral} from './comun.js';
import {escucha, iconoEscucha, dichoNumero} from './escucha.js';

const ITEM = {
  pelota: {sust: 'pelota', plural: 'pelotas', g: 'f', dibujo: c => DIBUJO.pelota(C[c])},
  pollito: {sust: 'pollito', plural: 'pollitos', g: 'm', dibujo: () => DIBUJO.pollito()},
  piedra: {sust: 'piedra', plural: 'piedras', g: 'f', dibujo: c => DIBUJO.piedra(C[c])}
};

// «¿Dónde hay más?» / «¿Dónde hay menos?»: dos grupos del mismo objeto con diferencia clara (2 o más).
function comparar({id, titulo, tramo, modo, item, color, rondas, sticker, hola}) {
  const it = ITEM[item], mas = modo === 'mas';
  const n = k => cuantos(k, it);
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby', intro: [],
    icono: grupo(mas ? 5 : 1, it.dibujo(color)),
    elementos: mas ? [3, 4, 5] : [1, 2, 3],
    dibujar: k => grupo(k, it.dibujo(color)),
    nombre: k => n(k),
    pedir: () => mas ? pick([`¿Dónde hay más ${it.plural}?`, `Toca donde hay más ${it.plural}.`]) : pick([`¿Dónde hay menos ${it.plural}?`, `Toca donde hay menos ${it.plural}.`]),
    confirmar: k => `Aquí hay ${n(k)}. ¡Son ${mas ? 'más' : 'menos'}!`,
    casi: k => `Ahí hay ${n(k)}. Son ${mas ? 'menos' : 'más'}.`,
    mira: k => `¡Mira! Aquí hay ${n(k)}. Son ${mas ? 'más' : 'menos'}.`,
    clave: () => modo,
    distractores: (k, cuantas) => shuffle(mas ? [1, 2, 3].filter(x => x <= k - 2) : [3, 4, 5].filter(x => x >= k + 2)).slice(0, cuantas)
  };
}

// Número → cantidad: arriba el número, abajo grupos; busca el que tiene esa cantidad.
function relacionar({id, titulo, tramo, item, color, numeros, rondas, sticker, hola, mascotas}) {
  const it = ITEM[item], n = k => cuantos(k, it);
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby', intro: [], mascotas,
    icono: numeral(3), elementos: numeros,
    figura: numeral, decirFigura: k => `El número ${NUM[k]}.`,
    dibujar: k => grupo(k, it.dibujo(color)),
    nombre: k => n(k),
    pedir: k => pick([`Mira el número ${NUM[k]}. ¿Dónde hay ${n(k)}?`, `Este es el número ${NUM[k]}. Busca ${n(k)}.`]),
    confirmar: k => `Aquí hay ${n(k)}, como el número ${NUM[k]}.`,
    casi: k => `Ahí hay ${n(k)}.`,
    mira: k => `¡Mira! Aquí hay ${n(k)}, como el número ${NUM[k]}.`,
    clave: k => String(k)
  };
}

// Lanzar a Gamora la cantidad exacta (y del color pedido, si el montón viene mezclado).
function dar({id, titulo, tramo, numeros, colores, mezclar, rondas, sticker, hola}) {
  const it = ITEM.piedra;
  return {
    id, titulo, tramo, tipo: 'dar', rondas, sticker, hola, intro: [], vuela: 'atrapa', mascotas: ['gamora'],
    icono: grupo(3, it.dibujo('gris')), elementos: numeros, colores, mezclar,
    sust: it.sust, plural: it.plural, g: it.g,
    objeto: c => it.dibujo(c), colorDe: c => C[c].hex,
    pedir: (k, c) => pick([`Lánzale ${cuantos(k, it, c)} a Gamora.`, `Gamora quiere ${cuantos(k, it, c)}. ¡Lánzaselas una por una!`].slice(0, k === 1 ? 1 : 2))
  };
}

// Quita la etiqueta <svg> de afuera para poder anidar el dibujo dentro de otro.
const sinSvg = s => s.replace(/<\/?svg[^>]*>/g, '');

// Arrear ovejas al corral con Gamora; sobre el corral flota cuántas van.
function arrear({id, titulo, tramo, numeros, corrales, colores, rondas, sticker, hola}) {
  const ov = {sust: 'oveja', plural: 'ovejas', g: 'f'};
  return {
    id, titulo, tramo, tipo: 'arrear', campo: true, rondas, sticker, hola, intro: [], vuela: 'nada',
    icono: `<svg viewBox="0 0 100 100"><svg x="4" y="44" width="92" height="54" viewBox="0 0 160 100" preserveAspectRatio="none">${sinSvg(corral(C[colores[0]]).fondo)}${sinSvg(corral(C[colores[0]]).reja)}</svg><svg x="18" y="4" width="64" height="52" viewBox="0 0 100 80">${sinSvg(OVEJA)}</svg></svg>`,
    elementos: numeros, corrales, colores,
    pedir: (k, c, nc) => nc === 1
      ? pick([`Lleva ${cuantos(k, ov)} al corral. Arrástralas con el dedo.`, `Gamora quiere ${cuantos(k, ov)} en el corral. ¡Ayúdala a arrearlas!`])
      : pick([`Lleva ${cuantos(k, ov)} al corral ${C[c].m}.`, `Gamora quiere ${cuantos(k, ov)} en el corral ${C[c].m}.`])
  };
}

export default {
  id: 'cantidad',
  nombre: 'Cantidad y número',
  decir: '¡Cuántos hay!',
  saludo: n => `¡Vamos a jugar con las cantidades, ${n}! Elige un juego.`,
  tinte: '#E4F6DA', tono: '#A9D78F',
  icono: `<svg viewBox="0 0 100 100">${[[30, 38], [70, 38], [50, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#E5262A"/><path d="M${x} ${y - 17}q3-9 9-10" stroke="#7A4A22" stroke-width="3" fill="none"/><ellipse cx="${x + 7}" cy="${y - 19}" rx="6" ry="3" fill="#2DB24A"/>`).join('')}</svg>`,
  niveles: [
    comparar({id: 'mas', titulo: '¿Dónde hay más?', tramo: 1, modo: 'mas', item: 'pelota', color: 'azul', rondas: [2, 2, 2, 2, 2, 2], sticker: '⬆️',
      hola: n => `${n}, vamos a mirar dónde hay más. Fíjate bien.`}),
    escucha({id: 'escucha-cuantos', titulo: 'Toby escucha: ¿cuántos hay?', tramo: 1, elementos: [1, 2, 3, 4], rondas: [2, 3, 3, 3, 3], sticker: '🗣️',
      icono: iconoEscucha(grupo(3, DIBUJO.pelota(C.azul))),
      hola: n => `${n}, cuenta las pelotas con tu dedito y dime cuántas hay, ¡bien fuerte!`,
      dibujar: k => grupo(k, DIBUJO.pelota(C.azul)), pregunta: ['¿Cuántas pelotas hay?', 'Cuéntalas y dime: ¿cuántas pelotas hay?'],
      respuestas: dichoNumero, confirmar: k => k === 1 ? 'Hay una pelota.' : `Hay ${NUM[k]} pelotas.`, decirla: k => NUM[k],
      nombre: k => k === 1 ? 'una pelota' : `${NUM[k]} pelotas`, pedir: k => k === 1 ? '¿Dónde hay una pelota?' : `¿Dónde hay ${NUM[k]} pelotas?`, clave: k => String(k)}),
    comparar({id: 'menos', titulo: '¿Dónde hay menos?', tramo: 1, modo: 'menos', item: 'pollito', rondas: [2, 2, 2, 2, 2, 2], sticker: '⬇️',
      hola: n => `${n}, ahora buscamos dónde hay menos pollitos.`}),
    dar({id: 'piedras-contadas', titulo: 'Piedras contadas', tramo: 1, numeros: [1, 2, 3], colores: PRIMARIOS, mezclar: false, rondas: [1, 1, 1, 1, 1], sticker: '🎯',
      hola: n => `${n}, Gamora quiere jugar. Lánzale las piedras una por una y contamos juntos.`}),
    arrear({id: 'ovejas', titulo: 'Ovejas al corral', tramo: 1, numeros: [1, 2, 3], corrales: 1, colores: PRIMARIOS, rondas: [1, 1, 1, 1, 1], sticker: '🐑',
      hola: n => `¡${n}, las ovejas se escaparon! Gamora y tú las van a llevar al corral. Arrastra cada oveja con el dedo, o tócala.`}),
    comer({id: 'huesos', titulo: 'Huesos para Gamora', tramo: 1, numeros: [1, 2, 3], colores: ['cafe', 'rojo', 'azul'], mezclar: false, rondas: [1, 1, 1, 1, 1], sticker: '🍖',
      hola: n => `${n}, Gamora tiene hambre. Pon en su plato los huesos que te pida, y contamos juntos.`}),
    huevos({id: 'huevos', titulo: 'Huevos en la canasta', tramo: 1, numeros: [1, 2, 3], gallinas: ['blanco'], rondas: [1, 1, 1, 1, 1], sticker: '🥚',
      hola: n => `${n}, la gallina va a poner huevos. Tócala y lleva los huevos a la canasta. ¡Gamora te ayuda a cuidarlos!`}),
    arrear({id: 'dos-corrales', titulo: 'Dos corrales', tramo: 1, numeros: [1, 2, 3], corrales: 2, colores: [...PRIMARIOS, 'verde'], rondas: [1, 1, 1, 1, 1], sticker: '🏡',
      hola: n => `${n}, ahora hay dos corrales de colores. Escucha bien a qué corral van las ovejas.`}),
    relacionar({id: 'numero-cantidad', titulo: 'Número y cantidad', tramo: 2, item: 'pollito', numeros: [1, 2, 3, 4, 5], rondas: [2, 3, 3, 3, 3, 3], sticker: '🧮',
      hola: n => `${n}, mira el número y busca los pollitos que corresponden.`}),
    arrear({id: 'ovejas-cinco', titulo: 'Muchas ovejas', tramo: 2, numeros: [2, 3, 4, 5], corrales: 2, colores: ['rojo', 'azul', 'amarillo', 'verde', 'rosado', 'cafe', 'celeste'], rondas: [1, 1, 1, 1, 1], sticker: '🐏',
      hola: n => `${n}, llegaron más ovejas. Cuéntalas mientras las llevas al corral.`}),
    esconder({id: 'escondidas-flores', titulo: 'Cuenta las flores', tramo: 2, pista: 'cantidad', elementos: [1, 2, 3, 4, 5], colores: ['rojo', 'amarillo', 'blanco', 'morado'], rondas: [3, 3, 3, 4, 4], sticker: '🌼',
      hola: n => `${n}, Gamora se escondió otra vez. Ahora tienes que contar las flores de cada arbusto.`}),
    globos({id: 'globos-cuenta', titulo: 'Revienta y cuenta', tramo: 2, marca: 'color', elementos: ['rojo', 'azul', 'amarillo', 'verde', 'rosado', 'celeste'], cantidades: [2, 3, 4, 5], rondas: [1, 1, 1, 1, 1], sticker: '💥', clave: n => String(n),
      hola: n => `${n}, revienta los globos y cuenta cuántos llevas. ¡El número aparece arriba!`}),
    dar({id: 'piedras-colores-contadas', titulo: 'Piedras de colores contadas', tramo: 2, numeros: [1, 2, 3, 4], colores: ['rojo', 'azul', 'amarillo', 'blanco', 'negro'], mezclar: true, rondas: [1, 1, 1, 1, 1, 1], sticker: '🌟',
      hola: n => `${n}, ahora las piedras están revueltas. Lánzale a Gamora solo las del color que te pida.`})
  ],
  estadistica: k => k === 'mas' ? {etiqueta: 'Más', muestra: '<span class="sw">⬆️</span>'} : k === 'menos' ? {etiqueta: 'Menos', muestra: '<span class="sw">⬇️</span>'}
    : (+k >= 1 && +k <= 10) && {etiqueta: `Cantidad ${k}`, muestra: `<span class="sw">${numeral(+k)}</span>`},
  orden: ['mas', 'menos', '1', '2', '3', '4', '5']
};
