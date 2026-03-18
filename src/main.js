const prompt = require('prompt-sync')();
const { ensure_positive_int } = require('./ensure_positive_int');
const { is_fibonacci } = require('./is_fibonacci');

const TRUNCATE_AFTER_THIS_MANY = 10000;

function fibList(num) {
    let statusMessage = '';
    if (num > TRUNCATE_AFTER_THIS_MANY) {
        num = TRUNCATE_AFTER_THIS_MANY;
        statusMessage = `Truncated output after ${TRUNCATE_AFTER_THIS_MANY} numbers.`;
    }
    const fibNumbers = [];
    if (num >= 1) fibNumbers.push(0);
    if (num >= 2) fibNumbers.push(1);
    while (fibNumbers.length < num) {
        const next = fibNumbers[fibNumbers.length - 1] + fibNumbers[fibNumbers.length - 2];
        fibNumbers.push(next);
    }
    return [fibNumbers, statusMessage];
}

function myFib(count) {
    const num = Number(count);
    if (Number.isNaN(num)) throw new Error('Invalid input – not a number');
    if (num < 0) throw new Error('Invalid input – negative count');
    return fibList(Math.trunc(num));
}

const rawInput = prompt('Enter the number of terms: ');
const termCount = ensure_positive_int(rawInput);
try {
    const [fibArray, statusMsg] = myFib(termCount);
    fibArray.forEach(num => console.log(num));
    if (statusMsg) console.log(statusMsg);
} catch (err) {
    console.error(err.message);
}

const demoInput = prompt('Enter a number to test for Fibonacci membership (or press Enter to skip): ');
if (demoInput) {
    try {
        const result = is_fibonacci(demoInput);
        console.log(`${demoInput} is ${result ? '' : 'not '}a Fibonacci number.`);
    } catch (e) {
        console.error(e.message);
    }
}

module.exports = {
    fibList,
    myFib,
    TRUNCATE_AFTER_THIS_MANY
};