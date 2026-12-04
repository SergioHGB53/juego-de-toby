// Genera los íconos PNG de la app a partir de tools/icono.html con Chrome o Edge sin ventana.
// Requiere la vista previa local encendida (node tools/servidor.mjs 5173).
// Uso: node tools/iconos.mjs
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const nav = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
if (!nav) throw new Error('No encontré Chrome ni Edge');
mkdirSync(raiz + 'iconos', {recursive: true});
for (const [nombre, t, q = ''] of [['icono-512.png', 512], ['icono-192.png', 192], ['apple-touch-icon.png', 180], ['icono-mascara-512.png', 512, '?mascara']]) {
  execFileSync(nav, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--force-device-scale-factor=${t / 512}`,
    '--window-size=512,512', `--screenshot=${raiz}iconos/${nombre}`, '--virtual-time-budget=5000',
    'http://localhost:5173/tools/icono.html' + q], {stdio: 'ignore'});
  console.log('iconos/' + nombre);
}
