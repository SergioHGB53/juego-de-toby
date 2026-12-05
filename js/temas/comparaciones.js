// Tema Comparaciones: grande y pequeño, largo y corto, alto y bajo, lleno y vacío.
// Primero con dos opciones; después «el más grande» entre tres, y mezclado con colores («la pelota roja grande»).
// También un juego con las manos: repartir lo grande para Gamora y lo pequeño para el pollito.
import {pick, shuffle} from '../motor/util.js';
import {C, DIBUJO, hueso, escalado, gusano, torre, vaso, anidar} from './comun.js';

// Objetos que cambian de tamaño. «colores: [null]» = siempre del mismo color.
const OBJ = {
  pelota: {sust: 'pelota', g: 'f', dib: c => DIBUJO.pelota(C[c]), colores: ['rojo', 'azul', 'amarillo', 'verde']},
  globo: {sust: 'globo', g: 'm', dib: c => DIBUJO.globo(C[c]), colores: ['rojo', 'azul', 'verde', 'morado']},
  pollito: {sust: 'pollito', g: 'm', dib: () => DIBUJO.pollito(), colores: [null]},
  hueso: {sust: 'hueso', g: 'm', dib: () => hueso(C.cafe), colores: [null]}
};
const TAM = {grande: 92, mediano: 66, pequeno: 40};
const art = g => g === 'f' ? 'la' : 'el';
const ese = g => g === 'f' ? 'Esa es' : 'Ese es';
const adjTam = (tam, g) => tam === 'grande' ? 'grande' : tam === 'mediano' ? (g === 'f' ? 'mediana' : 'mediano') : (g === 'f' ? 'pequeña' : 'pequeño');
// 'grande|pelota|rojo' → partes
const partes = el => { const [tam, obj, c] = el.split('|'); return {tam, o: OBJ[obj], obj, c: c === '-' ? null : c}; };
const objetos = (lista, tams) => lista.flatMap(obj => OBJ[obj].colores.flatMap(c => tams.map(tam => `${tam}|${obj}|${c || '-'}`)));
const dibujarTam = el => { const {tam, o, c} = partes(el); return escalado(o.dib(c), TAM[tam]); };
// «la pelota grande», o con color: «la pelota roja grande»
const nombreTam = (conColor) => el => { const {tam, o, c} = partes(el); return `${art(o.g)} ${o.sust}${conColor && c ? ' ' + C[c][o.g] : ''} ${adjTam(tam, o.g)}`; };

// Grande y pequeño (con color o sin color), dos o cuatro opciones.
function tamanos({id, titulo, tramo, objs, conColor, rondas, sticker, hola, intro = []}) {
  const nombre = nombreTam(conColor);
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby', intro,
    icono: `<svg viewBox="0 0 100 100">${anidar(DIBUJO.pelota(C.naranja), 2, 30, 64, 64)}${anidar(DIBUJO.pelota(C.naranja), 68, 66, 28, 28)}</svg>`,
    elementos: objetos(objs, ['grande', 'pequeno']),
    dibujar: dibujarTam, muestra: dibujarTam, nombre,
    presentar: el => { const {tam, o} = partes(el); return `${o.g === 'f' ? 'Esta' : 'Este'} ${o.sust} es ${adjTam(tam, o.g)}.`; },
    pedir: el => pick([`¿Dónde está ${nombre(el)}?`, `Toca ${nombre(el)}.`]),
    casi: el => `${ese(partes(el).o.g)} ${nombre(el)}.`,
    mira: el => `¡Mira! Aquí está ${nombre(el)}.`,
    clave: el => partes(el).tam,
    distractores: (meta, k) => {
      const {tam, obj, c} = partes(meta), otro = tam === 'grande' ? 'pequeno' : 'grande';
      const colores = OBJ[obj].colores.filter(x => x && x !== c);
      const res = [`${otro}|${obj}|${c || '-'}`];
      if (conColor && colores.length) { const x = pick(colores); res.push(`${tam}|${obj}|${x}`, `${otro}|${obj}|${x}`); }
      return res.slice(0, k);
    }
  };
}

