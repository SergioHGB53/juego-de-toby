// Piezas compartidas por los temas: colores (con género y plural), dibujos, números y grupos.
// Sirven para mezclar lo aprendido: «tres piedras blancas», «dos círculos rojos»…

export const C = {
  rojo: {hex: '#E5262A', dark: '#A3161A', m: 'rojo', f: 'roja', mp: 'rojos', fp: 'rojas'},
  azul: {hex: '#1F6FE5', dark: '#1449A0', m: 'azul', f: 'azul', mp: 'azules', fp: 'azules'},
  amarillo: {hex: '#FFD21F', dark: '#C79A00', m: 'amarillo', f: 'amarilla', mp: 'amarillos', fp: 'amarillas'},
  verde: {hex: '#2DB24A', dark: '#1C7A31', m: 'verde', f: 'verde', mp: 'verdes', fp: 'verdes'},
  naranja: {hex: '#FF8A1C', dark: '#C25E00', m: 'naranja', f: 'naranja', mp: 'naranjas', fp: 'naranjas'},
  morado: {hex: '#8E3FC2', dark: '#5F2386', m: 'morado', f: 'morada', mp: 'morados', fp: 'moradas'},
  blanco: {hex: '#FFFFFF', dark: '#8F88A0', m: 'blanco', f: 'blanca', mp: 'blancos', fp: 'blancas'},
  negro: {hex: '#2E2A33', dark: '#0E0C10', m: 'negro', f: 'negra', mp: 'negros', fp: 'negras'},
  gris: {hex: '#9EA3AA', dark: '#686D74', m: 'gris', f: 'gris', mp: 'grises', fp: 'grises'},
  rosado: {hex: '#FF8FC4', dark: '#D4558F', m: 'rosado', f: 'rosada', mp: 'rosados', fp: 'rosadas'},
  cafe: {hex: '#8B5A2B', dark: '#5C3915', m: 'café', f: 'café', mp: 'café', fp: 'café'},
  celeste: {hex: '#62C6F2', dark: '#2A8EC0', m: 'celeste', f: 'celeste', mp: 'celestes', fp: 'celestes'}
};
export const PRIMARIOS = ['rojo', 'azul', 'amarillo'];
export const SEIS = ['rojo', 'azul', 'amarillo', 'verde', 'naranja', 'morado'];
export const NUEVOS = ['blanco', 'negro', 'gris', 'rosado', 'cafe', 'celeste'];
export const TODOS_COLORES = Object.keys(C);

