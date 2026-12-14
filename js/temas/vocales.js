// Tema Vocales: reconocer A E I O U, con qué vocal empieza una palabra y vocales de colores.
import {pick, shuffle} from '../motor/util.js';
import {C, VOCALES, letra, numeral, TODOS_COLORES} from './comun.js';
import {MASCOTAS} from '../motor/toby.js';
import {globos} from './juegos.js';
import {escucha, iconoEscucha, dichoNumero} from './escucha.js';

// Palabras con su dibujo, para «¿con qué vocal empieza?».
const PALABRAS = {
  avion: {v: 'a', dice: 'avión', svg: `<svg viewBox="0 0 100 100"><path d="M8 52q0-10 14-10h56q14 0 14 10t-14 10H22Q8 62 8 52z" fill="#EEF3FA" stroke="#5E6A7C" stroke-width="3"/><path d="M44 46L30 14h12l24 32z" fill="#1F6FE5" stroke="#1449A0" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 58L32 86h12l22-28z" fill="#1F6FE5" stroke="#1449A0" stroke-width="2.5" stroke-linejoin="round"/><path d="M78 44l8-18h6l-2 20z" fill="#E5262A" stroke="#A3161A" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="51" r="3.5" fill="#8FC6FF"/><circle cx="36" cy="51" r="3.5" fill="#8FC6FF"/><circle cx="62" cy="51" r="3.5" fill="#8FC6FF"/></svg>`},
  abeja: {v: 'a', dice: 'abeja', svg: `<svg viewBox="0 0 100 100"><ellipse cx="38" cy="30" rx="14" ry="20" fill="#DDF1FF" stroke="#8FB7D8" stroke-width="2.5" transform="rotate(-25 38 30)"/><ellipse cx="60" cy="28" rx="14" ry="20" fill="#DDF1FF" stroke="#8FB7D8" stroke-width="2.5" transform="rotate(25 60 28)"/><ellipse cx="50" cy="60" rx="32" ry="24" fill="#FFD21F" stroke="#2E2A33" stroke-width="3"/><path d="M40 38v44M56 37v46" stroke="#2E2A33" stroke-width="8"/><path d="M82 60l12 0" stroke="#2E2A33" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="54" r="4" fill="#2E2A33"/><path d="M22 66q6 5 12 0" stroke="#2E2A33" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`},
  arbol: {v: 'a', dice: 'árbol', svg: `<svg viewBox="0 0 100 100"><rect x="42" y="56" width="16" height="36" rx="4" fill="#8B5A2B" stroke="#5C3915" stroke-width="2.5"/><circle cx="50" cy="38" r="28" fill="#2DB24A" stroke="#1C7A31" stroke-width="3"/><circle cx="30" cy="50" r="16" fill="#2DB24A" stroke="#1C7A31" stroke-width="3"/><circle cx="70" cy="50" r="16" fill="#2DB24A" stroke="#1C7A31" stroke-width="3"/><circle cx="40" cy="34" r="4" fill="#E5262A"/><circle cx="62" cy="44" r="4" fill="#E5262A"/><circle cx="52" cy="24" r="4" fill="#E5262A"/></svg>`},
  elefante: {v: 'e', dice: 'elefante', svg: `<svg viewBox="0 0 100 100"><ellipse cx="22" cy="44" rx="18" ry="24" fill="#B8BDC6" stroke="#686D74" stroke-width="3"/><ellipse cx="78" cy="44" rx="18" ry="24" fill="#B8BDC6" stroke="#686D74" stroke-width="3"/><circle cx="50" cy="42" r="26" fill="#9EA3AA" stroke="#686D74" stroke-width="3"/><path d="M44 58q-2 18 6 30q6 6 10 0q-6-4-4-30" fill="#9EA3AA" stroke="#686D74" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="38" r="4" fill="#2E2A33"/><circle cx="60" cy="38" r="4" fill="#2E2A33"/><path d="M36 58q-6 4-4 10M64 58q6 4 4 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`},
  estrella: {v: 'e', dice: 'estrella', svg: `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.3l6.6-.8z" fill="#FFC21A" stroke="#D99A00" stroke-width=".9" stroke-linejoin="round"/><circle cx="10" cy="11" r=".8" fill="#2E2A33"/><circle cx="14" cy="11" r=".8" fill="#2E2A33"/><path d="M10.5 13.2q1.5 1.2 3 0" stroke="#2E2A33" stroke-width=".6" fill="none" stroke-linecap="round"/></svg>`},
  iman: {v: 'i', dice: 'imán', svg: `<svg viewBox="0 0 100 100"><path d="M22 18v34a28 28 0 0 0 56 0V18H60v34a10 10 0 0 1-20 0V18z" fill="#E5262A" stroke="#A3161A" stroke-width="3" stroke-linejoin="round"/><path d="M22 18h18v14H22zM60 18h18v14H60z" fill="#C9CED6" stroke="#686D74" stroke-width="3"/><path d="M84 30l8-6M86 40l10-2M84 20l4-10" stroke="#FFC21A" stroke-width="3.5" stroke-linecap="round"/></svg>`},
  isla: {v: 'i', dice: 'isla', svg: `<svg viewBox="0 0 100 100"><path d="M0 80q12-6 25 0t25 0 25 0 25 0v20H0z" fill="#5BB6F0"/><path d="M14 80q36-30 72 0z" fill="#F3D9A6" stroke="#C9A866" stroke-width="2.5"/><path d="M52 66q-2-26 6-44" stroke="#8B5A2B" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M58 22q-18-6-28 6q14-2 28-6zM58 22q16-10 30-2q-14 4-30 2zM58 22q-4-14 6-20q2 12-6 20zM58 22q10 4 14 18q-10-6-14-18z" fill="#2DB24A" stroke="#1C7A31" stroke-width="2" stroke-linejoin="round"/></svg>`},
  oso: {v: 'o', dice: 'oso', svg: `<svg viewBox="0 0 100 100"><circle cx="24" cy="24" r="14" fill="#8B5A2B" stroke="#5C3915" stroke-width="3"/><circle cx="76" cy="24" r="14" fill="#8B5A2B" stroke="#5C3915" stroke-width="3"/><circle cx="24" cy="24" r="6" fill="#D9A06A"/><circle cx="76" cy="24" r="6" fill="#D9A06A"/><circle cx="50" cy="54" r="36" fill="#8B5A2B" stroke="#5C3915" stroke-width="3"/><ellipse cx="50" cy="68" rx="16" ry="12" fill="#D9A06A"/><ellipse cx="50" cy="62" rx="6" ry="4.5" fill="#2E2A33"/><circle cx="37" cy="46" r="4.5" fill="#2E2A33"/><circle cx="63" cy="46" r="4.5" fill="#2E2A33"/><path d="M44 72q6 5 12 0" stroke="#2E2A33" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`},
  ojo: {v: 'o', dice: 'ojo', svg: `<svg viewBox="0 0 100 100"><path d="M6 50q44-44 88 0q-44 44-88 0z" fill="#fff" stroke="#2E2A33" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="50" r="18" fill="#2DB24A" stroke="#1C7A31" stroke-width="2"/><circle cx="50" cy="50" r="9" fill="#2E2A33"/><circle cx="55" cy="45" r="4" fill="#fff"/><path d="M20 30l-6-8M34 22l-3-9M50 19v-9M66 22l3-9M80 30l6-8" stroke="#2E2A33" stroke-width="3.5" stroke-linecap="round"/></svg>`},
  uva: {v: 'u', dice: 'uva', svg: `<svg viewBox="0 0 100 100"><path d="M52 18q2-10 10-12" stroke="#5C3915" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M54 16q16-10 30 0q-14 10-30 0z" fill="#2DB24A" stroke="#1C7A31" stroke-width="2"/>${[[38, 30], [54, 30], [70, 30], [30, 46], [46, 46], [62, 46], [78, 44], [38, 62], [54, 62], [70, 60], [46, 78], [62, 76], [54, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#8E3FC2" stroke="#5F2386" stroke-width="2"/><circle cx="${x - 3}" cy="${y - 3}" r="2.4" fill="#fff" opacity=".45"/>`).join('')}</svg>`},
  uno: {v: 'u', dice: 'uno', svg: numeral(1)},
  aurora: {v: 'a', dice: 'Aurora', svg: `<svg class="toby" viewBox="0 0 200 240">${MASCOTAS.aurora.dibujo}</svg>`}
};
const DE = {a: 'avión', e: 'elefante', i: 'imán', o: 'oso', u: 'uva'};
// Cómo puede escribir el reconocimiento de voz cada vocal dicha sola.
const DICHO = {a: ['a', 'ah', 'ha', 'la a'], e: ['e', 'eh', 'he', 'la e'], i: ['i', 'y', 'hi', 'la i'], o: ['o', 'oh', 'ho', 'la o'], u: ['u', 'uh', 'hu', 'la u']};

// Reconocer vocales («Toca la a»); intro presenta las nuevas.
function reconocer({id, titulo, tramo, vocales, intro, rondas, sticker, hola}) {
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby',
    icono: letra(intro[0]), elementos: vocales, intro,
    dibujar: v => letra(v), muestra: v => letra(v),
    presentar: v => `Esta es la letra ${v}. ${v.toUpperCase()}, como en ${DE[v]}.`,
    nombre: v => `la letra ${v}`,
    casi: v => `Esa es la ${v}.`,
    confirmar: v => `Es la ${v}. ${v.toUpperCase()}, como en ${DE[v]}.`,
    pedir: v => pick([`Toca la letra ${v}.`, `¿Dónde está la ${v}?`, `Busca la letra ${v}.`]),
    clave: v => v
  };
}

// ¿Con qué vocal empieza? Arriba el dibujo; las opciones son vocales distintas.
function empieza({id, titulo, tramo, palabras, rondas, sticker, hola, mascotas}) {
  const ini = w => PALABRAS[w].v;
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby', mascotas,
    icono: PALABRAS[palabras[0]].svg, elementos: palabras, intro: [],
    figura: w => PALABRAS[w].svg,
    decirFigura: w => PALABRAS[w].dice,
    dibujar: w => letra(ini(w)),
    nombre: w => `la ${ini(w)}`,
    casi: w => `Esa es la ${ini(w)}.`,
    confirmar: w => `${cap(PALABRAS[w].dice)} empieza con ${ini(w)}.`,
    mira: w => `¡Mira! ${cap(PALABRAS[w].dice)} empieza con ${ini(w)}.`,
    pedir: w => { const d = PALABRAS[w].dice; return pick([`${cap(d)}. ¿Con qué letra empieza ${d}?`, `Escucha: ${d}. ¿Con qué vocal empieza?`]); },
    clave: w => ini(w),
    // Opciones: otras palabras cuya vocal inicial sea distinta (una por vocal).
    distractores: (w, k) => shuffle(VOCALES.filter(v => v !== ini(w))).slice(0, k).map(v => shuffle(Object.keys(PALABRAS).filter(x => PALABRAS[x].v === v))[0])
  };
}
const cap = s => s[0].toUpperCase() + s.slice(1);

// Vocales de colores: «Toca la a rosada». Las opciones comparten la vocal o el color.
function deColores({id, titulo, tramo, vocales, colores, rondas, sticker, hola}) {
  const els = vocales.flatMap(v => colores.map(c => `${v}-${c}`));
  const partes = el => el.split('-');
  const nombre = el => { const [v, c] = partes(el); return `la ${v} ${C[c].f}`; };
  return {
    id, titulo, tramo, tipo: 'elegir', rondas, sticker, hola, vuela: 'toby',
    icono: letra('a', 'rosado'), elementos: els, intro: [],
    dibujar: el => { const [v, c] = partes(el); return letra(v, c); },
    nombre,
    casi: el => `Esa es ${nombre(el)}.`,
    confirmar: el => `Es ${nombre(el)}.`,
    pedir: el => pick([`Toca ${nombre(el)}.`, `¿Dónde está ${nombre(el)}?`, `Busca ${nombre(el)}.`]),
    clave: el => partes(el)[0],
    distractores: (meta, k) => {
      const [v, c] = partes(meta);
      const mismoColor = shuffle(vocales.filter(x => x !== v)).map(x => `${x}-${c}`);
      const mismaVocal = shuffle(colores.filter(x => x !== c)).map(x => `${v}-${x}`);
      const res = [];
      while (res.length < k && (mismoColor.length || mismaVocal.length)) {
        const a = res.length % 2 ? mismaVocal : mismoColor, b = a === mismaVocal ? mismoColor : mismaVocal;
        res.push((a.length ? a : b).shift());
      }
      return res;
    }
  };
}

export default {
  id: 'vocales',
  nombre: 'Vocales',
  decir: '¡Vocales!',
  saludo: n => `¡Vamos a jugar con las vocales, ${n}! Elige un juego.`,
  tinte: '#FFF3C4', tono: '#E8CF6A',
  icono: `<svg viewBox="0 0 100 100" font-family="Fredoka,'Trebuchet MS',sans-serif" font-weight="700" text-anchor="middle"><text x="50" y="62" font-size="58" fill="#E5262A">A</text><text x="20" y="88" font-size="26" fill="#1F6FE5">e</text><text x="40" y="92" font-size="26" fill="#2DB24A">i</text><text x="60" y="92" font-size="26" fill="#FF8A1C">o</text><text x="80" y="88" font-size="26" fill="#8E3FC2">u</text></svg>`,
  niveles: [
    reconocer({id: 'aei', titulo: 'Vocales A, E, I', tramo: 1, vocales: ['a', 'e', 'i'], intro: ['a', 'e', 'i'], rondas: [2, 2, 3, 3, 3, 3], sticker: '🅰️',
      hola: n => `¡Hola, ${n}! Hoy conoceremos las vocales. Escucha bien.`}),
    reconocer({id: 'ou', titulo: 'Vocales O, U', tramo: 1, vocales: VOCALES, intro: ['o', 'u'], rondas: [3, 3, 3, 4, 4, 4], sticker: '🔤',
      hola: n => `${n}, te presento dos vocales más.`}),
    escucha({id: 'escucha-vocales', titulo: 'Toby escucha: vocales', tramo: 1, elementos: VOCALES, rondas: [3, 3, 3, 3, 3], sticker: '🎙️',
      icono: iconoEscucha(letra('a')),
      hola: n => `${n}, te muestro una letra y tú me dices cuál es. ¡Toby te escucha!`,
      dibujar: v => letra(v), pregunta: ['¿Qué letra es esta?', '¿Cómo se llama esta letra?', 'Dime, ¿qué letra es?'],
      respuestas: v => DICHO[v], confirmar: v => `Es la ${v}. ${v.toUpperCase()}, como en ${DE[v]}.`, decirla: v => v,
      nombre: v => `la letra ${v}`, pedir: v => `Toca la letra ${v}.`, clave: v => v}),
    globos({id: 'globos-letras', titulo: 'Globos con letras', tramo: 1, marca: 'vocal', elementos: VOCALES, colores: ['rojo', 'azul', 'verde', 'morado', 'naranja'], cantidades: [1, 2], lento: true, rondas: [1, 1, 1, 1, 1, 1], sticker: '🎈',
      hola: n => `${n}, los globos tienen letras. Revienta los que tienen la letra que te pida.`}),
    empieza({id: 'empieza', titulo: '¿Con qué empieza?', tramo: 2, palabras: Object.keys(PALABRAS), rondas: [2, 2, 3, 3, 3, 3, 3], sticker: '🐝', mascotas: ['aurora'],
      hola: n => `${n}, Toby dice una palabra y tú buscas con qué vocal empieza. Aurora también juega.`}),
    deColores({id: 'vocales-colores', titulo: 'Letras de colores', tramo: 2, vocales: VOCALES, colores: TODOS_COLORES.filter(c => c !== 'blanco'), rondas: [3, 3, 3, 4, 4, 4], sticker: '🌈',
      hola: n => `${n}, las vocales se pintaron de colores. Fíjate en la letra y en el color.`})
  ],
  estadistica: k => VOCALES.includes(k) && {etiqueta: `Vocal ${k.toUpperCase()}`, muestra: `<span class="sw">${letra(k)}</span>`},
  orden: VOCALES
};
