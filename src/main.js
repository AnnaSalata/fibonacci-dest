const prompt = require("prompt-sync")();

function index() {
    const number = parseInt(prompt('Enter the number of terms: '));
    const result = fibList(number);
    if (Array.isArray(result)) {
        console.log('Fibonacci Series:');
        result.forEach(num => console.log(num));
    } else {
        console.log(result.message);
    }
}

function fibList(num) {
    if (isNaN(num) || num <= 0) {
        return "Please enter a positive integer.";
    }
    let n1 = 0, n2 = 1, nextTerm;
    const fibNumbers = [];
    for (let i = 1; i <= num; i++) {
        if (fibNumbers.length < 10000) {
            fibNumbers.push(n1);
            nextTerm = n1 + n2;
            n1 = n2;
            n2 = nextTerm;
        } else {
            return { fibNumbers, message: "Output truncated to 10,000 terms." };
        }
    }
    return fibNumbers;
}

function testScript() {
    console.log("Serving HTML content...");
    console.log("<html><body><h1>Fibonacci Sequence Generator</h1></body></html>");
}

function fib_usage() {
    console.log("Usage: Enter a positive integer to generate Fibonacci terms.");
}

fib_usage();
index();