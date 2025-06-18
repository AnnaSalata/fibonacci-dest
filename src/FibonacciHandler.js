package src;

const prompt = require('prompt-sync')();
const ErrorHandler = require('./ErrorHandler');

function handleFibonacciRequest(inputValue) {
    if (typeof inputValue !== 'string' || inputValue.trim() === '') {
        console.log('Invalid input: empty string');
        return ErrorHandler('Input must be a valid integer.');
    }
    const input_value = parseInt(inputValue, 10);
    if (isNaN(input_value)) {
        console.log('Invalid input: not a number');
        return ErrorHandler('Input must be a valid integer.');
    }
    if (input_value < 0) {
        console.log('Invalid input: negative number');
        return ErrorHandler('Negative numbers are not valid for Fibonacci calculations.');
    }
    return fibonacci(input_value);
}

function fibonacci(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

module.exports = { handleFibonacciRequest };