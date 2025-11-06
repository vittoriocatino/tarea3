/**
 * Suma dos números
 * @param {number} a - Primer número
 * @param {number} b - Segundo número
 * @returns {number} La suma de a y b
 */
function suma(a, b) {
  return a + b;
}

/**
 * Resta dos números
 * @param {number} a - Primer número
 * @param {number} b - Segundo número
 * @returns {number} La resta de a menos b
 */
function resta(a, b) {
  return a - b;
}

/**
 * Multiplica dos números
 * @param {number} a - Primer número
 * @param {number} b - Segundo número
 * @returns {number} La multiplicación de a por b
 */
function multiplica(a, b) {
  return a * b;
}

/**
 * Divide dos números
 * @param {number} a - Numerador
 * @param {number} b - Denominador
 * @returns {number} La división de a entre b
 * @throws {Error} Si el denominador es cero
 */
function divide(a, b) {
  if (b === 0) {
    throw new Error('No se puede dividir por cero');
  }
  return a / b;
}

module.exports = {
  suma,
  resta,
  multiplica,
  divide
};
