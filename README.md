# Juego de Toby

Juego preescolar (3 a 6 años). Toby, un perrito, guía cada actividad **solo con voz** (el niño no lee), llama al niño por su nombre, celebra cada acierto y nunca dice «perdiste». El plan completo está en [PLAN.md](PLAN.md).

## Estado
- **Fase 1 (Toby animado) lista:** cuerpo entero con gestos (reposo, atento, feliz, ánimo, saluda, cosquillas, fiesta), mira lo que el niño toca, felicitaciones variadas con nombre y género, confeti, estrellitas, globos, aplausos y fanfarria.
- **Fase 0 (base) lista:** configuración por los padres (nombre, pronunciación, fecha de nacimiento, voz), inicio con 12 temas, mapa por tema, juego, resultado, zona de padres con pregunta para adultos.
- **Números:** 6 niveles (reconocer 1–3 y 1–5, contar pelotas y pollitos tocando, y mezclas número + color: «tres piedras blancas» con Gamora, «cuatro globos verdes» con Perla y Aurora).
- **Vocales:** 4 niveles (A-E-I, O-U, ¿con qué vocal empieza? con dibujos, y vocales de colores).
- **Colores:** 5 niveles; colores nuevos blanco, negro, gris, rosado, café y celeste (nivel Lápices de colores).
- **Cantidad y número:** 8 niveles, con ovejas que se arrastran al corral (más y menos, lanzar a Gamora la cantidad exacta, número → cantidad, y cantidad + color con piedras revueltas).
- Los demás temas aparecen «en preparación» (reloj de arena).

## Colaborar
El nombre y la fecha de nacimiento del niño se configuran en cada teléfono y quedan solo ahí; no van en el código.

## Probar en el computador
```
node tools/servidor.mjs
```
y abrir http://localhost:5173. En Claude Code: vista previa «toby» (`.claude/launch.json`).
Hace falta un servidor (no abrir `index.html` con doble clic) porque el código usa módulos de JavaScript.

## Instalar en el teléfono
El juego es una app web instalable (`manifest.webmanifest`, `sw.js`, `iconos/`). Abrir https://sergiohgb53.github.io/juego-de-toby/ en Chrome (Android) o Safari (iPhone/iPad) y elegir «Instalar app» o «Agregar a pantalla de inicio». Después de abrirla una vez con internet, funciona sin conexión.
Los íconos se regeneran con `node tools/iconos.mjs` (con la vista previa encendida).

## Publicar como artefacto
```
node tools/empaquetar.mjs
```
genera `dist/toby.html` (un solo archivo con el CSS y el JS dentro, sin `<!doctype>`/`<html>`/`<body>`, que agrega la publicación). `dist/` no se guarda en git.

## Estructura
```
index.html            pantallas (sin texto para el niño)
css/estilos.css
js/app.js             arranque y navegación entre pantallas
js/motor/             util, progreso, voz, sonidos, toby, iconos, juego (motor común), padres
js/motor/tipos/       tipos de juego (elegir, contar, dar, arrear; viene patrón…)
js/temas/             un archivo por tema + index.js (catálogo del inicio)
tools/servidor.mjs    servidor estático para la vista previa
tools/empaquetar.mjs  arma dist/toby.html para publicar
```

## Notas técnicas
- Sin dependencias. Voz con `speechSynthesis` (prefiere es-CL); sonidos con Web Audio.
- Progreso solo en el dispositivo (`localStorage`, clave `toby-v2`).
- Zona de padres: engranaje arriba a la derecha → tocar el número escrito en palabras.
- Dentro de la app de Claude en Android no hay voz; usar Chrome (Android) o Safari (iPad/iPhone).

## App Android (APK)
`android/` es el proyecto Android generado con [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) (Trusted Web Activity): la app abre https://sergiohgb53.github.io/juego-de-toby/ a pantalla completa usando el Chrome del teléfono, así que la voz y el modo sin internet funcionan igual que en la web.
- Paquete: `io.github.sergiohgb53.juegodetoby`. Configuración en `android/twa-manifest.json`.
- La llave de firma **no** está en el repositorio. La verificación del dominio está en https://sergiohgb53.github.io/.well-known/assetlinks.json (repo `sergiohgb53.github.io`).
- Los cambios del juego no requieren un APK nuevo: la app siempre carga la versión publicada.
