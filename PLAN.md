# Plan de desarrollo — Juego de Toby

> Estado: **plan v2 aprobado. Fases 0 y 1 listas** (Colores con 3 niveles ya funciona sobre el motor nuevo; Toby animado con cuerpo, gestos y fiestas). El prototipo actual (`index.html`, estación Colores) se **reemplaza**: sirve solo de referencia de reglas, voz y estilo.

## 1. Idea general
Juego preescolar (3 a 6 años) donde **Toby, un perrito animado y expresivo**, acompaña al niño por **varios temas de aprendizaje**. El niño elige el tema en el inicio y avanza por **niveles según su edad**. Toby siempre le habla **por su nombre**.

Ejemplo al abrir: *«¡Hola, Mateo! ¿Qué quieres jugar hoy?»* y aparecen los temas como íconos grandes.

**Meta a futuro:** publicarlo en Google Play y App Store. Por eso desde ya:
- el juego funciona **sin internet** y sin servicios externos (fuentes e imágenes incluidas en el proyecto);
- sin publicidad, sin cuentas, sin rastreo: los datos quedan solo en el dispositivo;
- el nombre del niño **no está fijo** en el código: lo configura cada familia.

## 2. Reglas que se mantienen
- **Todo por voz.** El niño no lee: en el juego no hay texto, solo íconos. Números, letras y formas aparecen solo cuando **son lo que se aprende** (el «3», la «A»), nunca como instrucción.
- **Felicitar siempre** con voz, sonido, animación de Toby y repitiendo lo aprendido: *«¡Muy bien, Mateo! Son tres manzanas.»*
- **Nunca «perdiste».** 1.er error: «¡Casi!» y la opción se atenúa. 2.º error: la respuesta correcta brilla.
- Botones grandes, partidas cortas (5 a 7 rondas).
- Solo la **zona de papá o mamá** tiene texto.

## 3. Configuración inicial (la hacen los padres)
La primera vez aparece una pantalla para el adulto (con texto):
1. **Nombre del niño** + botón «Escuchar cómo lo dice Toby». Si suena mal, se puede escribir como suena (solo para la voz).
2. **Fecha de nacimiento** → el juego calcula la edad y la actualiza solo. Define desde qué nivel parte cada tema.
3. Voz y velocidad de Toby.

Un solo niño por equipo. Todo se puede cambiar después en la zona de padres.

**Uso del nombre:** siempre en el saludo, al elegir tema y al terminar; en más o menos la mitad de las felicitaciones (en todas cansa y suena robótico).

## 4. Toby, mascota interactiva (nuevo)
El Toby actual es una imagen fija. El nuevo será un **personaje animado por partes** (orejas, ojos, cejas, boca, cola, patas), dibujado en SVG y animado con código, sin programas extra.

| Estado | Cuándo | Gestos |
|---|---|---|
| Reposo | esperando | respira, parpadea, mueve la cola de vez en cuando |
| Hablando | mientras suena la voz | mueve la boca, inclina la cabeza |
| Atento | esperando respuesta | mira hacia las opciones, orejas arriba |
| Feliz | acierto | salta, cola rápida, ojos felices, lengua afuera |
| Ánimo | error («¡Casi!») | ladea la cabeza, cara de «tú puedes» (nunca triste) |
| Celebración | fin del nivel | baila, voltereta |
| Cosquillas | el niño lo toca | se ríe, ladra, reacción al azar |

Además: Toby **mira hacia donde el niño toca** y le hace cariño la opción correcta cuando da la pista. Más adelante se le pueden sumar disfraces o accesorios como premios (stickers que se «ponen»).

*Alternativa si se quiere un acabado más profesional para las tiendas:* animarlo con **Rive** (herramienta de animación interactiva). Requiere diseñarlo en Rive; se evalúa después de la Fase 1.

