// Ayudas para probar en el navegador (solo desarrollo; no entra al paquete).
// En la consola: await import('/tools/prueba.js'); await __ir('colores', 2)
window.__log = [];
const hablar = speechSynthesis.speak.bind(speechSynthesis);
speechSynthesis.speak = u => { window.__log.push(u.text); hablar(u); };
const W = {uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, trece: 13, catorce: 14, quince: 15, 'dieciséis': 16, diecisiete: 17, dieciocho: 18, diecinueve: 19, veinte: 20, veintiuno: 21, 'veintidós': 22, 'veintitrés': 23, veinticuatro: 24, veinticinco: 25, 'veintiséis': 26, veintisiete: 27, veintiocho: 28, veintinueve: 29, treinta: 30, cuarenta: 40, cincuenta: 50, sesenta: 60, setenta: 70, ochenta: 80, noventa: 90};
const sl = ms => new Promise(r => setTimeout(r, ms));
// Abre un nivel desde la zona de padres y aprieta «a jugar».
window.__ir = async (tema, i) => {
  document.querySelector('#parent').click(); await sl(300);
  const t = document.querySelector('#sheet').innerText.toLowerCase();
  let val = 0; t.split(/[^a-záéíóúñ]+/).forEach(w => { if (W[w]) val += W[w]; });
  const b = [...document.querySelectorAll('.gate-nums button')].find(b => +b.textContent === val);
  if (!b) return 'puerta? ' + val;
  b.click(); await sl(300);
  const j = document.querySelector(`.jugar[data-t="${tema}"][data-i="${i}"]`); if (!j) return 'no hay nivel';
  j.click();
  for (let k = 0; k < 160; k++) { await sl(250); const g = document.querySelector('.go'); if (g) { g.click(); await sl(300); return 'ok'; } }
  return 'no apareció el botón';
};
const ev = (el, tipo, x, y) => el.dispatchEvent(new PointerEvent(tipo, {pointerId: 1, clientX: x, clientY: y, bubbles: true}));
const centro = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
window.__tap = el => { const [x, y] = centro(el); ev(el, 'pointerdown', x, y); ev(el, 'pointerup', x, y); };
window.__drag = (el, dest) => { const [x, y] = centro(el), [a, b] = centro(dest); ev(el, 'pointerdown', x, y); ev(el, 'pointermove', a, b); ev(el, 'pointerup', a, b); };
