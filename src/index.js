package main

import http from 'http';
import promptSync from 'prompt-sync';
import { FibonacciGenerator } from './FibonacciGenerator.js';
import { calculateFibonacci } from './FibonacciCalculator.js';
import { errorMessages } from './errorMessages.js';

const prompt = promptSync();

function getUserInput() {
    let input_count;
    while (true) {
        input_count = prompt('Enter the number of Fibonacci numbers to generate: ');
        const num = parseInt(input_count);
        if (!isNaN(num) && num > 0) {
            return num;
        }
        console.log(errorMessages.invalidInput);
    }
}

function startCommandLineApp() {
    const count = getUserInput();
    const fibonacciGenerator = new FibonacciGenerator();
    const result = fibonacciGenerator.generateFibonacci(count);
    console.log(result);
}

function startWebServer() {
    const server = http.createServer((req, res) => {
        const url = new URL(req.url, `http://${req.headers.host}`);
        const num = parseInt(url.searchParams.get('num'));
        if (!isNaN(num) && num > 0) {
            const result = calculateFibonacci(num);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ result }));
        } else {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: errorMessages.invalidInput }));
        }
    });

    server.listen(3000, () => {
        console.log('Server is listening on port 3000');
    });
}

function main() {
    const mode = process.argv[2];
    if (mode === 'web') {
        startWebServer();
    } else {
        startCommandLineApp();
    }
}

main();