### Varias mascotas
Además de Toby (el guía) hay mascotas compañeras que juegan con el niño. Comparten las mismas partes y gestos, con dibujo y ladrido propios.
- **Gamora** (pastora alemana): el niño le lanza piedras y ella las atrapa con la boca. Primera etapa: piedras de colores (nivel «Piedras con Gamora» en Colores). Más adelante puede volver en Números («lánzale tres piedras»).
- **Perla y Aurora** (poodles; Perla blanca con collar de perlas, Aurora damasco con moño rosado): acompañan el nivel Globos.
- **Rosita y Dulce** (yorkshires; moño rosado y moño morado): acompañan el nivel Calcetines.
- **Gallinas y pollitos** de la casa: para usar en Números y Cantidad («cuenta los pollitos») y en Animales.
- Celebraciones sin decir «fiesta»: basta con las animaciones (challas, estrellitas, globos).
- *Por decidir:* para las tiendas, que cada familia configure su propia mascota (nombre y raza), o elegir guía entre varias.

## 5. Pantallas
1. **Configuración** (primera vez, adultos).
2. **Inicio — elegir tema:** Toby saluda por el nombre; cuadrícula de temas con íconos grandes y estrellas ganadas.
3. **Mapa del tema:** camino de niveles con estrellas y candados; álbum de stickers.
4. **Juego:** Toby, parlante que repite, opciones grandes, puntitos de avance.
5. **Resultado:** estrellas, sticker, Toby celebra; otra vez / volver / siguiente.
6. **Zona de papá o mamá:** perfil, avance por tema y nivel, qué le cuesta más, voz, desbloquear, borrar. Se entra con una **pregunta para adultos** (ej. «toca el número treinta y dos»), como piden las tiendas en apps infantiles, en vez de solo mantener presionado.

## 6. Temas
| # | Tema | Ícono | Qué aprende | Grupo |
|---|---|---|---|---|
| 1 | Colores | paleta | primarios → secundarios → claro/oscuro | Prueba de admisión |
| 2 | Números | dado | reconocer y contar 1–5, luego 1–10 | Prueba de admisión |
| 3 | Cantidad y número | manzanas | relacionar cantidad con número, más/menos | Prueba de admisión |
| 4 | Secuencias y patrones | collar | completar ●○●○ ?, ordenar pasos | Prueba de admisión |
| 5 | Vocales | A E I O U | letra, sonido, vocal inicial | Prueba de admisión |
| 6 | Figuras geométricas | triángulo | círculo, cuadrado, triángulo, rectángulo, luego estrella, corazón, óvalo | Básicos |
| 7 | Comparaciones | elefante y ratón | grande/pequeño, arriba/abajo, delante/detrás, dentro/fuera, largo/corto, lleno/vacío, muchos/pocos | Básicos |
| 8 | Partes del cuerpo | carita | ojos, nariz, boca, manos… (tocándolas en Toby) | Básicos |
| 9 | Animales y sus sonidos | vaca | reconocer animales por su sonido y su casa | Sugerido |
| 10 | Emociones | caritas | feliz, triste, enojado, sorprendido (Toby las actúa) | Sugerido |
| 11 | Clasificar | canasto | agrupar por color, forma o tipo (frutas / ropa / juguetes) | Sugerido |
| 12 | Memoria | cartas | encontrar parejas | Sugerido |

«Partes del cuerpo» y «Emociones» aprovechan al nuevo Toby: el niño le toca la nariz o Toby pone cara de enojado.

## 7. Niveles por edad
Cada tema tiene niveles en tres tramos. La edad define el tramo de partida; los más altos se desbloquean jugando o desde la zona de padres.

| Tramo | Edad | Ej. Números | Ej. Vocales | Ej. Comparaciones |
|---|---|---|---|---|
| 🐣 Inicial | 3 a 4 | reconocer 1–3, contar hasta 3 | escuchar y tocar A, O | grande/pequeño |
| 🐥 Medio | 4 a 5 | 1–5, contar y tocar el número | 5 vocales, vocal inicial | arriba/abajo, dentro/fuera |
| 🐓 Avanzado | 5 a 6 | 1–10, más y menos | vocal inicial y final | delante/detrás, izquierda/derecha |

Un niño de 3 años y medio parte en Inicial y llega a Medio, que cubre la prueba.

### Etapas que mezclan lo aprendido
Cada etapa nueva combina lo de las anteriores: en Números, «¿dónde hay tres piedras blancas?» (número + color); en Figuras, «dos círculos rojos» (figura + número + color). Las opciones equivocadas comparten una de las características, para que el niño mire todas.

