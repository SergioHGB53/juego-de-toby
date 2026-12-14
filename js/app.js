// Juego de Toby: arranque y pantallas (configuración, inicio, temas, mapa, juego, resultado).
import {$, $$, pick, sesion} from './motor/util.js';
import {P, nombreVoz, datosTema, desbloqueado} from './motor/progreso.js';
import {SFX, actx} from './motor/sonidos.js';
import {decir, recordar, repetir, callar, conNombre, esperarVoces} from './motor/voz.js';
import {montarToby, tobyFeliz, tobySaluda, tobyCosquillas} from './motor/toby.js';
import {elogioFinal} from './motor/frases.js';
import {lluvia, globos, estrellas as chispas} from './motor/fiesta.js';
import {STAR, LOCK, PRONTO, SPEAKER, ICON} from './motor/iconos.js';
import {configurarJuego, iniciarNivel, salirDelJuego} from './motor/juego.js';
import './motor/tipos/elegir.js';
import './motor/tipos/contar.js';
import './motor/tipos/dar.js';
import './motor/tipos/arrear.js';
import './motor/tipos/comer.js';
import './motor/tipos/huevos.js';
import './motor/tipos/globos.js';
import './motor/tipos/esconder.js';
import './motor/tipos/pintar.js';
import './motor/tipos/tren.js';
import './motor/tipos/memoria.js';
import './motor/tipos/repartir.js';
import './motor/tipos/escuchar.js';
import './motor/tipos/combinar.js';
import {formularioPerfil, puertaAdultos, zonaPadres, avisoSinVoz} from './motor/padres.js';
import {TEMAS} from './temas/index.js';

const PANTALLAS = ['s-setup', 's-start', 's-home', 's-map', 's-game', 's-result'];
let actual = null, temaActual = null;
function mostrar(id) {
  actual = id;
  PANTALLAS.forEach(s => { $('#' + s).hidden = s !== id; });
  $('#parent').hidden = id === 's-setup';
}

// Piezas fijas
$$('.bubble').forEach(b => { b.innerHTML = SPEAKER; b.addEventListener('click', () => { actx(); repetir(); }); });
$('#map-home').innerHTML = ICON.temas;
$('#game-back').innerHTML = ICON.back;
montarToby(() => { actx(); SFX.bark(); tobyCosquillas(); decir(pick(['¡Guau guau!', conNombre('¡Hola! ¡Juguemos!'), '¡Ji, ji! Me haces cosquillas.', '¡Guau! ¡Qué rico el cariño!']), {guardar: false}); });

/* ---------- Configuración inicial (adultos) ---------- */
function configurar() {
  sesion.nueva(); callar(); mostrar('s-setup');
  formularioPerfil($('#setup'), {
    titulo: '¡Bienvenidos al juego de Toby!',
    texto: 'Antes de empezar, cuéntanos de tu hijo o hija. Toby lo llamará por su nombre y ajustará los juegos a su edad. Los datos quedan solo en este dispositivo.',
    boton: 'Guardar y empezar',
    alGuardar: async () => { $('#setup').innerHTML = ''; actx(); await esperarVoces(); abrirInicio(true, true); }
  });
}

