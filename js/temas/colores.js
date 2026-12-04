// Tema Colores.
import {pick} from '../motor/util.js';
import {comer, globos, esconder} from './juegos.js';
import {C, DIBUJO, CANASTO, SEIS, NUEVOS, TODOS_COLORES} from './comun.js';

const TODOS = SEIS;

// Arma un nivel «elegir» de colores a partir del objeto (sustantivo y género).
function nivel({id, titulo, tramo, objeto, sust, g, colores, intro, rondas, vuela, ayudante, mascotas, sticker, icono, hola, pide, extra}) {
  const art = g === 'f' ? 'la' : 'el', ese = g === 'f' ? 'Esa' : 'Ese';
  const nombre = c => `${art} ${sust} ${C[c][g]}`;
  return {
    id, titulo, tramo, tipo: 'elegir', sticker, vuela, ayudante, mascotas, rondas, hola, intro, extra,
    colorDe: c => C[c].hex,
    icono: DIBUJO[objeto](C[icono]),
    elementos: colores,
    dibujar: c => DIBUJO[objeto](C[c]),
    muestra: c => DIBUJO.muestra(C[c]),
    presentar: c => `Este es el color ${C[c].m}.`,
    nombre,
    casi: c => `${ese} es ${nombre(c)}.`,
    pedir: c => pick(pide.map(f => f(nombre(c), C[c][g])))
  };
}