export const DIBUJO = {
  pelota: c => `<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="42" fill="${c.hex}" stroke="${c.dark}" stroke-width="3"/><path d="M12 46q38 28 76 0" fill="none" stroke="#fff" stroke-width="6" opacity=".85"/><ellipse cx="34" cy="30" rx="11" ry="6" fill="#fff" opacity=".5" transform="rotate(-30 34 30)"/></svg>`,
  globo: c => `<svg viewBox="0 0 100 130"><path d="M50 98q-6 14 2 30" stroke="#7A6F86" stroke-width="2.5" fill="none"/><ellipse cx="50" cy="50" rx="37" ry="45" fill="${c.hex}" stroke="${c.dark}" stroke-width="3"/><path d="M43 99h14l-7-9z" fill="${c.hex}" stroke="${c.dark}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="36" cy="32" rx="8" ry="14" fill="#fff" opacity=".45" transform="rotate(20 36 32)"/></svg>`,
  calcetin: c => `<svg viewBox="0 0 100 120"><path d="M28 8h38v60q0 8 8 12l12 6q12 8 4 20t-22 4L38 94q-12-6-10-18z" fill="${c.hex}" stroke="${c.dark}" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="6" width="42" height="16" rx="4" fill="#fff" stroke="${c.dark}" stroke-width="3"/><path d="M29 36h36M29 48h36" stroke="#fff" stroke-width="5" opacity=".55"/></svg>`,
  piedra: c => `<svg viewBox="0 0 100 100"><path d="M18 60q-6-22 12-36t42-8q20 10 18 34t-26 32q-26 4-46-22z" fill="${c.hex}" stroke="${c.dark}" stroke-width="3.5" stroke-linejoin="round"/><path d="M30 34q12-12 30-10" stroke="${c.hex === '#FFFFFF' ? '#D9D4E3' : '#fff'}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".45"/><circle cx="62" cy="62" r="3" fill="${c.dark}" opacity=".45"/><circle cx="44" cy="70" r="2.2" fill="${c.dark}" opacity=".4"/><circle cx="72" cy="46" r="2" fill="${c.dark}" opacity=".4"/></svg>`,
  lapiz: c => `<svg viewBox="0 0 100 100"><g transform="rotate(-35 50 50)"><rect x="18" y="38" width="56" height="24" rx="4" fill="${c.hex}" stroke="${c.dark}" stroke-width="3"/><path d="M74 38l20 12-20 12z" fill="#F3D9A6" stroke="#B9934F" stroke-width="3" stroke-linejoin="round"/><path d="M87 46l7 4-7 4z" fill="${c.hex}" stroke="${c.dark}" stroke-width="1.5"/><rect x="10" y="38" width="10" height="24" rx="3" fill="#FF9FB0" stroke="#C76B7E" stroke-width="3"/><path d="M26 45h40" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/></g></svg>`,
  muestra: c => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="${c.hex}" stroke="${c.dark}" stroke-width="3"/><ellipse cx="34" cy="28" rx="13" ry="7" fill="#fff" opacity=".4" transform="rotate(-30 34 28)"/></svg>`,
  pollito: () => `<svg viewBox="0 0 100 100"><path d="M40 90v6M36 96h8M60 90v6M56 96h8" stroke="#FF8A1C" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="52" cy="66" rx="30" ry="26" fill="#FFD21F" stroke="#E0A800" stroke-width="2.5"/><path d="M58 62q14-4 18 8q-12 4-18-8z" fill="#F2BC00"/><circle cx="42" cy="36" r="20" fill="#FFD21F" stroke="#E0A800" stroke-width="2.5"/><path d="M40 16q2-8 8-6M44 17q6-6 10-1" stroke="#E0A800" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="36" cy="33" r="3.6" fill="#2A1B12"/><circle cx="37.2" cy="31.8" r="1.2" fill="#fff"/><path d="M20 38l-10 4 10 4z" fill="#FF8A1C" stroke="#D96A00" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="30" cy="44" rx="4" ry="2.5" fill="#FF9FB0" opacity=".7"/></svg>`
};
// Oveja lanuda (vista de lado, mirando a la derecha).
export const OVEJA = `<svg viewBox="0 0 100 80"><path d="M30 58v18M42 60v16M62 60v16M74 58v18" stroke="#2E2A33" stroke-width="6" stroke-linecap="round"/>${[[28, 40, 14], [40, 30, 15], [56, 28, 15], [70, 36, 14], [74, 50, 13], [60, 56, 14], [42, 56, 14], [26, 52, 12], [50, 44, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFDF8" stroke="#D9D2C5" stroke-width="2"/>`).join('')}<ellipse cx="84" cy="36" rx="11" ry="14" fill="#2E2A33"/><ellipse cx="80" cy="24" rx="8" ry="4" fill="#2E2A33" transform="rotate(-30 80 24)"/><circle cx="88" cy="32" r="3" fill="#fff"/><circle cx="89" cy="32" r="1.5" fill="#2E2A33"/><circle cx="80" cy="22" r="6" fill="#FFFDF8" stroke="#D9D2C5" stroke-width="1.5"/></svg>`;
// Corral de madera pintado del color indicado (vista de frente), 160×100.
// Tiene dos capas: el pasto de atrás y la reja de adelante, para que las ovejas queden entre ambas.
export const corral = c => ({
  fondo: `<svg class="corral-fondo" viewBox="0 0 160 100" preserveAspectRatio="none"><path d="M6 96h148V40H6z" fill="#BFE39E"/><path d="M6 40h148" stroke="${c.dark}" stroke-width="3" opacity=".4"/></svg>`,
  reja: `<svg class="corral-reja" viewBox="0 0 160 100" preserveAspectRatio="none"><g fill="${c.hex}" stroke="${c.dark}" stroke-width="3">${[4, 42, 76, 110, 148].map(x => `<rect x="${x}" y="30" width="8" height="68" rx="3"/>`).join('')}<rect x="2" y="62" width="156" height="8" rx="3"/><rect x="2" y="84" width="156" height="8" rx="3"/></g></svg>`
});

export const GALLINA = `<svg viewBox="0 0 100 100" aria-label="Gallina"><path d="M40 86v10M34 96h12M58 86v10M52 96h12" stroke="#FF8A1C" stroke-width="3.5" stroke-linecap="round"/><path d="M84 40q12 6 6 22q8-2 6 12q-8-2-12 4" fill="#5E5873"/><ellipse cx="54" cy="62" rx="34" ry="27" fill="#FFF7EC" stroke="#CFC6B8" stroke-width="2.5"/><path d="M50 56q18-6 26 8q-16 10-26-8z" fill="#EDE3D3" stroke="#CFC6B8" stroke-width="2"/><circle cx="32" cy="34" r="16" fill="#FFF7EC" stroke="#CFC6B8" stroke-width="2.5"/><path d="M24 20q2-10 8-6q2-8 8-2q6-4 6 6q-10-2-22 2z" fill="#E5262A"/><path d="M18 36l-10 4 10 4z" fill="#FFB020" stroke="#D98A00" stroke-width="1.5" stroke-linejoin="round"/><path d="M20 44q2 8 6 6q2-6-2-8z" fill="#E5262A"/><circle cx="28" cy="31" r="3.2" fill="#2A1B12"/></svg>`;
export const CANASTO = `<svg viewBox="0 0 100 80" aria-label="Canasto"><path d="M8 26h84l-10 50H18z" fill="#B9773F" stroke="#7A4A22" stroke-width="3" stroke-linejoin="round"/><path d="M14 40h72M17 54h66M20 68h60" stroke="#7A4A22" stroke-width="3"/><path d="M30 26q20-26 40 0" fill="none" stroke="#7A4A22" stroke-width="5"/></svg>`;

/* ---------- Números ---------- */
export const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
const NUM_COLOR = {1: 'rojo', 2: 'azul', 3: 'amarillo', 4: 'verde', 5: 'morado', 6: 'naranja'};
// El número escrito, grande y de un color fijo (el 1 siempre rojo, el 2 siempre azul…), para reconocerlo.
export const numeral = (n, color) => {
  const c = C[color || NUM_COLOR[n] || 'rojo'];
  return `<svg viewBox="0 0 100 100"><text x="50" y="82" text-anchor="middle" font-family="Fredoka,'Arial Rounded MT Bold','Trebuchet MS',Arial,sans-serif" font-weight="700" font-size="92" fill="${c.hex}" stroke="${c.dark}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${n}</text></svg>`;
};

// «una piedra roja», «tres piedras rojas», «un globo», «cuatro globos verdes».
export function cuantos(n, {sust, plural, g}, color) {
  if (n === 1) return `${g === 'f' ? 'una' : 'un'} ${sust}${color ? ' ' + C[color][g] : ''}`;
  return `${NUM[n]} ${plural}${color ? ' ' + C[color][g + 'p'] : ''}`;
}

// Un grupo de n objetos dibujados (como las caras de un dado), dentro de un cuadro de 100×100.
const POS = {1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[24, 26], [50, 50], [76, 74]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]]};
export function grupo(n, dibujoSvg) {
  const s = n >= 4 ? 38 : n === 1 ? 64 : 44;
  return `<svg viewBox="0 0 100 100">${(POS[n] || POS[5]).map(([x, y]) => dibujoSvg.replace('<svg ', `<svg x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" `)).join('')}</svg>`;
}

/* ---------- Vocales ---------- */
export const VOCALES = ['a', 'e', 'i', 'o', 'u'];
const VOCAL_COLOR = {a: 'rojo', e: 'azul', i: 'verde', o: 'naranja', u: 'morado'};
// La vocal en mayúscula grande y minúscula al lado («A a»), del color indicado o de su color propio.
export const letra = (v, color) => {
  const c = C[color || VOCAL_COLOR[v]];
  const t = (x, y, size, txt) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,'Arial Rounded MT Bold','Trebuchet MS',Arial,sans-serif" font-weight="700" font-size="${size}" fill="${c.hex}" stroke="${c.dark}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${txt}</text>`;
  return `<svg viewBox="0 0 100 100">${t(40, 78, 80, v.toUpperCase())}${t(80, 80, 46, v)}</svg>`;
};

/* ---------- Dibujos de los juegos con más movimiento ---------- */
// Hueso de juguete del color indicado (100×60).
export const hueso = c => {
  const f = `<circle cx="16" cy="18" r="12"/><circle cx="16" cy="42" r="12"/><circle cx="84" cy="18" r="12"/><circle cx="84" cy="42" r="12"/><rect x="14" y="21" width="72" height="18" rx="4"/>`;
  return `<svg viewBox="0 0 100 60"><g fill="${c.hex}" stroke="${c.dark}" stroke-width="5">${f}</g><g fill="${c.hex}">${f}</g><path d="M24 26h50" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/></svg>`;
};
// Plato de Gamora, en dos capas como el corral (lo de adentro queda entre ambas), 160×80.
export const PLATO = {
  fondo: `<svg viewBox="0 0 160 80" preserveAspectRatio="none"><ellipse cx="80" cy="34" rx="74" ry="14" fill="#7A2A8C"/></svg>`,
  frente: `<svg viewBox="0 0 160 80" preserveAspectRatio="none"><path d="M6 34q0 14 10 38h128q10-24 10-38q-74 26-148 0z" fill="#B44FC9" stroke="#7A2A8C" stroke-width="3" stroke-linejoin="round"/><path d="M28 56h104" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/><circle cx="80" cy="58" r="7" fill="#FFD21F"/></svg>`
};
// Huevo (blanco o café), 80×100.
export const huevo = c => `<svg viewBox="0 0 80 100"><path d="M40 4C18 4 6 44 6 62a34 34 0 0 0 68 0C74 44 62 4 40 4z" fill="${c.hex === '#FFFFFF' ? '#FFFBF2' : c.hex}" stroke="${c.hex === '#FFFFFF' ? '#D8CDB8' : c.dark}" stroke-width="3"/><ellipse cx="28" cy="36" rx="7" ry="13" fill="#fff" opacity=".5" transform="rotate(20 28 36)"/></svg>`;
// Gallina de color (blanca o café) mirando a la izquierda, 100×100.
export const gallina = c => GALLINA.replace(/#FFF7EC/g, c.hex === '#FFFFFF' ? '#FFF7EC' : c.hex).replace(/#EDE3D3/g, c.hex === '#FFFFFF' ? '#EDE3D3' : c.dark).replace(' aria-label="Gallina"', '');
// Nido de paja, 120×50.
export const NIDO = `<svg viewBox="0 0 120 50"><ellipse cx="60" cy="30" rx="56" ry="18" fill="#D9A441" stroke="#9A6B1F" stroke-width="3"/><path d="M12 26q20 10 48 6t48-6M18 36q22 8 42 4t42-4" stroke="#9A6B1F" stroke-width="2.5" fill="none"/></svg>`;
// Arbusto redondo con flores del color indicado (cuántas: 0 a 5), 140×110.
export const arbusto = (c, flores = 3) => {
  const P = [[36, 46], [100, 44], [68, 22], [42, 82], [98, 82]];
  return `<svg viewBox="0 0 140 110"><g fill="#3FA34D" stroke="#287A34" stroke-width="3">${[[34, 66, 32], [70, 44, 36], [106, 66, 32], [70, 80, 30]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><g fill="#3FA34D">${[[34, 66, 30], [70, 44, 34], [106, 66, 30], [70, 80, 28]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${P.slice(0, flores).map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-9" r="8" fill="${c.hex}" stroke="${c.dark}" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#FFD21F" stroke="#C79A00" stroke-width="1.5"/></g>`).join('')}</svg>`;
};

/* ---------- Figuras geométricas ---------- */
export const FIGURAS = {
  circulo: {m: 'círculo', plural: 'círculos', g: 'm', d: '<circle cx="50" cy="50" r="40"/>'},
  cuadrado: {m: 'cuadrado', plural: 'cuadrados', g: 'm', d: '<rect x="12" y="12" width="76" height="76" rx="4"/>'},
  triangulo: {m: 'triángulo', plural: 'triángulos', g: 'm', d: '<path d="M50 8L92 88H8z" stroke-linejoin="round"/>'},
  rectangulo: {m: 'rectángulo', plural: 'rectángulos', g: 'm', d: '<rect x="4" y="26" width="92" height="48" rx="4"/>'},
  estrella: {m: 'estrella', plural: 'estrellas', g: 'f', d: '<path d="M50 6l12.4 27 29.6 3.4-22 20.2 6 29.2L50 71 24 85.8l6-29.2-22-20.2L37.6 33z" stroke-linejoin="round"/>'},
  corazon: {m: 'corazón', plural: 'corazones', g: 'm', d: '<path d="M50 88C20 66 6 50 6 32a22 22 0 0 1 44-6a22 22 0 0 1 44 6c0 18-14 34-44 56z" stroke-linejoin="round"/>'}
};
// Una figura pintada de un color (o sin pintar: solo el contorno punteado).
export const figura = (f, color) => {
  const c = color && C[color];
  return `<svg viewBox="0 0 100 100"><g fill="${c ? c.hex : '#fff'}" stroke="${c ? c.dark : '#8C84A0'}" stroke-width="4"${c ? '' : ' stroke-dasharray="7 5"'}>${FIGURAS[f].d}</g></svg>`;
};
// Nombre con artículo y color: «el círculo rojo», «la estrella azul».
export const nombreFigura = (f, color, art = true) => {
  const F = FIGURAS[f];
  return `${art ? (F.g === 'f' ? 'la ' : 'el ') : ''}${F.m}${color ? ' ' + C[color][F.g] : ''}`;
};

// Quita la etiqueta <svg> de afuera para poder anidar el dibujo dentro de otro.
export const sinSvg = s => s.replace(/<\/?svg[^>]*>/g, '');
// Anida un dibujo (con su viewBox) en un rectángulo de otro svg.
export const anidar = (s, x, y, w, h) => s.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
// Canasta en dos capas (los huevos quedan entre el asa y el frente), 160×100.
export const CANASTA = {
  fondo: `<svg viewBox="0 0 160 100" preserveAspectRatio="none"><path d="M28 50Q80-22 132 50" fill="none" stroke="#7A4A22" stroke-width="7"/><ellipse cx="80" cy="50" rx="72" ry="12" fill="#6B3E1C"/></svg>`,
  frente: `<svg viewBox="0 0 160 100" preserveAspectRatio="none"><path d="M8 50q72 20 144 0l-14 46H22z" fill="#B9773F" stroke="#7A4A22" stroke-width="3" stroke-linejoin="round"/><path d="M14 66q66 14 132 0M18 82q62 12 124 0" stroke="#7A4A22" stroke-width="3" fill="none"/></svg>`
};
// Tarro de pintura del color indicado, 100×100.
export const tarro = c => `<svg viewBox="0 0 100 100"><path d="M16 30h68l-7 62H23z" fill="#EDEAF3" stroke="#8C84A0" stroke-width="3" stroke-linejoin="round"/><path d="M17.5 42h65l-1.2 12q-5 5-9 0q-4 9-9 1q-5 7-10 0q-5 9-10 0q-5 6-9 0q-5 8-10 0z" fill="${c.hex}"/><ellipse cx="50" cy="30" rx="34" ry="10" fill="${c.hex}" stroke="${c.dark}" stroke-width="3"/><ellipse cx="40" cy="28" rx="10" ry="3" fill="#fff" opacity=".4"/></svg>`;

/* ---------- Tren ---------- */
// Locomotora (mirando a la derecha) con cabina abierta para que viaje Gamora, 130×110.
export const LOCOMOTORA = `<svg viewBox="0 0 130 110"><rect x="6" y="20" width="52" height="62" rx="6" fill="#E5262A" stroke="#A3161A" stroke-width="3"/><rect x="2" y="14" width="60" height="10" rx="4" fill="#2E2A33"/><rect x="56" y="44" width="62" height="38" rx="8" fill="#1F6FE5" stroke="#1449A0" stroke-width="3"/><rect x="92" y="20" width="14" height="26" rx="3" fill="#2E2A33"/><ellipse cx="99" cy="18" rx="12" ry="5" fill="#2E2A33"/><path d="M118 70l10 12h-10z" fill="#FFD21F" stroke="#C79A00" stroke-width="2"/><circle cx="112" cy="58" r="6" fill="#FFD21F" stroke="#C79A00" stroke-width="2"/><rect x="0" y="80" width="124" height="8" rx="3" fill="#2E2A33"/>${[24, 62, 98].map(x => `<circle cx="${x}" cy="92" r="13" fill="#2E2A33"/><circle cx="${x}" cy="92" r="5" fill="#9EA3AA"/>`).join('')}</svg>`;
// Vagón abierto (la carga va encima), 100×50.
export const VAGON = c => `<svg viewBox="0 0 100 50"><rect x="4" y="2" width="92" height="28" rx="5" fill="${c.hex}" stroke="${c.dark}" stroke-width="3"/><path d="M14 12h72" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round"/><rect x="-6" y="18" width="12" height="5" fill="#2E2A33"/>${[24, 76].map(x => `<circle cx="${x}" cy="36" r="11" fill="#2E2A33"/><circle cx="${x}" cy="36" r="4" fill="#9EA3AA"/>`).join('')}</svg>`;

/* ---------- Comparaciones ---------- */
// Un dibujo achicado dentro del cuadro de 100×100, apoyado abajo (s = porcentaje del tamaño).
export const escalado = (svg, s) => `<svg viewBox="0 0 100 100">${anidar(svg, (100 - s) / 2, 100 - s, s, s)}</svg>`;

// Gusano de n anillos (más anillos = más largo), de izquierda a derecha.
export const gusano = (n, c) => {
  const x0 = 50 - (27 + n * 12) / 2 + 2, cuerpo = Array.from({length: n}, (_, i) => `<circle cx="${x0 + 8 + i * 12}" cy="${64 - (i % 2) * 4}" r="10" fill="${c.hex}" stroke="${c.dark}" stroke-width="2.5"/>`).join('');
  const hx = x0 + 8 + n * 12 + 4;
  return `<svg viewBox="0 0 100 100">${cuerpo}<circle cx="${hx}" cy="56" r="13" fill="${c.hex}" stroke="${c.dark}" stroke-width="2.5"/><circle cx="${hx + 3}" cy="52" r="3.4" fill="#2A1B12"/><circle cx="${hx + 4}" cy="51" r="1.1" fill="#fff"/><path d="M${hx + 1} 61q4 3 8 0" stroke="#2A1B12" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M${hx - 3} 44l-3-8M${hx + 4} 43l2-8" stroke="${c.dark}" stroke-width="2.5" stroke-linecap="round"/><circle cx="${hx - 6}" cy="35" r="3" fill="${c.dark}"/><circle cx="${hx + 6}" cy="34" r="3" fill="${c.dark}"/></svg>`;
};

// Torre de n bloques de colores (más bloques = más alta).
const BLOQUES = ['rojo', 'azul', 'amarillo', 'verde', 'naranja', 'morado'];
export const torre = n => `<svg viewBox="0 0 100 100"><path d="M18 97h64" stroke="#9C8F7A" stroke-width="3" stroke-linecap="round"/>${Array.from({length: n}, (_, i) => { const c = C[BLOQUES[i % 6]]; return `<rect x="34" y="${83 - i * 14}" width="32" height="14" rx="2.5" fill="${c.hex}" stroke="${c.dark}" stroke-width="2.5"/>`; }).join('')}</svg>`;

// Vaso lleno de jugo o vacío.
export const vaso = lleno => `<svg viewBox="0 0 100 100">${lleno ? '<path d="M30.4 26h39.2l-5.2 64h-28.8z" fill="#FF9B2E"/><ellipse cx="50" cy="26" rx="19.6" ry="3.5" fill="#FFC06B"/>' : ''}<path d="M28 16h44l-6 76H34z" fill="${lleno ? 'none' : '#EAF6FF'}" fill-opacity=".6" stroke="#8FB7D6" stroke-width="3.5" stroke-linejoin="round"/><path d="M36 24l3 58" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></svg>`;

/* ---------- Memoria ---------- */
// Reverso de las cartas: una huella de perrito.
export const HUELLA = `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="64" rx="20" ry="17" fill="#fff" opacity=".9"/><ellipse cx="26" cy="42" rx="8" ry="10" fill="#fff" opacity=".9"/><ellipse cx="41" cy="30" rx="8" ry="10.5" fill="#fff" opacity=".9"/><ellipse cx="59" cy="30" rx="8" ry="10.5" fill="#fff" opacity=".9"/><ellipse cx="74" cy="42" rx="8" ry="10" fill="#fff" opacity=".9"/></svg>`;
