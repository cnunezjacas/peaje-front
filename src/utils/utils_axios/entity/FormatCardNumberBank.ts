/**
 * Formatea un número de tarjeta bancaria al formato estándar con guiones
 * Convierte "9876123221232131" o "9876-1232-2123-2131" a "9876-1232-2123-2131"
 *
 * @param cardNumber - Número de tarjeta (con o sin guiones)
 * @returns Número formateado con guiones cada 4 dígitos
 */
const FormatCardNumberBank = async (cardNumber: string): Promise<string> => {
  // 1. Limpiar el input: eliminar guiones, espacios y cualquier caracter no numérico
  const cleanNumber = cardNumber.replace(/[^\d]/g, '');

  // 2. Dividir en grupos de 4 dígitos y unir con guiones
  const result = cleanNumber.match(/.{1,4}/g)?.join('-') || '';

  return result;
};

export default FormatCardNumberBank;
