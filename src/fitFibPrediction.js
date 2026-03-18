const { fitLogPrediction } = require('./fitLogPrediction');

function fitFibPrediction(x, m, b) {
    const logValue = fitLogPrediction(x, m, b);
    const expValue = Math.exp(logValue);
    const result = Math.round(expValue);
    return result;
}

module.exports = { fitFibPrediction };