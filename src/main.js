const prompt = require("prompt-sync")();
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;
const MAX_LIMIT = 10000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

function fibList(count) {
    if (count <= 0) {
        return { message: "Input must be a positive integer.", series: [] };
    }
    if (count > MAX_LIMIT) {
        count = MAX_LIMIT;
        return { message: "Input exceeded maximum limit of 10,000. Truncating to 10,000.", series: generateFibonacci(count) };
    }
    return { message: "", series: generateFibonacci(count) };
}

function generateFibonacci(count) {
    let n1 = 0, n2 = 1, nextTerm;
    const series = [];
    for (let i = 1; i <= count; i++) {
        series.push(n1);
        nextTerm = n1 + n2;
        n1 = n2;
        n2 = nextTerm;
    }
    return series;
}

function index() {
    const number = parseInt(prompt('Enter the number of terms: '));
    const result = fibList(number);
    if (result.message) {
        console.log(result.message);
    }
    console.log('Fibonacci Series:');
    console.log(result.series.join(', '));
}

function fib_usage() {
    console.log("Instructions: Enter a positive integer to generate Fibonacci series.");
}

function testScript() {
    console.log("Serving HTML content...");
    console.log("<html><body><h1>Fibonacci Series</h1></body></html>");
}

app.get("/fib/:number", (req, res) => {
    const number = parseInt(req.params.number);
    const result = fibList(number);
    res.render("fibonacci", { message: result.message, series: result.series });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});