### Más interacción (no solo elegir la respuesta)
Un niño se aburre si todo es «toca la correcta». Cada tema debe tener juegos donde haga algo con las manos:
- **Arrear ovejas** (hecho): arrastrar ovejas al corral del color pedido; sobre el corral flota el número que va subiendo.
- **Lanzar piedras a Gamora** (hecho): la cantidad exacta, una por una.
- **Darle de comer a Gamora** (hecho): arrastrar huesos (de un color o cantidad) a su plato; al final se los come.
- **Huevos en la canasta** (hecho): tocar la gallina para que ponga, llevar los huevos a la canasta contando; al final sale un pollito. Con dos gallinas (blanca y café) hay que elegir el color.
- **Globos que suben** (hecho): reventar solo los del color, número o letra pedidos; arriba flota cuántos lleva.
- **¿Dónde está Gamora?** (hecho): se esconde tras un arbusto; la pista es el color de las flores, cuántas flores o el número del letrero.
- **Pintar figuras** (hecho): tocar (o arrastrar) un tarro de pintura y luego la figura. Estrena el tema Figuras.
- **Tren de patrones** (hecho): Gamora maneja el tren; completar el último vagón (AB, AAB, ABB, ABC). Estrena el tema Secuencias.
- Gamora acompaña todos los niveles.

## 8. Tipos de juego (motor común)
Los temas reutilizan pocos tipos de juego:

| Tipo | Cómo se juega | Lo usan |
|---|---|---|
| **Elegir** | «Toca el globo verde / el 3 / la A / el triángulo» | casi todos |
| **Contar** | tocar cada objeto mientras Toby cuenta, luego elegir el número | Números, Cantidad |
| **Relacionar** | unir grupo con número, dibujo con vocal | Cantidad, Vocales |
| **Completar patrón** | «¿qué sigue?» | Secuencias |
| **Escuchar** | Toby dice un sonido o palabra, el niño elige | Vocales, Animales |
| **Tocar en Toby** | «Tócale la nariz a Toby» | Partes del cuerpo |
| **Arrastrar** | llevar el objeto al lugar (dentro del canasto, arriba de la mesa) | Comparaciones, Clasificar |
| **Parejas** | dar vuelta cartas | Memoria |

## 9. Técnica
- Página web hecha con HTML, CSS y JavaScript, sin dependencias, en **varios archivos**: `index.html`, `motor/` (pantallas, voz, sonidos, progreso, Toby) y `temas/` (un archivo por tema).
- **Mientras se desarrolla:** vista previa local en la app y publicación como artefacto privado de Claude (se reemplaza el actual) para probarlo en Chrome o Safari.
- **Para las tiendas (fase final):** se empaqueta con **Capacitor**, que convierte la web en app de Android e iOS sin reescribirla.
- **Voz:** ahora `speechSynthesis` (prefiere es-CL). Para las tiendas conviene **grabar las frases fijas** (con una voz de calidad o una persona), porque la voz del navegador cambia según el equipo. El nombre del niño se sigue diciendo con la voz del equipo, o los padres lo **graban** en la configuración.
- Sonidos con Web Audio; progreso en `localStorage` (clave nueva `toby-v2`, el progreso del prototipo no se traspasa).
- *Riesgo:* las vocales aisladas («la /e/») pueden sonar raras con la voz del navegador; si pasa, se usan palabras (A de **a**vión) o grabaciones.

## 10. Fases
| Fase | Qué se entrega | Resultado jugable |
|---|---|---|
| 0. Base | vista previa local, estructura de archivos, motor, configuración (nombre, fecha), inicio con temas, mapa, resultado, zona de padres | «¡Hola, Mateo!» y los temas (sin contenido aún) |
| 1. Toby animado | Toby nuevo con sus estados y gestos | Toby reacciona, habla y celebra |
| 2. Colores | rehecho sobre el motor, con tramos por edad | Primer tema completo |
| 3. Números | | |
| 4. Vocales | | |
| 5. Cantidad y número | | |
| 6. Secuencias y patrones | | Cubre la prueba de admisión |
| 7. Figuras, Comparaciones, Partes del cuerpo | | Básicos |
| 8. Sugeridos | Animales, Emociones, Clasificar, Memoria | |
| 9. Tiendas | voces grabadas, íconos, Capacitor, política de privacidad, fichas de Play y App Store | Apps para publicar |

En cada fase: vista previa → se prueba con un niño → ajustes → commit y publicar el artefacto.
