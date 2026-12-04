// Constructores de niveles para los juegos con movimiento (comer, huevos, globos, esconder, pintar, tren).
// Cada tema los usa con sus propios datos, así se mezclan colores, números y cantidades.
import {pick} from '../motor/util.js';
import {C, NUM, DIBUJO, cuantos, hueso, PLATO, anidar, huevo, gallina, NIDO, arbusto} from './comun.js';

const HU = {sust: 'hueso', plural: 'huesos', g: 'm'};

// Darle de comer a Gamora: arrastrar huesos a su plato.
export function comer({id, titulo, tramo, numeros, colores, mezclar, rondas, sticker, hola, clave}) {
  return {
    id, titulo, tramo, tipo: 'comer', campo: true, rondas, sticker, hola, clave, intro: [], vuela: 'nada',
    icono: `<svg viewBox="0 0 100 100">${anidar(PLATO.fondo, 4, 50, 92, 46)}${anidar(hueso(C[colores[0]]), 10, 22, 50, 30)}${anidar(hueso(C[colores[1] || colores[0]]), 40, 30, 50, 30)}${anidar(PLATO.frente, 4, 50, 92, 46)}</svg>`,
    elementos: numeros, colores, mezclar,
    pedir: (k, c) => k === 1
      ? pick([`Gamora tiene hambre. Dale ${cuantos(1, HU, c)}.`, `Llévale ${cuantos(1, HU, c)} al plato de Gamora.`])
      : pick([`Gamora tiene hambre. Dale ${cuantos(k, HU, c)}.`, `Pon ${cuantos(k, HU, c)} en el plato de Gamora.`, `Gamora quiere ${cuantos(k, HU, c)}. ¡Arrástralos a su plato!`])
  };
}

const HV = {sust: 'huevo', plural: 'huevos', g: 'm'};

// Huevos en la canasta: tocar la gallina para que ponga y llevar los huevos a la canasta.
export function huevos({id, titulo, tramo, numeros, gallinas, rondas, sticker, hola, clave}) {
  const dos = gallinas.length > 1;
  return {
    id, titulo, tramo, tipo: 'huevos', campo: true, rondas, sticker, hola, clave, intro: [], vuela: 'nada',
    icono: `<svg viewBox="0 0 100 100">${anidar(gallina(C[gallinas[0]]), 14, 4, 72, 72)}${anidar(NIDO, 4, 62, 92, 38)}${anidar(huevo(C[gallinas[1] || gallinas[0]]), 60, 60, 26, 32)}</svg>`,
    elementos: numeros, gallinas,
    pedir: (k, c) => dos
      ? pick([`Junta ${cuantos(k, HV, c)} en la canasta. Toca a la gallina ${C[c].f} para que ponga.`, `Necesitamos ${cuantos(k, HV, c)}. ¿Qué gallina los pone?`])
      : pick([`Junta ${cuantos(k, HV)} en la canasta. Toca a la gallina para que ponga huevos.`, `La gallina va a poner huevos. Junta ${cuantos(k, HV)} en la canasta.`])
  };
}

const GL = {sust: 'globo', plural: 'globos', g: 'm'};
const conGlobos = (n, resto) => `${n === 1 ? 'un globo' : NUM[n] + ' globos'} ${resto}`;

// Globos que suben: reventar solo los pedidos. marca: 'color' (de ese color), 'numero' o 'vocal' (con esa marca).
export function globos({id, titulo, tramo, marca, elementos, colores, cantidades, lento, rondas, sticker, hola, clave}) {
  const D = {
    color: {
      nombre: el => `Ese globo es ${C[el].m}`, busca: m => `Busca globos ${C[m].mp}.`,
      pedir: (n, m) => pick([`Revienta ${cuantos(n, GL, m)}.`, `¡Pum! Revienta ${cuantos(n, GL, m)}.`]),
      final: (n, m) => `¡Reventaste ${cuantos(n, GL, m)}!`
    },
    numero: {
      nombre: el => `Ese globo tiene el número ${NUM[el]}`, busca: m => `Busca el número ${NUM[m]}.`,
      pedir: (n, m) => `Revienta ${conGlobos(n, `con el número ${NUM[m]}`)}.`,
      final: (n, m) => `¡Reventaste ${conGlobos(n, `con el número ${NUM[m]}`)}!`
    },
    vocal: {
      nombre: el => `Ese globo tiene la ${el}`, busca: m => `Busca la ${m}.`,
      pedir: (n, m) => `Revienta ${conGlobos(n, `con la letra ${m}`)}.`,
      final: (n, m) => `¡Reventaste ${conGlobos(n, `con la letra ${m}`)}!`
    }
  }[marca];
  const ic = colores || elementos;
  return {
    id, titulo, tramo, tipo: 'globos', campo: true, rondas, sticker, hola, intro: [], vuela: 'nada',
    icono: `<svg viewBox="0 0 100 100">${[[2, 24, 0], [34, 4, 1], [62, 20, 2]].map(([x, y, i]) => anidar(DIBUJO.globo(C[ic[i % ic.length]] || C.rojo), x, y, 38, 70)).join('')}</svg>`,
    elementos, marca, colores, cantidades, lento, clave,
    nombre: el => D.nombre(marca === 'numero' ? +el : el), busca: D.busca, pedir: D.pedir, final: D.final
  };
}

const FL = {sust: 'flor', plural: 'flores', g: 'f'};
const AQUI = () => pick(['¡Aquí no está! Salió otro amigo.', '¡Uy! Aquí hay otro animalito.', '¡Aquí no está Gamora!']);

// ¿Dónde está Gamora?: se esconde detrás de un arbusto; la pista es el color de las flores,
// cuántas flores tiene o el número del letrero. rondas = cuántos arbustos hay en cada ronda.
export function esconder({id, titulo, tramo, pista, elementos, colores, rondas, sticker, hola, clave}) {
  const D = {
    color: {
      donde: m => `arbusto con flores ${C[m].fp}`,
      casi: (el, m) => `${AQUI()} Este arbusto tiene flores ${C[el].fp}. Gamora está en el de flores ${C[m].fp}.`
    },
    cantidad: {
      donde: m => `arbusto que tiene ${cuantos(m, FL)}`,
      casi: (el, m) => `${AQUI()} Este arbusto tiene ${cuantos(el, FL)}. Busca el que tiene ${cuantos(m, FL)}.`
    },
    numero: {
      donde: m => `arbusto con el número ${NUM[m]}`,
      casi: (el, m) => `${AQUI()} Este es el número ${NUM[el]}. Busca el número ${NUM[m]}.`
    }
  }[pista];
  const ic = pista === 'color' ? arbusto(C[elementos[0]], 3) : arbusto(C[(colores || ['rosado'])[0]], 3);
  return {
    id, titulo, tramo, tipo: 'esconder', campo: true, rondas, sticker, hola, intro: [], vuela: 'nada',
    icono: ic, elementos, pista, colores, clave,
    pedir: m => pick([`¿Dónde está Gamora? Se escondió detrás del ${D.donde(m)}.`, `Gamora está escondida detrás del ${D.donde(m)}. ¡Búscala!`]),
    casi: D.casi,
    final: m => pick([`¡La encontraste! Gamora estaba detrás del ${D.donde(m)}.`, `¡Ahí estaba Gamora! En el ${D.donde(m)}.`])
  };
}