// El más grande o el más pequeño entre tres tamaños.
function elMas({id, titulo, tramo, objs, rondas, sticker, hola}) {
  const nombre = nombreTam(false);
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby', intro: [],
    icono: `<svg viewBox="0 0 100 100">${anidar(DIBUJO.globo(C.azul), 2, 50, 30, 40)}${anidar(DIBUJO.globo(C.azul), 30, 30, 42, 56)}${anidar(DIBUJO.globo(C.azul), 64, 8, 34, 86)}</svg>`,
    elementos: objetos(objs, ['grande', 'pequeno']),
    dibujar: dibujarTam, nombre,
    pedir: el => { const {tam, o} = partes(el); return `¿Cuál es ${art(o.g)} ${o.sust} más ${adjTam(tam, o.g)}?`; },
    confirmar: el => { const {tam, o} = partes(el); return `¡Es ${art(o.g)} ${o.sust} más ${adjTam(tam, o.g)}!`; },
    casi: el => `${ese(partes(el).o.g)} ${nombre(el)}.`,
    mira: el => { const {tam, o} = partes(el); return `¡Mira! Aquí está ${art(o.g)} ${o.sust} más ${adjTam(tam, o.g)}.`; },
    clave: el => partes(el).tam,
    distractores: meta => { const {tam, obj, c} = partes(meta); return ['mediano', tam === 'grande' ? 'pequeno' : 'grande'].map(x => `${x}|${obj}|${c || '-'}`); }
  };
}

// Pares de opuestos con su propio dibujo: largo/corto (gusanos), alto/bajo (torres), lleno/vacío (vasos).
const PARES = {
  largo: {sust: 'gusano', g: 'm', par: ['largo', 'corto'], dib: (k, c) => gusano(k === 'largo' ? pick([4, 5]) : 2, C[c]), colores: ['verde', 'rojo', 'morado', 'naranja']},
  alto: {sust: 'torre', g: 'f', par: ['alta', 'baja'], dib: k => torre(k === 'alta' ? pick([5, 6]) : 2), colores: ['-']},
  lleno: {sust: 'vaso', g: 'm', par: ['lleno', 'vacío'], verbo: 'está', dib: k => vaso(k === 'lleno'), colores: ['-']}
};
function opuestos({id, titulo, tramo, cual, rondas, sticker, hola}) {
  const P = PARES[cual], els = P.colores.flatMap(c => P.par.map(k => `${k}|${c}`));
  const [k0, c0] = [P.par[0], P.colores[0]];
  const nombre = el => `${art(P.g)} ${P.sust} ${el.split('|')[0]}`;
  const dibujar = el => { const [k, c] = el.split('|'); return P.dib(k, c); };
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby', intro: P.par.map(k => `${k}|${c0}`),
    icono: `<svg viewBox="0 0 100 100">${anidar(P.dib(P.par[0], c0), 0, 0, 62, 100)}${anidar(P.dib(P.par[1], c0), 50, 0, 50, 100)}</svg>`,
    elementos: els, dibujar, muestra: dibujar, nombre,
    presentar: el => `${P.g === 'f' ? 'Esta' : 'Este'} ${P.sust} ${P.verbo || 'es'} ${el.split('|')[0]}.`,
    pedir: el => pick([`¿Dónde está ${nombre(el)}?`, `Toca ${nombre(el)}.`]),
    casi: el => `${ese(P.g)} ${nombre(el)}.`,
    mira: el => `¡Mira! Aquí está ${nombre(el)}.`,
    clave: el => el.split('|')[0].replace('í', 'i'),
    distractores: meta => { const [k, c] = meta.split('|'); return [`${P.par.find(x => x !== k)}|${c}`]; }
  };
}

// Repartir: lo grande para Gamora, lo pequeño para el pollito.
function repartir({id, titulo, tramo, objs, cantidad, sticker, hola}) {
  const nombre = nombreTam(false);
  return {
    id, titulo, tramo, tipo: 'repartir', campo: true, rondas: cantidad, cantidad, sticker, hola, intro: [], vuela: 'nada',
    icono: `<svg viewBox="0 0 100 100">${anidar(hueso(C.cafe), 2, 20, 60, 40)}${anidar(DIBUJO.pollito(), 62, 52, 36, 36)}${anidar(hueso(C.cafe), 64, 30, 30, 20)}</svg>`,
    elementos: objetos(objs, ['grande', 'pequeno']),
    dibujar: el => { const {o, c} = partes(el); return o.dib(c); }, nombre,
    tam: el => partes(el).tam,
    ese: el => { const {o} = partes(el); return `${o.g === 'f' ? 'Esa' : 'Ese'} ${o.sust}`; },
    adj: el => { const {tam, o} = partes(el); return adjTam(tam, o.g); },
    pedir: () => pick(['Las cosas grandes son para Gamora y las pequeñas para el pollito. ¡Arrástralas!', 'Gamora es grande y quiere las cosas grandes. El pollito es pequeño y quiere las pequeñas. ¡Repártelas!'])
  };
}

