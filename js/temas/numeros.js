// Tema Números: reconocer el número, contar tocando y mezclar número con color («tres piedras blancas»).
import {pick, shuffle} from '../motor/util.js';
import {comer, huevos, globos, esconder} from './juegos.js';
import {C, DIBUJO, GALLINA, NUM, numeral, cuantos, grupo} from './comun.js';
import {escucha, iconoEscucha, dichoNumero} from './escucha.js';

// Nivel «elegir» de números escritos.
function reconocer({id, titulo, tramo, numeros, rondas, sticker, hola}) {
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby',
    icono: numeral(numeros[1] || numeros[0]),
    elementos: numeros, intro: numeros,
    dibujar: numeral, muestra: numeral,
    presentar: n => `Este es el número ${NUM[n]}.`,
    nombre: n => `el número ${NUM[n]}`,
    casi: n => `Ese es el número ${NUM[n]}.`,
    pedir: n => pick([`Toca el número ${NUM[n]}.`, `¿Dónde está el número ${NUM[n]}?`, `Busca el número ${NUM[n]}.`]),
    clave: n => String(n)
  };
}

// Nivel «elegir» de grupos que mezclan número y color: «¿Dónde hay tres piedras blancas?».
// Las opciones equivocadas comparten el número o el color, para que mire las dos cosas.
function grupos({id, titulo, tramo, numeros, colores, objeto, sust, plural, g, rondas, sticker, hola, vuela, mascotas, pide, extra}) {
  const els = numeros.flatMap(n => colores.map(c => `${n}-${c}`));
  const partes = el => { const [n, c] = el.split('-'); return [+n, c]; };
  const obj = {sust, plural, g};
  const nombre = el => { const [n, c] = partes(el); return cuantos(n, obj, c); };
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela, mascotas, extra,
    icono: grupo(3, DIBUJO[objeto](C[colores[0]])),
    elementos: els, intro: [],
    dibujar: el => { const [n, c] = partes(el); return grupo(n, DIBUJO[objeto](C[c])); },
    nombre,
    confirmar: el => `${partes(el)[0] === 1 ? 'Es' : 'Son'} ${nombre(el)}.`,
    casi: el => `Ahí hay ${nombre(el)}.`,
    mira: el => `¡Mira! Aquí hay ${nombre(el)}.`,
    pedir: el => pick(pide)(nombre(el)),
    colorDe: el => C[partes(el)[1]].hex,
    clave: el => String(partes(el)[0]),
    distractores: (meta, k) => {
      const [n, c] = partes(meta);
      const mismoColor = shuffle(numeros.filter(x => x !== n)).map(x => `${x}-${c}`);
      const mismoNum = shuffle(colores.filter(x => x !== c)).map(x => `${n}-${x}`);
      const res = [];
      while (res.length < k && (mismoColor.length || mismoNum.length)) {
        const de = (res.length % 2 ? mismoNum : mismoColor).length ? (res.length % 2 ? mismoNum : mismoColor) : (mismoColor.length ? mismoColor : mismoNum);
        res.push(de.shift());
      }
      return res;
    }
  };
}

// Nivel «contar».
function contar({id, titulo, tramo, numeros, objeto, sust, plural, g, color, rondas, sticker, hola, pide, ayudante, icono}) {
  return {
    id, titulo, tramo, tipo: 'contar', rondas, sticker, hola, ayudante, vuela: 'toby',
    icono, elementos: numeros, numeros, sust, plural, g, color, intro: [],
    objeto: () => objeto,
    pedir: n => pide
  };
}


