package main;

import promptSync from 'prompt-sync';
import { isValidInput, generateFibonacci } from './fibonacci.js';
import { FibonacciHandler } from './FibonacciHandler.js';
import { ErrorHandler } from './ErrorHandler.js';

const MAX_FIBONACCI_COUNT = 10000;
const prompt = promptSync();

const userInput = prompt('Enter the number of Fibonacci numbers to generate: ');

if (!isValidInput(userInput)) {
    ErrorHandler.displayError('Invalid input. Please enter a positive integer.');
    process.exit(1);
}

const count = parseInt(userInput, 10);

if (count > MAX_FIBONACCI_COUNT) {
    ErrorHandler.displayError(`Input exceeds maximum limit of ${MAX_FIBONACCI_COUNT}.`);
    process.exit(1);
}

const result = FibonacciHandler.handleFibonacciRequest(count);

if (result.error) {
    ErrorHandler.displayError(result.error);
} else {
    const fibonacciNumbers = generateFibonacci(count);
    console.log(`Fibonacci numbers: ${fibonacciNumbers.join(', ')}`);
}