const ensurePositiveInt = require('../sanitize/ensurePositiveInt');
const { PHI } = require('../exactValue/f_Binet');
const isPerfectSquare = require('../utils/isPerfectSquare');

function n_Binet(x) {
  x = ensurePositiveInt(x);
  if (x === 0) {
    return [1, 1];
  }

  const sqrt5 = Math.sqrt(5);
  const numPlus = x * sqrt5 + Math.sqrt(5 * x * x + 4);
  const numMinus = x * sqrt5 + Math.sqrt(5 * x * x - 4);

  const nPlus = Math.log(numPlus / 2) / Math.log(PHI);
  const nMinus = Math.log(numMinus / 2) / Math.log(PHI);

  if (isPerfectSquare(numPlus)) {
    return [nPlus, nPlus];
  } else if (isPerfectSquare(numMinus)) {
    return [nMinus, nMinus];
  } else {
    return [nPlus, nMinus];
  }
}

module.exports = { n_Binet };