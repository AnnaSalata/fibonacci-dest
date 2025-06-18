package src;

const MAX_FIB_COUNT = 10000;
const ERROR_MESSAGES = {
    INVALID_INPUT: "Input must be a positive integer.",
    NEGATIVE_NUMBER: "Input cannot be negative.",
    ZERO_INPUT: "Input must be greater than zero.",
    EXCEEDS_MAX: `Input exceeds the maximum limit of ${MAX_FIB_COUNT}.`,
    NON_NUMERIC: "Input must be a valid number."
};

function calculateFibonacci(num) {
    if (typeof num !== 'number' || isNaN(num) || !Number.isInteger(num)) {
        return { error: ERROR_MESSAGES.NON_NUMERIC };
    }
    if (num < 0) {
        return { error: ERROR_MESSAGES.NEGATIVE_NUMBER };
    }
    if (num === 0) {
        return { error: ERROR_MESSAGES.ZERO_INPUT };
    }
    if (num > MAX_FIB_COUNT) {
        return { error: ERROR_MESSAGES.EXCEEDS_MAX };
    }

    const fibonacciList = [];
    let a = 0, b = 1;

    for (let i = 0; i < num; i++) {
        fibonacciList.push(a);
        [a, b] = [b, a + b];
    }

    console.log(`Fibonacci sequence up to ${num} terms:`, fibonacciList);
    console.log(`Displayed ${fibonacciList.length} Fibonacci numbers.`);
    return { fibonacciList };
}

module.exports = calculateFibonacci;