export default {
  id: 'colores',
  nombre: 'Colores',
  decir: '¡Colores!',
  saludo: n => `¡Vamos a jugar con los colores, ${n}! Elige un juego.`,
  tinte: '#FFE3C9', tono: '#F2B98A',
  icono: `<svg viewBox="0 0 100 100"><circle cx="38" cy="40" r="26" fill="#E5262A" opacity=".9"/><circle cx="62" cy="40" r="26" fill="#1F6FE5" opacity=".9"/><circle cx="50" cy="62" r="26" fill="#FFD21F" opacity=".9"/></svg>`,
  niveles: [
    nivel({id: 'pelotas', titulo: 'Pelotas', tramo: 1, objeto: 'pelota', sust: 'pelota', g: 'f', colores: ['rojo', 'azul', 'amarillo'], intro: ['rojo', 'azul', 'amarillo'],
      rondas: [2, 2, 2, 3, 3, 3], vuela: 'toby', sticker: '🐾', icono: 'rojo',
      hola: n => `¡Hola, ${n}! Me encantan las pelotas. Primero, conozcamos los colores.`,
      pide: [(x) => `Dale ${x} a Toby.`, (x) => `¿Dónde está ${x}?`, (x) => `Toca ${x}.`]}),
    nivel({id: 'piedras', titulo: 'Piedras con Gamora', tramo: 1, objeto: 'piedra', sust: 'piedra', g: 'f', colores: ['rojo', 'azul', 'amarillo'], intro: [],
      rondas: [2, 2, 3, 3, 3, 3], vuela: 'atrapa', mascotas: ['gamora'], sticker: '🦴', icono: 'azul',
      hola: n => `¡${n}, mira quién vino a jugar! Es Gamora, tu perrita. A Gamora le encanta atrapar piedras con la boca. ¡Lánzale piedras de colores!`,
      pide: [(x) => `Lánzale ${x} a Gamora.`, (x) => `Gamora quiere ${x}. ¡Tírasela!`, (x) => `¿Dónde está ${x}? Lánzasela a Gamora.`],
      extra: () => pick(['¡Gamora la atrapó!', '¡Qué buena atrapada, Gamora!', '¡Gamora la agarró con la boca!'])}),
    comer({id: 'comida', titulo: 'Comida para Gamora', tramo: 1, numeros: [1], colores: ['rojo', 'azul', 'amarillo', 'verde'], mezclar: true, rondas: [1, 1, 1, 1, 1], sticker: '🦴', clave: (k, c) => c,
      hola: n => `¡${n}, Gamora tiene mucha hambre! Dale los huesos que te pida. Arrástralos a su plato con el dedo, o tócalos.`}),
    nivel({id: 'globos', titulo: 'Globos', tramo: 1, objeto: 'globo', sust: 'globo', g: 'm', colores: ['rojo', 'azul', 'amarillo', 'verde'], intro: ['verde'],
      rondas: [3, 3, 3, 3, 4, 4], vuela: 'arriba', mascotas: ['perla', 'aurora'], sticker: '⭐', icono: 'azul',
      hola: n => `¡Mira cuántos globos, ${n}! Perla y Aurora vinieron a jugar. Vamos a reventar globos. Te presento un color nuevo.`,
      pide: [(x) => `Toca ${x}.`, (x) => `¿Dónde está ${x}?`, (x) => `Perla y Aurora quieren ${x}. ¡Reviéntalo!`],
      extra: () => pick(['¡Pum!', '¡Perla y Aurora saltan de alegría!', '¡Pum! ¡Reventó!'])}),
    globos({id: 'globos-vuelan', titulo: 'Globos que vuelan', tramo: 1, marca: 'color', elementos: ['rojo', 'azul', 'amarillo', 'verde'], cantidades: [1, 2], lento: true, rondas: [1, 1, 1, 1, 1, 1], sticker: '🎈',
      hola: n => `¡${n}, mira cuántos globos se van volando! Revienta solo los que te pida. ¡Gamora te ayuda!`}),
    esconder({id: 'escondidas', titulo: '¿Dónde está Gamora?', tramo: 1, pista: 'color', elementos: ['rojo', 'azul', 'amarillo', 'blanco', 'morado'], rondas: [3, 3, 3, 3, 4, 4], sticker: '🌳', clave: m => m,
      hola: n => `¡${n}, Gamora quiere jugar a las escondidas! Se va a esconder detrás de un arbusto. Escucha la pista y tócalo.`}),
    nivel({id: 'lapices', titulo: 'Lápices de colores', tramo: 2, objeto: 'lapiz', sust: 'lápiz', g: 'm', colores: [...NUEVOS, 'rojo', 'azul'], intro: NUEVOS,
      rondas: [3, 3, 3, 4, 4, 4, 4], vuela: 'toby', sticker: '✏️', icono: 'rosado',
      hola: n => `${n}, Toby encontró una caja de lápices con colores nuevos. ¡Mira!`,
      pide: [(x) => `Toca ${x}.`, (x) => `¿Dónde está ${x}?`, (x) => `Pásale ${x} a Toby.`],
      extra: () => pick(['¡A dibujar!', '¡Qué lindo color!'])}),
    nivel({id: 'calcetines', titulo: 'Calcetines', tramo: 2, objeto: 'calcetin', sust: 'calcetín', g: 'm', colores: TODOS, intro: ['naranja', 'morado'],
      rondas: [3, 3, 4, 4, 4, 4, 4], vuela: 'ayudante', ayudante: CANASTO, mascotas: ['rosita', 'dulce'], sticker: '🏆', icono: 'morado',
      hola: n => `${n}, Rosita y Dulce desordenaron todos los calcetines. ¿Me ayudas a guardarlos en el canasto? Mira estos colores nuevos.`,
      pide: [(x) => `Guarda ${x} en el canasto.`, (x) => `¿Dónde está ${x}?`, (x) => `Busca ${x}.`],
      extra: () => pick(['¡Al canasto!', '¡Rosita y Dulce te dan las gracias!', '¡Uno menos!'])})
  ],
  // Para la zona de padres: cómo mostrar cada elemento de las estadísticas.
  estadistica: c => C[c] && {etiqueta: C[c].m[0].toUpperCase() + C[c].m.slice(1), muestra: `<span class="sw" style="background:${C[c].hex}"></span>`},
  orden: TODOS_COLORES
};
