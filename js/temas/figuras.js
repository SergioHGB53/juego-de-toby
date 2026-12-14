// Tema Figuras geométricas: reconocer figuras, pintarlas y mezclar figura + color + número («dos círculos rojos»).
import {pick, shuffle} from '../motor/util.js';
import {C, FIGURAS, figura, nombreFigura, grupo, cuantos, PRIMARIOS} from './comun.js';
import {escucha, iconoEscucha, dichoNumero} from './escucha.js';

// Cada figura tiene su color propio cuando se presenta (como los números).
export const PROPIO = {circulo: 'rojo', cuadrado: 'azul', triangulo: 'amarillo', rectangulo: 'verde', estrella: 'naranja', corazon: 'rosado'};
const BASICAS = ['circulo', 'cuadrado', 'triangulo'];
const TODAS = Object.keys(FIGURAS);

// Reconocer: «¿Dónde está el triángulo?».
function reconocer({id, titulo, tramo, figuras, intro, rondas, sticker, hola}) {
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby', intro,
    icono: figura(figuras[2] || figuras[0], PROPIO[figuras[2] || figuras[0]]),
    elementos: figuras,
    dibujar: f => figura(f, PROPIO[f]), muestra: f => figura(f, PROPIO[f]),
    presentar: f => `Este es ${nombreFigura(f)}.`,
    nombre: f => nombreFigura(f),
    pedir: f => pick([`¿Dónde está ${nombreFigura(f)}?`, `Toca ${nombreFigura(f)}.`, `Busca ${nombreFigura(f)}.`]),
    clave: f => f
  };
}

// Figura y color: «el triángulo azul». Los distractores comparten la figura o el color.
function figuraColor({id, titulo, tramo, figuras, colores, rondas, sticker, hola}) {
  const els = figuras.flatMap(f => colores.map(c => `${f}-${c}`));
  const partes = el => el.split('-');
  const nombre = el => nombreFigura(...partes(el));
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby', intro: [],
    icono: figura('estrella', 'azul'), elementos: els,
    dibujar: el => figura(...partes(el)), nombre,
    pedir: el => pick([`Toca ${nombre(el)}.`, `¿Dónde está ${nombre(el)}?`]),
    clave: el => partes(el)[0],
    distractores: (meta, k) => {
      const [f, c] = partes(meta);
      const a = shuffle(colores.filter(x => x !== c)).map(x => `${f}-${x}`), b = shuffle(figuras.filter(x => x !== f)).map(x => `${x}-${c}`);
      const res = []; while (res.length < k && (a.length || b.length)) res.push((res.length % 2 ? b : a).shift() || (a.length ? a : b).shift());
      return res.filter(Boolean);
    }
  };
}

// Figura, color y cuántas: «¿Dónde hay dos círculos rojos?».
function contarFiguras({id, titulo, tramo, figuras, colores, numeros, rondas, sticker, hola}) {
  const els = figuras.flatMap(f => colores.flatMap(c => numeros.map(n => `${n}-${f}-${c}`)));
  const partes = el => { const [n, f, c] = el.split('-'); return [+n, f, c]; };
  const nombre = el => { const [n, f, c] = partes(el); return cuantos(n, {sust: FIGURAS[f].m, plural: FIGURAS[f].plural, g: FIGURAS[f].g}, c); };
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby', intro: [],
    icono: grupo(2, figura('circulo', 'rojo')), elementos: els,
    dibujar: el => { const [n, f, c] = partes(el); return grupo(n, figura(f, c)); }, nombre,
    pedir: el => pick([`¿Dónde hay ${nombre(el)}?`, `Busca ${nombre(el)}.`]),
    confirmar: el => `${partes(el)[0] === 1 ? 'Es' : 'Son'} ${nombre(el)}.`,
    casi: el => `Ahí hay ${nombre(el)}.`, mira: el => `¡Mira! Aquí hay ${nombre(el)}.`,
    clave: el => partes(el)[1],
    distractores: (meta, k) => {
      const [n, f, c] = partes(meta);
      const op = shuffle([
        ...numeros.filter(x => x !== n).map(x => `${x}-${f}-${c}`),
        ...colores.filter(x => x !== c).map(x => `${n}-${f}-${x}`),
        ...figuras.filter(x => x !== f).map(x => `${n}-${x}-${c}`)
      ]);
      return op.slice(0, k);
    }
  };
}

