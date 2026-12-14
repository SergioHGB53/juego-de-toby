// Perfil, ajustes y progreso. Se guarda solo en este dispositivo.
import {edadEnMeses, tramoDeEdad} from './util.js';

const KEY = 'toby-v2';
// otros: los demás niños del dispositivo, cada uno con su perfil y su avance guardados aparte.
const base = () => ({perfil: null, ajustes: {voz: '', rate: 0.95}, temas: {}, otros: []});

// P es siempre el mismo objeto (se modifica, no se reemplaza), así todos los módulos ven los cambios.
export const P = base();
try {
  const g = JSON.parse(localStorage.getItem(KEY) || '{}');
  Object.assign(P, g, {ajustes: Object.assign(base().ajustes, g.ajustes)});
} catch (e) { /* datos dañados: se parte de cero */ }

export const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* sin espacio o modo privado */ } };

// Datos de un tema: estrellas y stickers por nivel, estadísticas por elemento.
export function datosTema(id) {
  return P.temas[id] || (P.temas[id] = {estrellas: {}, stickers: [], stats: {}, todo: false});
}

export function guardarPerfil(perfil) { P.perfil = perfil; guardar(); }
export function borrarProgreso() { P.temas = {}; guardar(); }
export function borrarTodo() { Object.assign(P, base()); guardar(); }

// Varios niños en el mismo dispositivo: el activo vive en P.perfil/P.temas y los demás esperan en P.otros.
export function agregarNino(perfil) {
  if (P.perfil) (P.otros ||= []).push({perfil: P.perfil, temas: P.temas});
  P.perfil = perfil; P.temas = {}; guardar();
}
export function cambiarNino(i) {
  const o = P.otros.splice(i, 1)[0]; if (!o) return;
  P.otros.push({perfil: P.perfil, temas: P.temas});
  P.perfil = o.perfil; P.temas = o.temas; guardar();
}
// Borra solo al niño activo y pasa al siguiente (si no queda ninguno, hay que configurar de nuevo).
export function borrarNino() {
  const o = (P.otros || []).shift();
  P.perfil = o ? o.perfil : null; P.temas = o ? o.temas : {}; guardar();
  return !!o;
}

export const nombre = () => (P.perfil?.nombre || '').trim();
// Cómo lo dice Toby: si los padres escribieron la pronunciación, se usa esa.
export const nombreVoz = () => (P.perfil?.pronuncia || P.perfil?.nombre || '').trim();
export const edadMeses = () => edadEnMeses(P.perfil?.nacimiento);
export const tramo = () => tramoDeEdad(edadMeses());

// Nivel desde el que parte el niño: el primero de su tramo (los de tramos menores quedan abiertos).
export function nivelInicial(tema) {
  const t = tramo(), i = tema.niveles.findIndex(L => L.tramo >= t);
  return i < 0 ? tema.niveles.length - 1 : i;
}
export function desbloqueado(tema, i) {
  const d = datosTema(tema.id);
  return d.todo || i <= nivelInicial(tema) || (d.estrellas[tema.niveles[i - 1]?.id] || 0) > 0;
}
