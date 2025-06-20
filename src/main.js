const prompt = require("prompt-sync")();
function fib_usage() {
    console.log("Instructions for generating Fibonacci numbers:");
    console.log("1. Run the program.");
    console.log("2. When prompted, enter the number of terms you want in the Fibonacci series.");
    console.log("3. The program will display the Fibonacci series up to the specified number of terms.");
}

fib_usage();
const number = parseInt(prompt('Enter the number of terms: '));
let n1 = 0, n2 = 1, nextTerm;

console.log('Fibonacci Series:');

for (let i = 1; i <= number; i++) {
    console.log(n1);
    nextTerm = n1 + n2;
    n1 = n2;
    n2 = nextTerm;
}