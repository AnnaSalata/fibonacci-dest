const express = require('express');
const path = require('path');
const prompt = require('prompt-sync')();
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', index);
app.get('/index', index);
app.get('/test_script.html', testScript);

function index(req, res) {
    res.render('index', { title: "Home" });
}

function testScript(req, res) {
    res.sendFile(path.join(__dirname, 'views', 'test_script.html'));
}

function fibList(n) {
    if (n < 0) return "Input must be a non-negative integer.";
    if (n === 0) return [0];
    if (n === 1) return [0, 1];
    
    const fib = [0, 1];
    for (let i = 2; i <= n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib;
}

function fib_usage() {
    const userInput = prompt("Enter a number to generate Fibonacci sequence: ");
    const n = parseInt(userInput);
    if (isNaN(n) || n < 0) {
        console.log("Please enter a valid non-negative integer.");
    } else {
        const result = fibList(n);
        console.log("Fibonacci sequence:", result);
    }
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});