// Pintar: «Pinta el círculo de rojo».
function pintar({id, titulo, tramo, figuras, colores, tarros, rondas, sticker, hola}) {
  return {
    id, titulo, tramo, tipo: 'pintar', rondas, sticker, hola, intro: [], vuela: 'nada', tarros,
    icono: `<svg viewBox="0 0 100 100">${figura('cuadrado').replace('<svg ', '<svg x="4" y="4" width="62" height="62" ')}${figura('circulo', 'rojo').replace('<svg ', '<svg x="40" y="40" width="56" height="56" ')}</svg>`,
    elementos: figuras, colores,
    pedir: (f, c) => pick([`Pinta ${nombreFigura(f)} de color ${C[c].m}.`, `¿Pintamos ${nombreFigura(f)}? Usa el ${C[c].m}.`]),
    clave: f => f
  };
}

export default {
  id: 'figuras',
  nombre: 'Figuras geométricas',
  decir: '¡Figuras!',
  saludo: n => `¡Vamos a jugar con las figuras, ${n}! Elige un juego.`,
  tinte: '#FFE0EA', tono: '#EBA3B9',
  icono: `<svg viewBox="0 0 100 100"><path d="M28 12l20 34H8z" fill="#FF8A1C"/><circle cx="72" cy="30" r="18" fill="#1F6FE5"/><rect x="34" y="56" width="32" height="32" rx="3" fill="#2DB24A"/></svg>`,
  niveles: [
    reconocer({id: 'figuras-123', titulo: 'Círculo, cuadrado y triángulo', tramo: 1, figuras: BASICAS, intro: BASICAS, rondas: [2, 2, 3, 3, 3, 3], sticker: '🔺',
      hola: n => `¡Hola, ${n}! Hoy conoceremos las figuras. Mira.`}),
    escucha({id: 'escucha-figuras', titulo: 'Toby escucha: figuras', tramo: 1, elementos: BASICAS, rondas: [3, 3, 3, 3, 3], sticker: '📣',
      icono: iconoEscucha(figura('triangulo', PROPIO.triangulo)),
      hola: n => `${n}, te muestro una figura y tú me dices cómo se llama. ¡Toby te escucha!`,
      dibujar: f => figura(f, PROPIO[f]), pregunta: ['¿Qué figura es esta?', '¿Cómo se llama esta figura?'],
      respuestas: f => ({circulo: ['circulo', 'redondo', 'redonda'], cuadrado: ['cuadrado', 'cuadro'], triangulo: ['triangulo']})[f],
      confirmar: f => `Es ${nombreFigura(f)}.`, decirla: f => FIGURAS[f].m,
      nombre: f => nombreFigura(f), pedir: f => `Toca ${nombreFigura(f)}.`, clave: f => f}),
    pintar({id: 'pintar', titulo: 'Pintar figuras', tramo: 1, figuras: BASICAS, colores: PRIMARIOS, tarros: 3, rondas: [2, 2, 3, 3, 3], sticker: '🎨',
      hola: n => `${n}, vamos a pintar. Toca un tarro de pintura y después toca la figura. Gamora mira cómo pintas.`}),
    figuraColor({id: 'figuras-colores', titulo: 'Figuras de colores', tramo: 1, figuras: BASICAS, colores: [...PRIMARIOS, 'verde'], rondas: [2, 3, 3, 3, 4, 4], sticker: '🟦',
      hola: n => `${n}, ahora fíjate en la figura y en el color.`}),
    reconocer({id: 'figuras-mas', titulo: 'Más figuras', tramo: 2, figuras: TODAS, intro: ['rectangulo', 'estrella', 'corazon'], rondas: [3, 3, 4, 4, 4, 4], sticker: '⭐',
      hola: n => `${n}, te presento tres figuras nuevas.`}),
    pintar({id: 'pintar-mas', titulo: 'Pintar muchas figuras', tramo: 2, figuras: TODAS, colores: ['rojo', 'azul', 'amarillo', 'verde', 'naranja', 'morado', 'rosado', 'celeste'], tarros: 4, rondas: [3, 4, 4, 4, 4], sticker: '🖌️',
      hola: n => `${n}, hay más figuras y más colores. ¡A pintar!`}),
    contarFiguras({id: 'figuras-contar', titulo: 'Cuenta las figuras', tramo: 2, figuras: BASICAS, colores: PRIMARIOS, numeros: [1, 2, 3, 4], rondas: [3, 3, 3, 4, 4, 4], sticker: '🔵',
      hola: n => `${n}, ahora mira cuántas figuras hay y de qué color. Por ejemplo, dos círculos rojos.`})
  ],
  estadistica: f => FIGURAS[f] && {etiqueta: FIGURAS[f].m[0].toUpperCase() + FIGURAS[f].m.slice(1), muestra: `<span class="sw">${figura(f, PROPIO[f])}</span>`},
  orden: TODAS
};
