const { ensurePositiveInt } = require('./nearestBinetFib/ensurePositiveInt');

/**
 * Determines whether the supplied value is a perfect square.
 *
 * @param {any} n – any value that can be coerced to a non‑negative integer.
 * @returns {boolean} true if n is a perfect square, false otherwise.
 * @throws {Error} if n cannot be converted to a non‑negative integer.
 */
function is_square(n) {
  const value = ensurePositiveInt(n);
  const root = Math.sqrt(value);
  const rounded = Math.trunc(root + 0.5);
  const isPerfect = (rounded * rounded) === value;
  return isPerfect;
}

module.exports = { is_square };