/* ---------- Inicio: elegir tema ---------- */
function saludoHora() { const h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 20 ? 'Buenas tardes' : 'Buenas noches'; }
function abrirInicio(saludar, primeraVez = false) {
  sesion.nueva(); temaActual = null; mostrar('s-home');
  const box = $('#temas'); box.innerHTML = '';
  TEMAS.forEach((T, k) => {
    const listo = T.niveles.length > 0, est0 = P.temas[T.id]?.estrellas || {};
    const hechos = T.niveles.filter(L => est0[L.id]).length, est = listo ? Math.round(hechos / T.niveles.length * 3) : 0;
    const b = document.createElement('button');
    b.className = 'tema' + (listo ? '' : ' pronto'); b.style.animationDelay = (k * 40) + 'ms';
    b.style.setProperty('--tint', T.tinte); b.style.setProperty('--tono', T.tono);
    b.setAttribute('aria-label', T.nombre + (listo ? '' : ', en preparación'));
    b.innerHTML = `<span class="disc">${T.icono}${listo ? '' : `<span class="soon">${PRONTO}</span>`}</span>${listo ? `<span class="stars">${[1, 2, 3].map(n => STAR(n <= est)).join('')}</span>` : ''}`;
    b.addEventListener('click', () => {
      actx();
      if (!listo) { SFX.pop(); decir(conNombre('Ese juego todavía se está preparando. ¡Pronto lo jugaremos!', .7), {guardar: false}); return; }
      SFX.pop(); abrirMapa(T, true);
    });
    box.appendChild(b);
  });
  const n = nombreVoz();
  const msg = primeraVez ? `¡${saludoHora()}, ${n}! Soy Toby. ¿Qué quieres jugar hoy? Toca un dibujo.` : `${n}, ¿a qué jugamos ahora?`;
  recordar(msg); if (saludar) { tobySaluda(); decir(msg); }
}

/* ---------- Mapa de un tema ---------- */
function abrirMapa(T, saludar) {
  sesion.nueva(); salirDelJuego(); temaActual = T; mostrar('s-map');
  $('#map-badge').innerHTML = T.icono;
  const d = datosTema(T.id), path = $('#path'); path.innerHTML = '';
  let siguienteMarcado = false;
  T.niveles.forEach((L, i) => {
    if (i) path.insertAdjacentHTML('beforeend', '<span class="dash" aria-hidden="true"></span>');
    const abierto = desbloqueado(T, i), est = d.estrellas[L.id] || 0;
    const sig = abierto && !est && !siguienteMarcado; if (sig) siguienteMarcado = true;
    const b = document.createElement('button'); b.className = 'node' + (abierto ? '' : ' locked') + (sig ? ' next' : '');
    b.setAttribute('aria-label', `${L.titulo}${abierto ? '' : ', bloqueado'}, ${est} estrellas`);
    b.innerHTML = `<span class="disc">${L.icono}${abierto ? '' : LOCK}</span><span class="stars">${[1, 2, 3].map(n => STAR(n <= est)).join('')}</span>`;
    b.addEventListener('click', () => {
      actx();
      if (!abierto) { SFX.pop(); decir(conNombre('Primero termina el juego anterior.', .5), {guardar: false}); return; }
      SFX.pop(); iniciarNivel(T, i);
    });
    path.appendChild(b);
  });
  $('#album').classList.toggle('con-patio', !!T.album);
  $('#album').innerHTML = T.album ? T.album(d) : T.niveles.map(L => d.stickers.includes(L.id) ? `<span class="sticker" aria-label="Sticker ganado">${L.sticker}</span>` : '<span class="sticker empty" aria-label="Sticker por ganar">?</span>').join('');
  const n = nombreVoz(), todos = T.niveles.every(L => d.estrellas[L.id]);
  const msg = todos ? `¡Ganaste todos los stickers de este juego, ${n}! ¿Jugamos otra vez?` : T.saludo(n);
  recordar(msg); if (saludar) { tobySaluda(); decir(msg); }
}
$('#map-home').addEventListener('click', () => { SFX.pop(); abrirInicio(true); });
$('#game-back').addEventListener('click', () => { SFX.pop(); callar(); abrirMapa(temaActual, false); });

