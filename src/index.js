package main

import express from 'express';
import promptSync from 'prompt-sync';
import { validateInput, fibList } from './FibonacciCalculator';

const app = express();
const prompt = promptSync();

app.get('/', (req, res) => {
    const userInput = prompt('Enter the number of Fibonacci terms you wish to see: ');
    const validationResult = validateInput(userInput);

    if (validationResult.error) {
        res.send(`<h1>Error</h1><p>${validationResult.error}</p>`);
        return;
    }

    const numberOfTerms = parseInt(userInput, 10);
    const { fibonacciNumbers, message } = fibList(numberOfTerms);

    let responseMessage = `<h1>Fibonacci Numbers</h1><p>${fibonacciNumbers.join(', ')}</p>`;
    if (message) {
        responseMessage += `<p>${message}</p>`;
    }

    res.send(responseMessage);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});