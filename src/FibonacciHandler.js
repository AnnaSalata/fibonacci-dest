package src;

const prompt = require('prompt-sync')();
const ErrorHandler = require('./ErrorHandler');

function handleFibonacciRequest(inputValue) {
    const input_value = parseInt(inputValue, 10);
    let error_message = '';

    if (isNaN(input_value)) {
        error_message = 'Invalid input. Please enter a valid integer.';
        console.error('Invalid request:', inputValue);
        return ErrorHandler.handleError(error_message);
    }

    if (input_value < 0) {
        error_message = 'Negative numbers are not valid for Fibonacci calculations.';
        console.error('Invalid request:', error_message);
        return ErrorHandler.handleError(error_message);
    }

    const fibonacci = (n) => {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    };

    const result = fibonacci(input_value);
    console.log(`Fibonacci of ${input_value} is ${result}`);
    return result;
}