// Junta el juego en un solo archivo HTML (CSS y JS dentro) para publicarlo como artefacto de Claude.
// Uso: node tools/empaquetar.mjs   →   dist/toby.html
// El artefacto agrega su propio <!doctype>/<html>/<head>/<body>, por eso se quitan aquí.
// Cada módulo queda envuelto en una función; los import/export se traducen a un registro común.
// Solo entiende las formas que usa este proyecto: import {a, b} from, import x from, import '…',
// export const/let/function/async function NOMBRE y export default.
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {posix} from 'node:path';
import {fileURLToPath} from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const leer = p => readFile(raiz + p, 'utf8');

const modulos = new Map(); // ruta → {deps, cuerpo, exports}
async function cargar(ruta) {
  if (modulos.has(ruta)) return;
  modulos.set(ruta, null);
  let src = await leer(ruta);
  const deps = [], exp = [];
  const resolver = r => posix.normalize(posix.join(posix.dirname(ruta), r));
  src = src.replace(/^import\s+\{([^}]*)\}\s+from\s+'([^']+)';?/gm, (_, nombres, r) => { const d = resolver(r); deps.push(d); return `const {${nombres.replace(/\b([\w$]+)\s+as\s+([\w$]+)/g, '$1: $2')}} = __M['${d}'];`; });
  src = src.replace(/^import\s+(\w+)\s+from\s+'([^']+)';?/gm, (_, nombre, r) => { const d = resolver(r); deps.push(d); return `const ${nombre} = __M['${d}'].default;`; });
  src = src.replace(/^import\s+'([^']+)';?/gm, (_, r) => { deps.push(resolver(r)); return ''; });
  src = src.replace(/^export\s+(const|let|function|async function)\s+([\w$]+)/gm, (_, k, n) => { exp.push(n); return `${k} ${n}`; });
  src = src.replace(/^export\s+default\s+/m, () => { exp.push('default: __default'); return 'const __default = '; });
  if (/^\s*(import|export)\b/m.test(src)) throw new Error(`Forma de import/export no reconocida en ${ruta}`);
  modulos.set(ruta, {deps, cuerpo: src, exports: exp});
  for (const d of deps) await cargar(d);
}

const orden = [], vistos = new Set();
function ordenar(r) { if (vistos.has(r)) return; vistos.add(r); modulos.get(r).deps.forEach(ordenar); orden.push(r); }

let html = await leer('index.html');
const entrada = /<script type="module" src="([^"]+)"><\/script>/.exec(html)[1];
await cargar(entrada); ordenar(entrada);

const js = `'use strict';\nconst __M = {};\n` + orden.map(r => {
  const m = modulos.get(r);
  return `// ---- ${r}\n__M['${r}'] = (() => {\n${m.cuerpo}\nreturn {${m.exports.join(', ')}};\n})();`;
}).join('\n');
const css = await leer('css/estilos.css');

html = html
  .replace(/<!doctype html>\s*/i, '').replace(/<\/?html[^>]*>\s*/g, '').replace(/<\/?head>\s*/g, '').replace(/<\/?body>\s*/g, '')
  // Lo de la app instalable (manifiesto, íconos) no sirve dentro del artefacto.
  .replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\s*/g, '').replace(/<meta name="(apple-)?mobile-web-app-[^>]*>\s*/g, '')
  .replace(/<meta charset[^>]*>\s*/, '').replace(/<meta name="viewport"[^>]*>\s*/, '')
  .replace(/<link rel="stylesheet" href="css\/estilos.css">/, () => `<style>\n${css}</style>`)
  .replace(/<script type="module" src="[^"]+"><\/script>/, () => `<script>\n(() => {\n${js}\n})();\n</script>`);

await mkdir(raiz + 'dist', {recursive: true});
await writeFile(raiz + 'dist/toby.html', html);
console.log(`dist/toby.html listo: ${orden.length} módulos, ${(html.length / 1024).toFixed(0)} KB`);
