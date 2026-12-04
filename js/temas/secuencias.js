// Tema Secuencias y patrones: el tren de Gamora lleva una secuencia y el niño completa el último vagón.
// Empieza con dos colores (rojo, azul, rojo, azul…), sigue con animales y figuras, y mezcla figura + color.
import {C, DIBUJO, OVEJA, GALLINA, FIGURAS, figura, PRIMARIOS, LOCOMOTORA, anidar} from './comun.js';
import {PROPIO} from './figuras.js';

const ANIMAL = {pollito: DIBUJO.pollito(), oveja: OVEJA, gallina: GALLINA};
const partes = el => el.split('-');

function tren({id, titulo, tramo, tipo, elementos, patrones, largo, rondas, sticker, hola}) {
  const D = {
    color: {dibujo: c => DIBUJO.pelota(C[c]), decir: c => C[c].m},
    animal: {dibujo: a => ANIMAL[a], decir: a => a},
    figura: {dibujo: f => figura(f, PROPIO[f]), decir: f => FIGURAS[f].m},
    mezcla: {dibujo: el => figura(...partes(el)), decir: el => { const [f, c] = partes(el); return `${FIGURAS[f].m} ${C[c][FIGURAS[f].g]}`; }}
  }[tipo];
  return {
    id, titulo, tramo, tipo: 'tren', rondas, sticker, hola, intro: [], vuela: 'nada', campo: true,
    icono: `<svg viewBox="0 0 100 100">${anidar(LOCOMOTORA, 2, 30, 56, 48)}${anidar(D.dibujo(elementos[0]), 60, 34, 36, 36)}</svg>`,
    elementos, patrones, largo, dibujo: D.dibujo, decir: D.decir
  };
}

export default {
  id: 'secuencias',
  nombre: 'Secuencias y patrones',
  decir: '¡Qué sigue!',
  saludo: n => `¡Vamos a jugar con el tren de Gamora, ${n}! Elige un juego.`,
  tinte: '#F3E3FF', tono: '#C9A6E6',
  icono: `<svg viewBox="0 0 100 100"><path d="M6 50q44 18 88 0" stroke="#7A6F86" stroke-width="3" fill="none"/><circle cx="18" cy="54" r="11" fill="#E5262A"/><rect x="34" y="47" width="18" height="18" rx="3" fill="#1F6FE5"/><circle cx="66" cy="57" r="11" fill="#E5262A"/><circle cx="86" cy="50" r="10" fill="#fff" stroke="#8C84A0" stroke-width="3" stroke-dasharray="4 3"/></svg>`,
  niveles: [
    tren({id: 'tren-colores', titulo: 'El tren de colores', tramo: 1, tipo: 'color', elementos: [...PRIMARIOS, 'verde'], patrones: ['AB'], largo: [4], rondas: [2, 2, 2, 3, 3, 3], sticker: '🚂',
      hola: n => `¡${n}, Gamora maneja un tren! Los vagones llevan pelotas de colores en orden. Mira qué color sigue y ponlo en el último vagón.`}),
    tren({id: 'tren-animales', titulo: 'El tren de animales', tramo: 1, tipo: 'animal', elementos: Object.keys(ANIMAL), patrones: ['AB'], largo: [4, 5], rondas: [2, 2, 3, 3, 3], sticker: '🐑',
      hola: n => `${n}, ahora los animalitos se subieron al tren. ¿Quién sigue?`}),
    tren({id: 'tren-figuras', titulo: 'El tren de figuras', tramo: 2, tipo: 'figura', elementos: ['circulo', 'cuadrado', 'triangulo', 'estrella', 'corazon'], patrones: ['AB', 'ABC'], largo: [4, 5], rondas: [3, 3, 3, 3, 3, 3], sticker: '🔷',
      hola: n => `${n}, el tren lleva figuras. Fíjate bien en el orden.`}),
    tren({id: 'tren-dobles', titulo: 'Dos y uno', tramo: 2, tipo: 'color', elementos: ['rojo', 'azul', 'amarillo', 'verde', 'morado', 'rosado'], patrones: ['AAB', 'ABB'], rondas: [2, 3, 3, 3, 3, 3], sticker: '🎶',
      hola: n => `${n}, ahora algunos colores vienen dos veces seguidas. Escucha el ritmo: rojo, rojo, azul…`}),
    tren({id: 'tren-mezcla', titulo: 'Figuras de colores en tren', tramo: 3, tipo: 'mezcla', elementos: ['circulo-rojo', 'cuadrado-azul', 'triangulo-amarillo', 'estrella-verde', 'circulo-azul', 'cuadrado-rojo'], patrones: ['AB', 'ABC', 'AAB'], largo: [4, 5], rondas: [3, 3, 3, 3, 3, 3], sticker: '🏁',
      hola: n => `${n}, el último tren es el más difícil. Mira la figura y el color.`})
  ],
  estadistica: k => ['AB', 'AAB', 'ABB', 'ABC'].includes(k) && {etiqueta: `Patrón ${k}`, muestra: `<span class="sw" style="font-size:11px;font-weight:800">${k}</span>`},
  orden: ['AB', 'AAB', 'ABB', 'ABC']
};
