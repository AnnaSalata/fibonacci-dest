const linearCalculator = require('./linearCalculator');

function fitLogPrediction(x, m, b) {
  const logEst = linearCalculator(x, m, b);
  const rawValue = Math.exp(logEst);
  const rounded = Math.round(rawValue);
  return rounded;
}

module.exports = { fitLogPrediction };