const prompt = require("prompt-sync")();

function ensure_positive_int(value) {
    if (!Number.isInteger(value) || value <= 0) {
        throw new Error("Value must be a positive integer.");
    }
}

function fibonacci_sequence(n) {
    let n1 = 0, n2 = 1, nextTerm;
    console.log('Fibonacci Series:');
    for (let i = 1; i <= n; i++) {
        console.log(n1);
        nextTerm = n1 + n2;
        n1 = n2;
        n2 = nextTerm;
    }
}

const number = parseInt(prompt('Enter the number of terms: '));
ensure_positive_int(number);
fibonacci_sequence(number);