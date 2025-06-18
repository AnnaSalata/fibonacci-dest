package fibonacci;

const FIB_LIMIT = 10000;
const MAX_FIBONACCI_COUNT = 10000;

function calculateFibonacci(n) {
    if (n < 0 || n > FIB_LIMIT) {
        throw new Error("Input must be a non-negative integer not exceeding " + FIB_LIMIT);
    }
    if (n === 0) return 0;
    if (n === 1) return 1;
    
    let a = 0, b = 1, c;
    for (let i = 2; i <= n; i++) {
        c = a + b;
        a = b;
        b = c;
    }
    return b;
}

function isValidInput(input) {
    const num = parseFloat(input);
    return !isNaN(num) && Number.isInteger(num) && num >= 0;
}

function convertToInteger(input) {
    if (typeof input !== 'string') {
        throw new Error("Input must be a string");
    }
    return Math.floor(parseFloat(input));
}

function generateFibonacci(count) {
    if (count < 0 || count > MAX_FIBONACCI_COUNT) {
        throw new Error("Count must be a non-negative integer not exceeding " + MAX_FIBONACCI_COUNT);
    }
    const fibArray = [];
    for (let i = 0; i < count; i++) {
        fibArray.push(calculateFibonacci(i));
    }
    return fibArray;
}

module.exports = {
    calculateFibonacci,
    isValidInput,
    convertToInteger,
    generateFibonacci
};