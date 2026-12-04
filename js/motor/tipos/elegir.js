// Tipo de juego «Elegir»: Toby pide un elemento y el niño lo toca entre varias opciones.
// Datos del nivel: elementos, dibujar(el), nombre(el) → «la pelota roja», pedir(el) → instrucción,
// Opcionales: casi(el) → lo que dice Toby del equivocado («Esa es la pelota azul.»), confirmar(el) → frase del acierto,
// mira(el) → frase de la pista, figura(el) → dibujo que se muestra arriba como pregunta (y decirFigura(el) al tocarlo), clave(el) → clave de la estadística, distractores(meta, k) → las otras opciones.
import {$, shuffle} from '../util.js';
import {registrarTipo} from '../juego.js';

registrarTipo('elegir', (G, api) => {
  const L = G.L, n = L.rondas[G.i], meta = api.objetivo(G, L.elementos);
  const otros = L.distractores ? L.distractores(meta, n - 1) : shuffle(L.elementos.filter(e => e !== meta)).slice(0, n - 1);
  const ops = shuffle([meta, ...otros]);
  const box = $('#options'); box.innerHTML = ''; box.dataset.n = n;
  if (L.figura) {
    const f = document.createElement('button'); f.className = 'pregunta'; f.innerHTML = L.figura(meta);
    f.setAttribute('aria-label', L.decirFigura ? L.decirFigura(meta) : 'Pregunta');
    f.addEventListener('click', () => api.decir(L.decirFigura ? L.decirFigura(meta) : L.pedir(meta), {guardar: false}));
    box.appendChild(f);
  }
  let intentos = 0, listo = false;
  ops.forEach((el, k) => {
    const b = document.createElement('button'); b.className = 'opt'; b.dataset.el = el; b.style.animationDelay = (k * 90) + 'ms';
    b.setAttribute('aria-label', L.nombre(el)); b.innerHTML = L.dibujar(el);
    b.addEventListener('click', () => {
      if (listo) return;
      if (el === meta) { listo = true; api.acierto(b, `${L.confirmar ? L.confirmar(meta) : `Es ${L.nombre(meta)}.`}${L.extra ? ' ' + L.extra(meta) : ''}`, L.clave ? L.clave(meta) : meta, intentos === 0); return; }
      if (b.classList.contains('dim')) return;
      intentos++; api.error(b);
      if (intentos === 1) api.decir(`¡Casi! ${L.casi ? L.casi(el) : `Ese es ${L.nombre(el)}.`} Busca ${L.nombre(meta)}.`);
      else { box.querySelector(`[data-el="${meta}"]`)?.classList.add('hint'); api.decir(L.mira ? L.mira(meta) : `¡Mira! Aquí está ${L.nombre(meta)}.`); }
    });
    box.appendChild(b);
  });
  api.mirar(box);
  api.decir(L.pedir(meta));
});
