// Voz de Toby con speechSynthesis. Prefiere español de Chile.
import {P, nombreVoz} from './progreso.js';
import {wait} from './util.js';
import {tobyHablando} from './toby.js';

const synth = window.speechSynthesis;
let voces = [];
const PREF = ['es-CL', 'es-US', 'es-MX', 'es-419', 'es-AR', 'es-CO', 'es-ES'];
// Orden: primero español de Chile, después latino; el de España solo si no hay otro.
// Dentro de cada grupo, las voces de mejor calidad (naturales, neuronales, mejoradas o de Google).
const BUENA = /natural|neural|online|enhanced|premium|mejorad|google|siri/i, MALA = /compact|eloquence|espeak/i;
const grupo = v => { const l = v.lang.replace('_', '-').toLowerCase(); return l.startsWith('es-cl') ? 0 : l.startsWith('es-es') ? 2 : 1; };
const rank = v => {
  const i = PREF.findIndex(p => v.lang.replace('_', '-').toLowerCase().startsWith(p.toLowerCase()));
  return grupo(v) * 10000 + (BUENA.test(v.name) ? 0 : 1000) + (MALA.test(v.name) ? 500 : 0) + (i < 0 ? 50 : i) * 2;
};

export function cargarVoces() {
  if (!synth) return;
  voces = synth.getVoices().filter(v => /^es([-_]|$)/i.test(v.lang)).sort((a, b) => rank(a) - rank(b));
}
if (synth) { cargarVoces(); synth.addEventListener?.('voiceschanged', cargarVoces); }
// Una sola vez: se olvida la voz elegida antes del cambio a «primero Chile, después latino».
if (P.ajustes.vozRevisada !== 2) { P.ajustes.voz = ''; P.ajustes.vozRevisada = 2; try { localStorage.setItem('toby-v2', JSON.stringify(P)); } catch (e) { /* nada */ } }

export const tieneSintesis = !!synth;
export const hayVoz = () => !!synth && voces.length > 0;
export const listaVoces = () => voces;
export const vozActual = () => voces.find(v => v.name === P.ajustes.voz) || voces[0] || null;
// Algunos navegadores entregan las voces con retraso.
export async function esperarVoces() { if (synth && !voces.length) { cargarVoces(); await wait(600); cargarVoces(); } return hayVoz(); }

let ultimo = '';
export const recordar = t => { ultimo = t; };
export const repetir = () => { if (ultimo) decir(ultimo); };

// Dice un texto. Con guardar=false no reemplaza la instrucción que repite el parlante.
export function decir(texto, {guardar = true} = {}) {
  if (guardar) ultimo = texto;
  const b = document.querySelector('.screen:not([hidden]) .bubble');
  if (b) { b.querySelector('.sr').textContent = texto; b.classList.add('talking'); }
  tobyHablando(true);
  const fin0 = () => { if (b) b.classList.remove('talking'); tobyHablando(false); };
  if (!hayVoz()) return wait(700 + texto.length * 45).then(fin0);
  return new Promise(res => {
    try { synth.cancel(); } catch (e) { /* nada */ }
    const u = new SpeechSynthesisUtterance(texto), v = vozActual();
    u.lang = v ? v.lang : 'es-CL'; if (v) u.voice = v; u.rate = P.ajustes.rate; u.pitch = 1.05;
    let listo = false;
    const fin = () => { if (listo) return; listo = true; clearTimeout(t); fin0(); res(); };
    u.onend = fin; u.onerror = fin;
    const t = setTimeout(fin, 2500 + texto.length * 95);
    try { synth.speak(u); } catch (e) { fin(); }
  });
}
export function callar() { try { synth && synth.cancel(); } catch (e) { /* nada */ } tobyHablando(false); }

// Agrega el nombre del niño al final de una frase: «¡Muy bien!» → «¡Muy bien, Mateo!».
// prob < 1 lo agrega solo a veces, para que no canse.
export function conNombre(frase, prob = 1) {
  const n = nombreVoz();
  if (!n || Math.random() >= prob) return frase;
  return /[!?.]$/.test(frase) ? frase.replace(/([!?.])$/, `, ${n}$1`) : `${frase}, ${n}`;
}
