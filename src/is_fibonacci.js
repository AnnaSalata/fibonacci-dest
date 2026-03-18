const { ensure_positive_int } = require('./ensure_positive_int/ensure_positive_int');
const { is_square } = require('./is_square/is_square');

/**
 * Determines whether a given value is a Fibonacci number.
 *
 * @param {any} value - The value to test; will be coerced to a non‑negative integer.
 * @returns {boolean} `true` if the value is a Fibonacci number, otherwise `false`.
 * @throws {Error} If the input cannot be validated as a non‑negative integer.
 */
function is_fibonacci(value) {
  const n = ensure_positive_int(value);
  const test1 = 5 * n * n + 4;
  const test2 = 5 * n * n - 4;
  const isTest1Square = is_square(test1);
  const isTest2Square = is_square(test2);
  return isTest1Square || isTest2Square;
}

module.exports = { is_fibonacci };