/* ---------- Resultado ---------- */
configurarJuego({
  mostrar,
  async resultado({tema, idx, estrellas, nuevo}) {
    const t = sesion.nueva(); mostrar('s-result');
    // Fiesta: fanfarria, aplausos, lluvia de confeti, globos y estrellitas desde las estrellas ganadas.
    SFX.fanfarria(); setTimeout(() => SFX.aplausos(2.2), 700); lluvia(90); setTimeout(() => globos(7), 400);
    $('#r-stars').innerHTML = [1, 2, 3].map(n => STAR(n <= estrellas)).join('');
    [...$('#r-stars').children].forEach((s, k) => { s.style.animationDelay = (k * 250) + 'ms'; });
    $('#r-prize').textContent = tema.niveles[idx].sticker;
    const btns = $('#r-btns'); btns.innerHTML = '';
    const mk = (icono, label, cls, fn) => { const b = document.createElement('button'); b.className = 'big round' + (cls ? ' ' + cls : ''); b.setAttribute('aria-label', label); b.innerHTML = icono; b.addEventListener('click', () => { SFX.pop(); fn(); }); btns.appendChild(b); };
    mk(ICON.replay, 'Jugar otra vez', 'soft', () => iniciarNivel(tema, idx));
    mk(ICON.home, 'Volver al mapa', 'soft', () => abrirMapa(tema, true));
    if (idx + 1 < tema.niveles.length && desbloqueado(tema, idx + 1)) mk(ICON.next, 'Siguiente juego', null, () => iniciarNivel(tema, idx + 1));
    [...$('#r-stars').children].forEach((s, k) => setTimeout(() => { if (t === sesion.actual() && k < estrellas) { chispas(s, 6); } }, 400 + k * 250));
    await new Promise(r => setTimeout(r, 900)); if (t !== sesion.actual()) return;
    decir(`¡Lo lograste, ${nombreVoz()}! Ganaste ${estrellas === 1 ? 'una estrella' : estrellas + ' estrellas'}. ${elogioFinal()}${nuevo ? (tema.album ? ' ¡Y algo nuevo para el patio de Toby!' : ' ¡Y un sticker nuevo!') : ''}`, {guardar: false});
  }
});

/* ---------- Zona de papá o mamá ---------- */
// Al cerrar, se vuelve a la pantalla donde estaba (un juego interrumpido vuelve al mapa).
function volverTrasPanel() {
  if (!P.perfil) return configurar();
  if (actual === 's-game' || actual === 's-result') return abrirMapa(temaActual, false);
  if (actual === 's-map') return abrirMapa(temaActual, false);
  if (actual === 's-home') return abrirInicio(false);
}
$('#parent').addEventListener('click', () => {
  if (actual === 's-game') salirDelJuego();
  puertaAdultos(() => zonaPadres({temas: TEMAS, alCerrar: volverTrasPanel, alReiniciar: configurar, alJugar: (T, i) => { temaActual = T; iniciarNivel(T, i); }}), volverTrasPanel);
});

/* ---------- Arranque ---------- */
$('#play').addEventListener('click', async () => {
  actx(); SFX.pop();
  if (!(await esperarVoces())) { avisoSinVoz(() => abrirInicio(true, true)); return; }
  abrirInicio(true, true);
});
if (P.perfil) mostrar('s-start'); else configurar();

// App instalable: guarda el juego en el teléfono para jugar sin internet (no aplica dentro del artefacto).
if ('serviceWorker' in navigator && document.querySelector('link[rel="manifest"]')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(reg => {
      const propios = performance.getEntriesByType('resource').map(e => e.name).filter(u => u.startsWith(location.origin));
      reg.active?.postMessage({guardar: [location.href.split('#')[0], ...propios]});
    }).catch(() => {});
  });
}

/* ---------- Botón «atrás» del teléfono ---------- */
// Juego → mapa → temas; desde los temas, el teléfono sale de la app como siempre.
history.pushState({toby: 1}, '');
addEventListener('popstate', () => {
  if (!$('#panel').hidden) { history.pushState({toby: 1}, ''); return; }
  if (actual === 's-game' || actual === 's-result') { callar(); abrirMapa(temaActual, false); }
  else if (actual === 's-map') abrirInicio(false);
  else return history.back();
  history.pushState({toby: 1}, '');
});
