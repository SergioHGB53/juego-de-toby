// Catálogo de temas en el orden del inicio. Los que aún no tienen niveles aparecen «en preparación».
import colores from './colores.js';
import numeros from './numeros.js';
import vocales from './vocales.js';
import cantidad from './cantidad.js';
import figuras from './figuras.js';
import secuencias from './secuencias.js';

const pronto = (id, decir, tinte, tono, icono, nombre) => ({id, decir, tinte, tono, icono, nombre, niveles: []});

export const TEMAS = [
  colores,
  numeros,
  cantidad,
  secuencias,
  vocales,
  figuras,
  pronto('comparaciones', '¡Grande y pequeño!', '#E0F4F4', '#93CFCF',
    `<svg viewBox="0 0 100 100"><path d="M6 90h88" stroke="#6DBB4C" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="58" r="30" fill="#FF8A1C"/><path d="M8 54q28 20 56 0" fill="none" stroke="#fff" stroke-width="5" opacity=".85"/><circle cx="80" cy="78" r="11" fill="#FF8A1C"/><path d="M69.5 76q10.5 8 21 0" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/></svg>`, 'Comparaciones'),
  pronto('cuerpo', '¡Mi cuerpo!', '#FFE9D6', '#EBBE95',
    `<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="36" fill="#F6C9A0"/><path d="M18 40q4-26 32-26t32 26q-14-10-32-10t-32 10z" fill="#7A4A22"/><circle cx="38" cy="50" r="5" fill="#2A1B12"/><circle cx="62" cy="50" r="5" fill="#2A1B12"/><path d="M50 54v10h-5" stroke="#C98543" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M38 72q12 9 24 0" stroke="#C0392B" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="15" cy="54" rx="5" ry="9" fill="#F6C9A0"/><ellipse cx="85" cy="54" rx="5" ry="9" fill="#F6C9A0"/></svg>`, 'Partes del cuerpo'),
  pronto('animales', '¡Animales!', '#FFF6D1', '#E8D27A',
    `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="30" ry="28" fill="#FFD21F"/><circle cx="50" cy="36" r="20" fill="#FFD21F"/><circle cx="43" cy="33" r="3.5" fill="#2A1B12"/><circle cx="57" cy="33" r="3.5" fill="#2A1B12"/><path d="M45 42h10l-5 7z" fill="#FF8A1C"/><path d="M78 20v16" stroke="#2B2340" stroke-width="3"/><ellipse cx="74" cy="37" rx="5" ry="4" fill="#2B2340"/><path d="M78 20l8 3" stroke="#2B2340" stroke-width="3" stroke-linecap="round"/></svg>`, 'Animales y sus sonidos'),
  pronto('emociones', '¡Emociones!', '#FFE3E3', '#EBA6A6',
    `<svg viewBox="0 0 100 100"><circle cx="36" cy="44" r="26" fill="#FFD21F"/><circle cx="28" cy="40" r="3.5" fill="#2A1B12"/><circle cx="44" cy="40" r="3.5" fill="#2A1B12"/><path d="M26 52q10 10 20 0" stroke="#2A1B12" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="70" cy="66" r="20" fill="#8FC6FF"/><circle cx="64" cy="63" r="3" fill="#2A1B12"/><circle cx="76" cy="63" r="3" fill="#2A1B12"/><path d="M63 76q7-6 14 0" stroke="#2A1B12" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`, 'Emociones'),
  pronto('clasificar', '¡A ordenar!', '#EAE6DC', '#C4B89C',
    `<svg viewBox="0 0 100 100"><circle cx="34" cy="36" r="12" fill="#E5262A"/><ellipse cx="56" cy="34" rx="9" ry="14" fill="#FFD21F" transform="rotate(30 56 34)"/><circle cx="70" cy="40" r="10" fill="#FF8A1C"/><path d="M12 46h76l-9 42H21z" fill="#B9773F" stroke="#7A4A22" stroke-width="3" stroke-linejoin="round"/><path d="M17 60h66M19 74h62" stroke="#7A4A22" stroke-width="3"/></svg>`, 'Clasificar'),
  pronto('memoria', '¡Memoria!', '#E2E6FF', '#A6AEEB',
    `<svg viewBox="0 0 100 100"><rect x="10" y="18" width="38" height="56" rx="8" fill="#5B6BE0" transform="rotate(-8 29 46)"/><path d="M22 40q7-8 14 0" stroke="#fff" stroke-width="4" fill="none" transform="rotate(-8 29 46)"/><rect x="52" y="26" width="38" height="56" rx="8" fill="#fff" stroke="#5B6BE0" stroke-width="4" transform="rotate(8 71 54)"/><path d="M71 40l4.5 9 10 1.4-7.2 7 1.7 10L71 62.6 62 67.4l1.7-10-7.2-7 10-1.4z" fill="#FFC21A" transform="rotate(8 71 54)"/></svg>`, 'Memoria')
];

export const temaPorId = id => TEMAS.find(t => t.id === id);