export default {
  id: 'numeros',
  nombre: 'Números',
  decir: '¡Números!',
  saludo: n => `¡Vamos a jugar con los números, ${n}! Elige un juego.`,
  tinte: '#DCEBFF', tono: '#9CBDEB',
  icono: `<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="16" fill="#fff" stroke="#1F6FE5" stroke-width="5"/><circle cx="34" cy="34" r="7" fill="#1F6FE5"/><circle cx="50" cy="50" r="7" fill="#1F6FE5"/><circle cx="66" cy="66" r="7" fill="#1F6FE5"/></svg>`,
  niveles: [
    reconocer({id: 'n123', titulo: 'Números 1, 2, 3', tramo: 1, numeros: [1, 2, 3], rondas: [2, 2, 3, 3, 3, 3], sticker: '🔢',
      hola: n => `¡Hola, ${n}! Hoy conoceremos los números. Mira.`}),
    escucha({id: 'escucha-numeros', titulo: 'Toby escucha: números', tramo: 1, elementos: [1, 2, 3], rondas: [3, 3, 3, 3, 3], sticker: '🎤',
      icono: iconoEscucha(numeral(3)),
      hola: n => `${n}, ahora Toby quiere escucharte. Te muestro un número y tú me dices cuál es, ¡bien fuerte!`,
      dibujar: k => numeral(k), pregunta: ['¿Qué número es este?', '¿Cómo se llama este número?', 'Dime, ¿qué número es?'],
      respuestas: dichoNumero, confirmar: k => `Es el ${NUM[k]}.`, decirla: k => NUM[k],
      nombre: k => `el ${NUM[k]}`, pedir: k => `Toca el ${NUM[k]}.`, clave: k => String(k)}),
    contar({id: 'cuenta-pelotas', titulo: 'Cuenta pelotas', tramo: 1, numeros: [1, 2, 3], objeto: DIBUJO.pelota(C.rojo), sust: 'pelota', plural: 'pelotas', g: 'f',
      rondas: [1, 1, 1, 1, 1], sticker: '⚽', icono: grupo(3, DIBUJO.pelota(C.rojo)),
      hola: n => `${n}, vamos a contar pelotas. Toca cada pelota y contamos juntos.`,
      pide: '¿Cuántas pelotas hay? Tócalas para contar.'}),
    grupos({id: 'piedras-numeros', titulo: 'Piedras para Gamora', tramo: 1, numeros: [1, 2, 3], colores: ['rojo', 'azul', 'amarillo', 'blanco'],
      objeto: 'piedra', sust: 'piedra', plural: 'piedras', g: 'f', rondas: [2, 2, 2, 3, 3, 3], sticker: '🪨', vuela: 'atrapa', mascotas: ['gamora'],
      hola: n => `${n}, Gamora quiere más piedras. Ahora hay que fijarse en cuántas son y de qué color.`,
      pide: [x => `¿Dónde hay ${x}?`, x => `Gamora quiere ${x}.`, x => `Busca ${x} para Gamora.`],
      extra: el => el.startsWith('1-') ? pick(['¡Gamora la atrapó!', '¡Qué buena atrapada, Gamora!']) : pick(['¡Gamora las atrapó todas!', '¡Qué buena atrapada, Gamora!'])}),
    esconder({id: 'escondidas-numeros', titulo: 'Escondidas con números', tramo: 1, pista: 'numero', elementos: [1, 2, 3], colores: ['rosado', 'amarillo', 'blanco'], rondas: [3, 3, 3, 3, 3], sticker: '🌳',
      hola: n => `${n}, cada arbusto tiene un letrero con un número. Gamora se esconde detrás de uno. ¡Escucha el número!`}),
    contar({id: 'pollitos', titulo: 'Pollitos', tramo: 2, numeros: [1, 2, 3, 4, 5], objeto: DIBUJO.pollito(), sust: 'pollito', plural: 'pollitos', g: 'm',
      rondas: [1, 1, 1, 1, 1, 1], sticker: '🐣', icono: grupo(3, DIBUJO.pollito()), ayudante: GALLINA,
      hola: n => `${n}, la gallina perdió la cuenta de sus pollitos. ¿La ayudamos a contarlos?`,
      pide: '¿Cuántos pollitos hay? Tócalos para contar.'}),
    comer({id: 'huesos-colores', titulo: 'Huesos de colores', tramo: 2, numeros: [2, 3, 4, 5], colores: ['rojo', 'azul', 'amarillo', 'verde', 'blanco', 'negro', 'cafe'], mezclar: true, rondas: [1, 1, 1, 1, 1], sticker: '🦴',
      hola: n => `${n}, Gamora quiere huesos de un solo color. Escucha bien cuántos y de qué color.`}),
    huevos({id: 'huevos-gallinas', titulo: 'Dos gallinas', tramo: 2, numeros: [2, 3, 4, 5], gallinas: ['blanco', 'cafe'], rondas: [1, 1, 1, 1, 1], sticker: '🐔',
      hola: n => `${n}, hay una gallina blanca y una gallina café. La blanca pone huevos blancos y la café pone huevos café. ¡Escucha qué huevos hay que juntar!`}),
    reconocer({id: 'n12345', titulo: 'Números hasta el 5', tramo: 2, numeros: [1, 2, 3, 4, 5], rondas: [3, 3, 3, 4, 4, 4], sticker: '✋',
      hola: n => `${n}, ahora conoceremos más números. Mira bien.`}),
    grupos({id: 'globos-numeros', titulo: 'Globos de colores', tramo: 2, numeros: [1, 2, 3, 4, 5], colores: ['rojo', 'azul', 'amarillo', 'verde'],
      objeto: 'globo', sust: 'globo', plural: 'globos', g: 'm', rondas: [3, 3, 3, 3, 4, 4], sticker: '🎈', vuela: 'arriba', mascotas: ['perla', 'aurora'],
      hola: n => `${n}, Perla y Aurora trajeron globos. ¿Me ayudas a encontrarlos? Fíjate en cuántos son y de qué color.`,
      pide: [x => `¿Dónde hay ${x}?`, x => `Toca ${x}.`, x => `Perla y Aurora quieren ${x}.`],
      extra: () => pick(['¡Pum!', '¡Perla y Aurora saltan de alegría!'])}),
    globos({id: 'globos-con-numeros', titulo: 'Globos con números', tramo: 2, marca: 'numero', elementos: [1, 2, 3, 4, 5], colores: ['rojo', 'azul', 'verde', 'morado', 'naranja'], cantidades: [1, 2], rondas: [1, 1, 1, 1, 1, 1], sticker: '🎯',
      hola: n => `${n}, estos globos tienen números. Mira bien el número antes de reventarlo.`})
  ],
  estadistica: k => +k >= 1 && +k <= 10 && {etiqueta: `Número ${k}`, muestra: `<span class="sw">${numeral(+k)}</span>`},
  orden: ['1', '2', '3', '4', '5']
};
