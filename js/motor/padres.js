// Pantallas para adultos (con texto): configuración del perfil, pregunta para adultos y zona de papá o mamá.
import {$, esc, enPalabras, edadEnMeses, edadTexto, tramoDeEdad, TRAMOS, shuffle, sesion} from './util.js';
import {P, guardar, guardarPerfil, datosTema, borrarProgreso, borrarNino, agregarNino, cambiarNino, tramo, edadMeses, desbloqueado} from './progreso.js';
import {decir, callar, listaVoces, vozActual, cargarVoces, tieneSintesis} from './voz.js';
import {actx} from './sonidos.js';

const hoyISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const haceAnios = a => { const d = new Date(); return `${d.getFullYear() - a}-01-01`; };

function opcionesVoz() {
  const v = listaVoces(), act = vozActual();
  return v.length ? v.map(x => `<option value="${esc(x.name)}" ${act === x ? 'selected' : ''}>${esc(x.name)} (${esc(x.lang)})</option>`).join('')
    : `<option value="">${tieneSintesis ? 'Buscando voces en español…' : 'Este navegador no tiene voz'}</option>`;
}
// Algunos navegadores entregan las voces tarde: se actualiza la lista cuando llegan.
function refrescarVoces(sel) {
  const s = window.speechSynthesis; if (!s) return;
  const f = () => { if (!document.body.contains(sel)) { s.removeEventListener?.('voiceschanged', f); return; } cargarVoces(); sel.innerHTML = opcionesVoz(); };
  s.addEventListener?.('voiceschanged', f); setTimeout(f, 700);
}
function camposVoz() {
  return `<label for="f-voz">Voz de Toby<select id="f-voz">${opcionesVoz()}</select></label>
  <details><summary>¿La voz suena robótica?</summary><p class="hint-text">La voz la pone el equipo. Las más naturales aparecen con «Google», «Natural», «mejorada» o «Premium» en el nombre.<br>• <b>iPad o iPhone:</b> Ajustes › Accesibilidad › Contenido leído › Voces › Español: descarga una voz «mejorada» o «Premium» y elígela aquí.<br>• <b>Android:</b> instala o actualiza «Servicios de voz de Google» y descarga el español.<br>• <b>Computador:</b> Microsoft Edge trae voces «Natural» muy buenas.</p></details>
  <label for="f-rate">Velocidad: <span id="f-rate-l">${P.ajustes.rate.toFixed(1)}</span><input id="f-rate" type="range" min="0.6" max="1.2" step="0.1" value="${P.ajustes.rate}"></label>`;
}
function conectarVoz(root) {
  const sel = root.querySelector('#f-voz'), rate = root.querySelector('#f-rate');
  sel.onchange = e => { P.ajustes.voz = e.target.value; guardar(); };
  rate.oninput = e => { P.ajustes.rate = +e.target.value; root.querySelector('#f-rate-l').textContent = P.ajustes.rate.toFixed(1); guardar(); };
  refrescarVoces(sel);
}

// Formulario del perfil del niño. Se usa en la configuración inicial y al editar desde la zona de padres.
// nuevo: true → perfil en blanco para otro niño (el actual y su avance quedan guardados aparte).
export function formularioPerfil(root, {titulo, texto, boton, alGuardar, alCancelar, nuevo}) {
  const p = nuevo ? {} : P.perfil || {};
  root.innerHTML = `<h2 id="panel-title">${titulo}</h2>${texto ? `<p>${texto}</p>` : ''}
  <form id="f-perfil" novalidate>
    <label for="f-nombre">Nombre del niño o niña<input id="f-nombre" type="text" maxlength="20" autocomplete="off" autocapitalize="words" value="${esc(p.nombre || '')}" placeholder="Por ejemplo: Mateo"></label>
    <details ${p.pronuncia ? 'open' : ''}><summary>¿Toby lo pronuncia mal?</summary>
      <label for="f-pron">Escríbelo como suena (solo se usa para la voz)<input id="f-pron" type="text" maxlength="30" autocomplete="off" value="${esc(p.pronuncia || '')}" placeholder="Por ejemplo: Matéo"></label>
    </details>
    <div class="btns"><button type="button" id="f-oir">🔊 Escuchar cómo lo dice Toby</button></div>
    <label for="f-genero">Toby le habla como a<select id="f-genero"><option value="o" ${p.genero !== 'a' ? 'selected' : ''}>un niño («eres muy bueno»)</option><option value="a" ${p.genero === 'a' ? 'selected' : ''}>una niña («eres muy buena»)</option></select></label>
    <label for="f-fecha">Fecha de nacimiento<input id="f-fecha" type="date" min="${haceAnios(10)}" max="${hoyISO()}" value="${esc(p.nacimiento || '')}"></label>
    <p class="hint-text" id="f-edad"></p>
    <h3>Voz</h3>${camposVoz()}
    <p class="error" id="f-error" role="alert"></p>
    <div class="btns" style="margin-top:16px"><button type="submit" class="main">${boton}</button>${alCancelar ? '<button type="button" id="f-cancel">Cancelar</button>' : ''}</div>
  </form>`;
  conectarVoz(root);
  const nom = root.querySelector('#f-nombre'), pron = root.querySelector('#f-pron'), fecha = root.querySelector('#f-fecha');
  const edad = () => {
    const m = edadEnMeses(fecha.value), out = root.querySelector('#f-edad');
    if (m == null) { out.textContent = ''; return; }
    const t = TRAMOS[tramoDeEdad(m)];
    out.textContent = m < 0 ? '' : `Edad: ${edadTexto(m)}. Partirá en el nivel ${t.nombre} ${t.icono} (${t.edad}).`;
  };
  fecha.addEventListener('input', edad); edad();
  root.querySelector('#f-oir').onclick = () => {
    actx(); const n = (pron.value || nom.value).trim();
    decir(n ? `¡Hola, ${n}! Soy Toby. ¿Jugamos?` : 'Primero escribe el nombre.', {guardar: false});
  };
  if (alCancelar) root.querySelector('#f-cancel').onclick = alCancelar;
  root.querySelector('#f-perfil').onsubmit = e => {
    e.preventDefault();
    const err = root.querySelector('#f-error'), n = nom.value.trim(), m = edadEnMeses(fecha.value);
    if (!n) { err.textContent = 'Escribe el nombre del niño o niña.'; nom.focus(); return; }
    if (m == null) { err.textContent = 'Indica la fecha de nacimiento.'; fecha.focus(); return; }
    if (m < 24 || m > 120) { err.textContent = 'Revisa la fecha: el juego es para niños y niñas de 3 a 6 años.'; fecha.focus(); return; }
    const perfil = {nombre: n, pronuncia: pron.value.trim(), genero: root.querySelector('#f-genero').value, nacimiento: fecha.value};
    if (nuevo) agregarNino(perfil); else guardarPerfil(perfil);
    alGuardar();
  };
}

