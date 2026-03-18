const { ensurePositiveInt } = require('../sanitize/ensurePositiveInt');

const PHI = (1 + Math.sqrt(5)) / 2;
const PSI = (1 - Math.sqrt(5)) / 2;

/**
 * Calculates the nth Fibonacci number using Binet's formula.
 *
 * @param {any} nth - The index of the Fibonacci number to compute.
 * @returns {number} The nth Fibonacci number.
 * @throws {Error} If the input is zero or not a positive integer.
 */
function f_Binet(nth) {
  const n = ensurePositiveInt(nth);
  if (n === 0) {
    throw new Error('Zero is not a valid input for Fibonacci calculation.');
  }
  if (n === 1) {
    return 0;
  }
  const k = n - 1;
  const phiPow = PHI ** k;
  const psiPow = PSI ** k;
  const raw = (phiPow - psiPow) / Math.sqrt(5);
  return Math.round(raw);
}

module.exports = { f_Binet };