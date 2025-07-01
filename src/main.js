const prompt = require("prompt-sync")();

function fibUsage() {
    console.log("Welcome to the Fibonacci Series Generator!");
    console.log("To generate the Fibonacci series, please enter the number of terms you want.");
    console.log("The series will be displayed in the console.");
}

function fibList(number) {
    if (isNaN(number) || number <= 0) {
        return "Please enter a valid positive integer.";
    }
    if (number > 100) {
        return "Input is too large, truncating to 100 terms.";
    }
    
    let n1 = 0, n2 = 1, nextTerm;
    const fibSeries = [];

    for (let i = 1; i <= Math.min(number, 100); i++) {
        fibSeries.push(n1);
        nextTerm = n1 + n2;
        n1 = n2;
        n2 = nextTerm;
    }
    return fibSeries;
}

fibUsage();
const number = parseInt(prompt('Enter the number of terms: '));
const result = fibList(number);
if (typeof result === 'string') {
    console.log(result);
} else {
    console.log('Fibonacci Series:', result.join(', '));
}