const panel = $('#panel'), hoja = $('#sheet');
let alCerrarPanel = null;
export function cerrarPanel() { if (panel.hidden) return; panel.hidden = true; const f = alCerrarPanel; alCerrarPanel = null; f?.(); }
panel.addEventListener('click', e => { if (e.target === panel) cerrarPanel(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarPanel(); });

// Pregunta para adultos: el número aparece en palabras, que el niño no sabe leer.
export function puertaAdultos(alPasar, alCerrar) {
  sesion.nueva(); callar(); alCerrarPanel = alCerrar;
  let a, b; do { a = 2 + Math.floor(Math.random() * 8); b = 1 + Math.floor(Math.random() * 9); } while (a === b);
  const meta = a * 10 + b, otros = new Set([b * 10 + a]);
  while (otros.size < 3) { const x = 21 + Math.floor(Math.random() * 78); if (x !== meta && x % 10) otros.add(x); }
  hoja.innerHTML = `<h2 id="panel-title">Solo para adultos</h2><p>Para entrar, toca el número <b>${enPalabras(meta)}</b>.</p>
  <div class="gate-nums">${shuffle([meta, ...otros]).map(n => `<button data-n="${n}">${n}</button>`).join('')}</div>
  <div class="btns"><button id="g-no">Volver al juego</button></div>`;
  panel.hidden = false;
  hoja.querySelectorAll('[data-n]').forEach(x => x.onclick = () => { if (+x.dataset.n === meta) alPasar(); else cerrarPanel(); });
  $('#g-no').onclick = cerrarPanel; $('#g-no').focus();
}

// Zona de papá o mamá.
export function zonaPadres({temas, alCerrar, alReiniciar, alJugar}) {
  alCerrarPanel = alCerrar;
  const p = P.perfil, m = edadMeses(), t = TRAMOS[tramo()];
  const avance = temas.filter(T => T.niveles.length).map(T => {
    const d = datosTema(T.id);
    const niveles = T.niveles.map((L, i) => `<div class="lvl"><span>${TRAMOS[L.tramo].icono} ${esc(L.titulo)}</span><span>${d.estrellas[L.id] ? '★'.repeat(d.estrellas[L.id]) : desbloqueado(T, i) ? 'Disponible' : 'Bloqueado'}</span><button class="jugar" data-t="${T.id}" data-i="${i}">Jugar</button></div>`).join('');
    const stats = (T.orden || Object.keys(d.stats)).map(k => {
      const e = T.estadistica?.(k); if (!e) return '';
      const s = d.stats[k] || {ok: 0, help: 0}, tot = s.ok + s.help;
      return `<div class="stat">${e.muestra}<b>${esc(e.etiqueta)}</b><span class="meter">${tot ? `<i class="ok" style="width:${s.ok / tot * 100}%"></i><i class="err" style="width:${s.help / tot * 100}%"></i>` : ''}</span><span>${tot ? `${s.ok} de ${tot} a la primera` : 'Sin jugar'}</span></div>`;
    }).join('');
    return `<h3>${esc(T.nombre)}</h3>${niveles}${stats ? `<div class="legend" style="margin-top:6px"><span><i style="background:#2DB24A"></i>A la primera</span><span><i style="background:#FF8A1C"></i>Con ayuda</span></div>${stats}` : ''}`;
  }).join('');
  hoja.innerHTML = `<h2 id="panel-title">Zona para papá o mamá</h2><p>Todo se guarda solo en este dispositivo.</p>
  <h3>Perfil</h3><p><b style="color:var(--ink)">${esc(p.nombre)}</b> · ${edadTexto(m)} · nivel ${t.nombre} ${t.icono} (${t.edad})</p>
  <div class="btns"><button id="z-perfil">Editar perfil</button><button id="z-nuevo">Agregar otro niño o niña</button></div>
  ${(P.otros || []).length ? `<p>Cambiar de jugador (cada uno tiene su propio avance):</p><div class="btns">${P.otros.map((o, i) => `<button class="z-cambiar" data-i="${i}">Jugar como ${esc(o.perfil.nombre)}</button>`).join('')}</div>` : ''}
  <h3>Niveles</h3><p>«Jugar» abre ese nivel directamente, aunque esté bloqueado, sin repetir los anteriores.</p>
  ${avance || '<p>Aún no hay avance.</p>'}
  <h3>Voz</h3>${camposVoz()}<div class="btns"><button id="z-probar">Probar voz</button></div>
  <h3>Opciones</h3><div class="btns">${temas.some(T => T.niveles.length && datosTema(T.id).todo) ? '<button id="z-bloq">Volver a bloquear los niveles</button>' : '<button id="z-todo">Abrir todos los niveles en el mapa</button>'}<button id="z-borrar" class="warn">Borrar progreso</button><button id="z-reset" class="warn">Borrar a ${esc(p.nombre)}</button></div>
  <div id="z-conf" hidden><p id="z-conf-t"></p><div class="btns"><button id="z-si" class="warn">Sí, borrar</button><button id="z-no">Cancelar</button></div></div>
  <div class="btns" style="margin-top:20px"><button id="z-cerrar" class="main">Volver al juego</button></div>`;
  panel.hidden = false; hoja.scrollTop = 0;
  conectarVoz(hoja);
  const volver = () => zonaPadres({temas, alCerrar, alReiniciar, alJugar});
  $('#z-nuevo').onclick = () => formularioPerfil(hoja, {titulo: 'Otro niño o niña', texto: `El avance de ${esc(p.nombre)} queda guardado. Pueden cambiar de jugador aquí mismo cuando quieran.`, boton: 'Guardar', alGuardar: volver, alCancelar: volver, nuevo: true});
  hoja.querySelectorAll('.z-cambiar').forEach(b => b.onclick = () => { cambiarNino(+b.dataset.i); volver(); });
  $('#z-probar').onclick = () => { actx(); decir(`¡Hola, ${p.pronuncia || p.nombre}! Soy Toby. ¿Dónde está la pelota roja?`, {guardar: false}); };
  $('#z-perfil').onclick = () => formularioPerfil(hoja, {titulo: 'Editar perfil', boton: 'Guardar', alGuardar: volver, alCancelar: volver});
  const fijarTodo = v => { temas.forEach(T => { if (T.niveles.length) datosTema(T.id).todo = v; }); guardar(); volver(); };
  $('#z-todo') && ($('#z-todo').onclick = () => fijarTodo(true));
  $('#z-bloq') && ($('#z-bloq').onclick = () => fijarTodo(false));
  hoja.querySelectorAll('.jugar').forEach(b => b.onclick = () => { panel.hidden = true; alCerrarPanel = null; alJugar(temas.find(T => T.id === b.dataset.t), +b.dataset.i); });
  let accion = null;
  const confirmar = (texto, f) => { accion = f; $('#z-conf-t').textContent = texto; $('#z-conf').hidden = false; $('#z-si').focus(); };
  $('#z-borrar').onclick = () => confirmar('Se borrarán estrellas, stickers y estadísticas. El perfil se mantiene.', () => { borrarProgreso(); volver(); });
  $('#z-reset').onclick = () => confirmar(`Se borrará el perfil de ${p.nombre} con todo su avance. No se puede deshacer.`, () => { if (borrarNino()) return volver(); panel.hidden = true; alCerrarPanel = null; alReiniciar(); });
  $('#z-si').onclick = () => accion?.();
  $('#z-no').onclick = () => { $('#z-conf').hidden = true; };
  $('#z-cerrar').onclick = cerrarPanel; $('#z-cerrar').focus({preventScroll: true});
}

// Aviso para el adulto cuando el navegador no trae voz en español (por ejemplo, dentro de una app).
export function avisoSinVoz(alSeguir) {
  hoja.innerHTML = `<h2 id="panel-title">Este navegador no tiene voz</h2>
  <p>${tieneSintesis ? 'No encontramos voces en español en este navegador.' : 'El navegador donde se abrió el juego no puede hablar.'} El juego necesita voz porque los niños no leen.</p>
  <p><b>Solución:</b> abre este mismo enlace en Google Chrome (Android) o en Safari (iPad o iPhone).</p>
  <div class="btns" style="margin-top:16px"><button id="nv-go" class="main">Jugar igual, sin voz</button></div>`;
  alCerrarPanel = alSeguir; panel.hidden = false; $('#nv-go').onclick = cerrarPanel;
}
