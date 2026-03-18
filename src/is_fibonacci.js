import ensurePositiveInt from './nearestBinetFib/ensurePositiveInt';
import isPerfectSquare from './nearestBinetFib/isPerfectSquare';

function is_fibonacci(value) {
  const n = ensurePositiveInt(value);
  const test1 = 5 * (n ** 2) + 4;
  const test2 = 5 * (n ** 2) - 4;
  return isPerfectSquare(test1) || isPerfectSquare(test2);
}

export { is_fibonacci };