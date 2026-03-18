const { fitLogPrediction } = require('./fitLogPrediction');

function fitFibPrediction(x, m, b) {
  const logValue = fitLogPrediction(x, m, b);
  const expValue = Math.exp(logValue);
  return Math.round(expValue);
}

module.exports = { fitFibPrediction };