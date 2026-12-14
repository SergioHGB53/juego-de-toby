// Tipo de juego «Toby escucha»: Toby muestra algo grande (un número, una letra, una figura) y el niño
// responde en voz alta. Usa el reconocimiento de voz del navegador (Chrome en Android lo trae).
// Nunca se queda trabado: si no se entiende dos veces, Toby dice la respuesta y la repiten juntos.
// Si no hay micrófono o no dan permiso, la ronda se juega tocando (como «elegir»).
// Datos: elementos, dibujar(el), pregunta(el) → lo que pregunta Toby, respuestas(el) → palabras que valen,
// confirmar(el) → frase del acierto, decirla(el) → la respuesta corta («tres»), clave(el);
// y para jugar tocando: nombre(el), pedir(el), rondas (cuántas opciones).
import {$, sesion} from '../util.js';
import {registrarTipo, tipo} from '../juego.js';
import {SFX} from '../sonidos.js';
import {mascotaGesto} from '../toby.js';

const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition;
let sinMicrofono = false;

const MIC = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="#fff"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M8.5 21.5h7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`;

// «¡El Tres!» → «el tres»: minúsculas, sin tildes ni signos.
export const normalizar = s => ' ' + String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]+/g, ' ').trim() + ' ';
// ¿Alguna de las palabras que valen aparece entera en lo que se escuchó?
const dijo = (textos, palabras) => textos.some(t => palabras.some(p => normalizar(t).includes(normalizar(p))));

// Escucha una vez. Devuelve las frases posibles que entendió (vacío si no oyó nada).
function oir() {
  return new Promise(res => {
    let rec, listo = false, textos = [];
    const fin = error => { if (listo) return; listo = true; clearTimeout(tope); try { rec.abort(); } catch (e) { /* nada */ } res({textos, error}); };
    const tope = setTimeout(() => fin(), 9000);
    try {
      rec = new (SR())(); rec.lang = 'es-CL'; rec.interimResults = false; rec.maxAlternatives = 5; rec.continuous = false;
      rec.onresult = e => { for (const r of e.results) for (const a of r) textos.push(a.transcript); fin(); };
      rec.onerror = e => fin(e.error);
      rec.onend = () => fin();
      rec.start();
    } catch (e) { fin('no-disponible'); }
  });
}

registrarTipo('escuchar', (G, api) => {
  if (sinMicrofono || !SR()) return tipo('elegir')(G, api);
  const L = G.L, t = G.t, meta = api.objetivo(G, L.elementos);
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = 'c';
  const fig = document.createElement('button'); fig.className = 'pregunta escucha-fig'; fig.innerHTML = L.dibujar(meta);
  fig.setAttribute('aria-label', L.pregunta(meta));
  const mic = document.createElement('button'); mic.className = 'big round mic'; mic.innerHTML = MIC; mic.setAttribute('aria-label', 'Hablar');
  box.append(fig, mic);
  const otras = L.elementos.filter(e => e !== meta);
  let intentos = 0, ocupado = false, ayuda = false;
  // Sigue siendo esta ronda y el niño no salió del juego.
  const vigente = () => G.t === t && sesion.actual() === t;

  async function turno() {
    if (ocupado || !vigente()) return;
    ocupado = true; mic.classList.add('oyendo'); SFX.pop();
    mascotaGesto('gamora', 'atento', 9000);
    const {textos, error} = await oir();
    mic.classList.remove('oyendo'); ocupado = false;
    if (!vigente()) return;
    if (error && error !== 'no-speech' && error !== 'aborted') {
      // Sin permiso, sin micrófono o sin internet para entender: el resto se juega tocando.
      sinMicrofono = true; return tipo('elegir')(G, api);
    }
    if (dijo(textos, L.respuestas(meta)) || (ayuda && textos.length)) {
      api.acierto(fig, ayuda ? `¡Eso! ${L.confirmar(meta)}` : L.confirmar(meta), L.clave ? L.clave(meta) : String(meta), intentos === 0);
      return;
    }
    intentos++;
    if (ayuda) { // ya lo dijeron juntos y no se oyó: igual se avanza, sin retar.
      api.acierto(fig, L.confirmar(meta), L.clave ? L.clave(meta) : String(meta), false); return;
    }
    const otra = otras.some(o => dijo(textos, L.respuestas(o)));
    if (intentos >= 2) {
      ayuda = true; fig.classList.add('hint');
      await api.decir(`${L.confirmar(meta)} ¡Dilo conmigo: ${L.decirla(meta)}!`);
    } else if (otra) {
      api.error(fig, {atenuar: false});
      await api.decir('¡Casi! Mira bien otra vez. ' + L.pregunta(meta));
    } else {
      await api.decir(textos.length ? 'Mmm, no te entendí. ¿Me lo dices otra vez, más fuerte?' : 'No te escuché. ¡Dímelo fuerte!');
    }
    if (vigente()) turno();
  }

  mic.addEventListener('click', () => turno());
  fig.addEventListener('click', () => { if (!ocupado) api.decir(L.pregunta(meta), {guardar: false}); });
  api.mirar(fig);
  api.decir(L.pregunta(meta)).then(() => { if (vigente()) turno(); });
});
