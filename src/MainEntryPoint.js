package main;

const prompt = require('prompt-sync')();
const FibonacciCalculator = require('./FibonacciCalculator');

const title = "Fibonacci Calculator Application";

console.log(title);
console.log("Start Page");
console.log("Greetings! Let's calculate some Fibonacci numbers.");

const command = prompt("Type 'fib' to calculate Fibonacci numbers: ");

if (command === 'fib') {
    const n = parseInt(prompt("Enter a non-negative integer to calculate Fibonacci: "));
    if (!isNaN(n) && n >= 0) {
        const result = FibonacciCalculator.calculate(n);
        console.log(`Fibonacci of ${n} is ${result}`);
    } else {
        console.log("Please enter a valid non-negative integer.");
    }
} else {
    console.log("Invalid command. Please type 'fib' to proceed.");
}