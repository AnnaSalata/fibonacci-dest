const prompt = require("prompt-sync")();
const fs = require("fs");
const express = require("express");
const app = express();
const port = 3000;

function fibList(num) {
    if (num < 0) {
        return "Please enter a valid non-negative integer.";
    }
    let fibSeries = [];
    let a = 0, b = 1;
    for (let i = 0; i < num; i++) {
        fibSeries.push(a);
        let temp = a;
        a = b;
        b = temp + b;
    }
    return fibSeries;
}

function fib_usage() {
    console.log("Instructions for using the Fibonacci number generator:");
    console.log("1. Enter a non-negative integer when prompted.");
    console.log("2. The program will display the Fibonacci series up to the specified number of terms.");
}

const number = parseInt(prompt('Enter the number of terms: '));
if (isNaN(number) || number < 0) {
    console.log("Please enter a valid non-negative integer.");
} else {
    console.log('Fibonacci Series:');
    const fibSeries = fibList(number);
    console.log(fibSeries.join(", "));
}

app.get('/', (req, res) => {
    res.send('<h1>Home</h1>');
});

app.get('/fib', (req, res) => {
    const terms = parseInt(req.query.terms);
    const result = fibList(terms);
    res.send(result);
});

app.get('/test_script', (req, res) => {
    fs.readFile('test_script.html', 'utf8', (err, data) => {
        if (err) {
            res.send("Error reading the file.");
            return;
        }
        res.send(data);
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});