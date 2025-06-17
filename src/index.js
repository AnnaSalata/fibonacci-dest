package main

import http from 'http';
import FibonacciCalculator from './FibonacciCalculator.js';

const server = http.createServer((req, res) => {
    const url = req.url;
    const regex = /^\/fib\/(\d+)$/;
    const match = url.match(regex);

    if (match) {
        const inputValue = parseInt(match[1], 10);
        if (isNaN(inputValue) || inputValue < 0) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Input must be a non-negative integer' }));
            return;
        }
        const calculator = new FibonacciCalculator();
        try {
            const result = calculator.generateFibonacci(inputValue);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
        } catch (error) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: error.message }));
        }
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not Found' }));
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});