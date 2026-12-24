//Función para realizar el Capitalize del nombre del organismo

import { STRINGS } from 'src/utils/strings';

function capitalizeWords(str: string, capitalizeFirstWord = false): string {
  // Dividimos la cadena en palabras
  const words = str.split(' ');

  const capitalize = (word: string): string =>
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();

  // Si capitalizeFirstWord es true, solo capitalizamos la primera palabra
  if (capitalizeFirstWord) {
    // Capitalizamos solo la primera palabra
    if (words[0] !== undefined) words[0] = capitalize(words[0]);
    // Las demás palabras en minúsculas
    for (let i = 1; i < words.length; i++) {
      words[i] = (words[i] ?? '').toLowerCase();
    }
  } else {
    // Capitalizamos la primera letra de cada palabra
    for (let i = 0; i < words.length; i++) {
      words[i] = capitalize(words[i] ?? '');
    }
  }

  // Unimos las palabras y devolvemos la cadena
  return words.join(' ');
}

//Permite saber la URL donde te encuentras
const searchWebPath = (path: string): string[] => {
  // 1. Eliminar barra inicial si existe
  // 2. Eliminar prefijo 'gest_' si existe
  // 3. Split por '_' para obtener partes
  const cleanPath = path.replace(/^\/(gest_)?/, '');
  return cleanPath.split('_').filter(Boolean); // filter(Boolean) elimina strings vacíos
};

const getNumberForPage = (): number[] => {
  const aux = [10, 15, 20, 50, 0];
  return aux;
};

const getGestFemale = (): string[] => {
  const gestFemale = [
    STRINGS.provinceKey.toUpperCase(),
    STRINGS.currencyKey.toUpperCase(),
    STRINGS.paymentMethodText.toUpperCase(),
    STRINGS.stationKey.toUpperCase(),
    STRINGS.accountKey.toUpperCase(),
    STRINGS.whiteCardKey.toUpperCase(),
    STRINGS.producedCardKey.toUpperCase(),
  ];
  return gestFemale;
};

const isCamelCase = (str: string): boolean => {
  const result = /[a-z][A-Z]/.test(str);
  return result;
};

// Si quieres separar las palabras
const JoinCamelCase = (str: string): string => {
  // Verifica si la cadena está en camelCase usando una expresión regular
  const WordisCamelCase = isCamelCase(str);

  if (!WordisCamelCase) {
    // Si no está en camelCase, devuelve la cadena original
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // Reemplaza las mayúsculas precedidas por minúsculas por un espacio y la letra en mayúscula
  const result = str.replace(/([a-z])([A-Z])/g, '$1 $2');

  // Aquí, simplemente convertir la primera letra de toda la frase a minúscula
  return result.charAt(0).toUpperCase() + result.slice(1).toLowerCase();
};

const cardOfBankToNumber = (card: string): number => {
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
