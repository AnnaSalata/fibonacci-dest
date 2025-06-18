package main;

import http from 'http';
import promptSync from 'prompt-sync';
import { calculateFibonacci } from './fibonacci.js';
import { validateInput, errorHandler } from './errorHandler.js';

const MAX_FIBONACCI_COUNT = 10000;
const prompt = promptSync();

const server = http.createServer((req, res) => {
    const urlParts = req.url.split('/');
    if (urlParts[1] === 'fib' && urlParts[2]) {
        const num = parseInt(urlParts[2], 10);
        if (validateInput(num) && num <= MAX_FIBONACCI_COUNT) {
            const startTime = Date.now();
            const result = calculateFibonacci(num);
            const responseTime = Date.now() - startTime;
            if (responseTime <= 200) {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ input: num, result }));
            } else {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: errorHandler('Request timed out.') }));
            }
        } else {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: errorHandler(`Invalid input. Please provide a non-negative integer not exceeding ${MAX_FIBONACCI_COUNT}.`) }));
        }
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: errorHandler('Endpoint not found.') }));
    }
});

server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});

const userInput = () => {
    const num = parseInt(prompt('Enter the number of Fibonacci numbers to generate: '), 10);
    if (validateInput(num) && num <= MAX_FIBONACCI_COUNT) {
        const result = [];
        for (let i = 0; i < num; i++) {
            result.push(calculateFibonacci(i));
        }
        console.log(`Fibonacci numbers: ${result.join(', ')}`);
    } else {
        console.log(errorHandler(`Invalid input. Please enter a non-negative integer not exceeding ${MAX_FIBONACCI_COUNT}.`));
    }
};

userInput();