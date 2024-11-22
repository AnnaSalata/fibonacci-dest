package main

import express from 'express';
import promptSync from 'prompt-sync';
import FibonacciCalculator from './FibonacciCalculator';

const TRUNCATE_AFTER_THIS_MANY = 10000;
const app = express();
const prompt = promptSync();

app.get('/test_script.html', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Test Script for Fibonacci Calculator</title>
        </head>
        <body>
            <h1>Tests for Fibonacci Numbers calculator.</h1>
            <p>Below is a list of test cases:</p>
            <ul>
                <li><a href="/fib/0">Request for 0 Fibonacci numbers.</a></li>
                <li><a href="/fib/1">Request for 1 Fibonacci number.</a></li>
                <li><a href="/fib/2">Request for 2 Fibonacci numbers.</a></li>
                <li><a href="/fib/2e3">Request for Fibonacci numbers using scientific notation.</a></li>
                <li><a href="/fib/3e7">Request for a very large Fibonacci number.</a></li>
                <li><a href="/fib/-9">Request for Fibonacci numbers with a negative input.</a></li>
                <li><a href="/fib/foo">Request for Fibonacci numbers with a non-numeric input.</a></li>
            </ul>
        </body>
        </html>
    `);
});

app.get('/fib/:input', (req, res) => {
    const input = req.params.input;
    if (isNaN(input) || input < 0) {
        return res.status(400).send('Invalid input. Please provide a non-negative integer.');
    }
    const result = FibonacciCalculator.calculate(input);
    res.send(result);
});

const displayTestCases = () => {
    console.log("Available test cases:");
    console.log("1. Request for 0 Fibonacci numbers.");
    console.log("2. Request for 1 Fibonacci number.");
    console.log("3. Request for 2 Fibonacci numbers.");
    console.log("4. Request for Fibonacci numbers using scientific notation.");
    console.log("5. Request for a very large Fibonacci number.");
    console.log("6. Request for Fibonacci numbers with a negative input.");
    console.log("7. Request for Fibonacci numbers with a non-numeric input.");
};

const main = () => {
    displayTestCases();
    const choice = prompt('Select a test case to execute (1-7): ');
    switch (choice) {
        case '1':
            console.log(FibonacciCalculator.calculate(0));
            break;
        case '2':
            console.log(FibonacciCalculator.calculate(1));
            break;
        case '3':
            console.log(FibonacciCalculator.calculate(2));
            break;
        case '4':
            console.log(FibonacciCalculator.calculate(2000));
            break;
        case '5':
            console.log(FibonacciCalculator.calculate(30000000));
            break;
        case '6':
            console.log(FibonacciCalculator.calculate(-9));
            break;
        case '7':
            console.log(FibonacciCalculator.calculate('foo'));
            break;
        default:
            console.log('Invalid selection. Please choose a number between 1 and 7.');
    }
};

main();

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});