const ETIQUETA = {grande: 'Grande', pequeno: 'Pequeño', largo: 'Largo', corto: 'Corto', alta: 'Alto', baja: 'Bajo', lleno: 'Lleno', vacio: 'Vacío'};
const MUESTRA = {grande: escalado(DIBUJO.pelota(C.naranja), 92), pequeno: escalado(DIBUJO.pelota(C.naranja), 40), largo: gusano(5, C.verde), corto: gusano(2, C.verde), alta: torre(5), baja: torre(2), lleno: vaso(true), vacio: vaso(false)};

export default {
  id: 'comparaciones',
  nombre: 'Comparaciones',
  decir: '¡Grande y pequeño!',
  saludo: n => `¡Vamos a comparar, ${n}! Elige un juego.`,
  tinte: '#E0F4F4', tono: '#93CFCF',
  icono: `<svg viewBox="0 0 100 100"><path d="M6 90h88" stroke="#6DBB4C" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="58" r="30" fill="#FF8A1C"/><path d="M8 54q28 20 56 0" fill="none" stroke="#fff" stroke-width="5" opacity=".85"/><circle cx="80" cy="78" r="11" fill="#FF8A1C"/><path d="M69.5 76q10.5 8 21 0" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/></svg>`,
  niveles: [
    tamanos({id: 'grande-pequeno', titulo: 'Grande y pequeño', tramo: 1, objs: ['pelota', 'pollito', 'globo', 'hueso'], rondas: [2, 2, 2, 2, 2, 2], sticker: '🐘',
      intro: ['grande|pelota|rojo', 'pequeno|pelota|rojo'], hola: n => `¡Hola, ${n}! Vamos a mirar qué es grande y qué es pequeño.`}),
    repartir({id: 'repartir', titulo: 'Para Gamora y para el pollito', tramo: 1, objs: ['hueso', 'pelota'], cantidad: [4, 4, 6, 6], sticker: '🐥',
      hola: n => `${n}, Gamora es grande y el pollito es pequeño. Vamos a darles sus cosas.`}),
    opuestos({id: 'largo-corto', titulo: 'Largo y corto', tramo: 1, cual: 'largo', rondas: [2, 2, 2, 2, 2, 2], sticker: '🐛',
      hola: n => `${n}, mira estos gusanos. Unos son largos y otros cortos.`}),
    opuestos({id: 'alto-bajo', titulo: 'Alto y bajo', tramo: 1, cual: 'alto', rondas: [2, 2, 2, 2, 2], sticker: '🏰',
      hola: n => `${n}, vamos a mirar torres de bloques. Unas son altas y otras bajas.`}),
    opuestos({id: 'lleno-vacio', titulo: 'Lleno y vacío', tramo: 1, cual: 'lleno', rondas: [2, 2, 2, 2, 2], sticker: '🥤',
      hola: n => `${n}, Toby tiene sed. Mira los vasos: unos están llenos y otros vacíos.`}),
    elMas({id: 'el-mas-grande', titulo: 'El más grande', tramo: 2, objs: ['pelota', 'globo', 'pollito', 'hueso'], rondas: [3, 3, 3, 3, 3, 3], sticker: '🦒',
      hola: n => `${n}, ahora hay tres. Busca el más grande o el más pequeño.`}),
    tamanos({id: 'tamano-color', titulo: 'Tamaño y color', tramo: 2, objs: ['pelota', 'globo'], conColor: true, rondas: [3, 3, 4, 4, 4, 4], sticker: '🎈',
      hola: n => `${n}, fíjate en el tamaño y en el color. Por ejemplo, la pelota roja grande.`}),
    repartir({id: 'repartir-mas', titulo: 'Repartir muchas cosas', tramo: 2, objs: ['hueso', 'pelota', 'globo', 'pollito'], cantidad: [6, 6, 8], sticker: '🧺',
      hola: n => `${n}, llegaron muchas cosas. Las grandes para Gamora y las pequeñas para el pollito.`})
  ],
  estadistica: k => ETIQUETA[k] && {etiqueta: ETIQUETA[k], muestra: `<span class="sw">${MUESTRA[k]}</span>`},
  orden: ['grande', 'pequeno', 'largo', 'corto', 'alta', 'baja', 'lleno', 'vacio']
};
