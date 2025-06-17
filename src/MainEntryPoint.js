package main;

const prompt = require('prompt-sync')();
const FibonacciCalculator = require('./FibonacciCalculator');

const title = 'Fibonacci';
console.log(`${title} - Fibonacci`);
console.log('Start Page');

while (true) {
    console.log('Hello! Would you like to calculate? (yes/no)');
    let userResponse = prompt('> ');

    if (userResponse.toLowerCase() === 'yes') {
        const number = parseInt(prompt('Enter a non-negative integer: '));
        if (!isNaN(number) && number >= 0) {
            const result = FibonacciCalculator.calculate(number);
            console.log(`Fibonacci of ${number} is ${result}`);
        } else {
            console.log('Please enter a valid non-negative integer.');
            continue;
        }
    } else if (userResponse.toLowerCase() === 'no') {
        console.log('Thank you for visiting!');
        break;
    } else {
        console.log('Invalid input. Please respond with "yes" or "no".');
    }
}