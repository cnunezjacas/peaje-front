//Función para realizar el Capitalize del nombre del organismo

import { STRINGS } from 'utils/string';

function capitalizeWords(str, capitalizeFirstWord = false) {
  // Dividimos la cadena en palabras
  const words = str.split(' ');

  // Si capitalizeFirstWord es true, solo capitalizamos la primera palabra
  if (capitalizeFirstWord) {
    // Capitalizamos solo la primera palabra
    words[0] = words[0][0].toUpperCase() + words[0].slice(1).toLowerCase();
    // Las demás palabras en minúsculas
    for (let i = 1; i < words.length; i++) {
      words[i] = words[i].toLowerCase();
    }
  } else {
    // Capitalizamos la primera letra de cada palabra
    for (let i = 0; i < words.length; i++) {
      words[i] = words[i][0].toUpperCase() + words[i].slice(1).toLowerCase();
    }
  }

  // Unimos las palabras y devolvemos la cadena
  return words.join(' ');
}
//Permite saber la URL donde te encuentras

// ✅ DESPUÉS:
const searchWebPath = (path) => {
  // 1. Eliminar barra inicial si existe
  // 2. Eliminar prefijo 'gest_' si existe
  // 3. Split por '_' para obtener partes
  const cleanPath = path.replace(/^\/(gest_)?/, '');
  return cleanPath.split('_').filter(Boolean); // filter(Boolean) elimina strings vacíos
};

const getNumberForPage = () => {
  let aux = [10, 15, 20, 50, 0];
  return aux;
};

const getGestFemale = () => {
  const gestFemale = [
    STRINGS.provinciaLowercase.toUpperCase(),
    STRINGS.monedasLowercase.toUpperCase(),
    STRINGS.formaDePagoLowercase.toUpperCase(),
    STRINGS.estacionesLowercase.toUpperCase(),
    STRINGS.cuentaLowercase.toUpperCase(),
    STRINGS.tarjeta_blancaLowercase.toUpperCase(),
    STRINGS.tarjeta_producidaLowercase.toUpperCase(),
  ];
  return gestFemale;
};

const isCamelCase = (str) => {
  const isCamelCase = /[a-z][A-Z]/.test(str);
  return isCamelCase;
};

// Si quieres separar las palabras
const JoinCamelCase = (str) => {
  // Verifica si la cadena está en camelCase usando una expresión regular
  const WordisCamelCase = isCamelCase(str);

  if (!WordisCamelCase) {
    // Si no está en camelCase, devuelve la cadena original
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // Reemplaza las mayúsculas precedidas por minúsculas por un espacio y la letra en mayúscula
  const result = str.replace(/([a-z])([A-Z])/g, '$1 $2');

  // Opcional: convertir la primera letra a minúscula y las demás en mayúscula si quieres un formato específico
  // Aquí, simplemente convertir la primera letra de toda la frase a minúscula
  return result.charAt(0).toUpperCase() + result.slice(1).toLowerCase();
};

const cardOfBankToNumber = (card) => {
  let numero;
  if (card.includes('-')) {
    // Elimina los guiones
    const sinGuiones = card.replace(/-/g, '');
    // Convierte la cadena sin guiones a número
    numero = Number(sinGuiones);
  } else {
    return Number(card);
  }

  return numero;
};

export default {
  capitalizeWords,
  searchWebPath,
  getGestFemale,
  getNumberForPage,
  JoinCamelCase,
  isCamelCase,
  cardOfBankToNumber,
};
