package src;

import express from 'express';
import path from 'path';

const router = express.Router();

function getInstructions() {
    const instructions = `
        <h1>Welcome to the Fibonacci Sequence Application!</h1>
        <p>The Fibonacci sequence is a series of numbers where each number is the sum of the two preceding ones, usually starting with 0 and 1. This application allows you to retrieve Fibonacci numbers easily.</p>
        <h2>How to Use the Application</h2>
        <p>To use the application, append a number to the URL to get the corresponding Fibonacci number. For example, you can use the following format:</p>
        <p><strong>http://localhost:3000/fibonacci/{n}</strong></p>
        <h2>Example Links</h2>
        <ul>
            <li><a href="http://localhost:3000/fibonacci/1">http://localhost:3000/fibonacci/1</a></li>
            <li><a href="http://localhost:3000/fibonacci/2">http://localhost:3000/fibonacci/2</a></li>
            <li><a href="http://localhost:3000/fibonacci/3">http://localhost:3000/fibonacci/3</a></li>
            <li><a href="http://localhost:3000/fibonacci/4">http://localhost:3000/fibonacci/4</a></li>
            <li><a href="http://localhost:3000/fibonacci/5">http://localhost:3000/fibonacci/5</a></li>
        </ul>
        <p>We encourage you to explore further and discover more about the Fibonacci sequence!</p>
        <p><strong>Dynamic Message:</strong> {{ msg }}</p>
    `;
    return instructions;
}

router.get('/usage', (req, res) => {
    const msg = req.query.msg || '';
    const instructions = getInstructions().replace('{{ msg }}', msg);
    res.render('usage.html', { instructions, msg });
});

export { getInstructions, router };