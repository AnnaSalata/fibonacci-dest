const prompt = require('prompt-sync')();
const { fitLogPrediction } = require('./fitLogPrediction');
const { fitFibPrediction } = require('./fitFibPrediction');

const TRUNCATE_AFTER_THIS_MANY = 10000;

function fibList(num) {
    if (num < 0) {
        throw new Error('Invalid input. <num> must be a positive integer.');
    }
    let fibNumbers = [];
    let statusMessage = '';
    if (num >= 1) fibNumbers.push(0);
    if (num >= 2) fibNumbers.push(1);
    if (num > TRUNCATE_AFTER_THIS_MANY) {
        statusMessage = `Truncated output after ${TRUNCATE_AFTER_THIS_MANY} numbers.`;
        num = TRUNCATE_AFTER_THIS_MANY;
    }
    for (let i = 2; i < num; i++) {
        const next = fibNumbers[i - 2] + fibNumbers[i - 1];
        fibNumbers.push(next);
    }
    return [fibNumbers, statusMessage];
}

function myFib(num) {
    if (typeof num !== 'number') {
        // allow subsequent handling
    }
    if (num < 0) {
        throw new Error('Invalid input. <num> must be a positive integer.');
    }
    return fibList(num);
}

if (require.main === module) {
    const rawInput = prompt('Enter the number of terms: ');
    const number = parseInt(rawInput, 10);
    let result, message;
    try {
        [result, message] = myFib(number);
    } catch (e) {
        console.error(e.message);
        process.exit(1);
    }
    result.forEach(n => console.log(n));
    if (message) {
        console.log(message);
    }
}

module.exports = {
    fitLogPrediction,
    fitFibPrediction,
    myFib,
    fibList,
    TRUNCATE_AFTER_THIS_MANY
};