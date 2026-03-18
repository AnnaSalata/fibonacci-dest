const { ensurePositiveInt } = require('./sanitize');
const { n_Binet } = require('./indexEstimator');
const { f_Binet } = require('./exactValue');

function nearest_Binet_fib(x) {
  const input = ensurePositiveInt(x);
  if (input === 0) return 0;
  const [n_plus, n_minus] = n_Binet(input);
  const roundedPlus = Math.round(n_plus);
  const roundedMinus = Math.round(n_minus);
  if (roundedPlus === roundedMinus) {
    return f_Binet(roundedPlus);
  }
  const fibPlus = f_Binet(roundedPlus);
  const fibMinus = f_Binet(roundedMinus);
  const diffPlus = Math.abs(fibPlus - input);
  const diffMinus = Math.abs(fibMinus - input);
  return diffPlus < diffMinus ? fibPlus : fibMinus;
}

module.exports = { nearest_Binet_fib };