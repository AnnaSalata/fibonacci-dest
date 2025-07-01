const prompt = require("prompt-sync")();

function fibList(number) {
    if (isNaN(number) || number <= 0) {
        return "Please enter a positive integer.";
    }
    let n1 = 0, n2 = 1, nextTerm;
    const fibNumbers = [];

    for (let i = 1; i <= number; i++) {
        fibNumbers.push(n1);
        nextTerm = n1 + n2;
        n1 = n2;
        n2 = nextTerm;
    }
    return fibNumbers;
}

function fib_usage() {
    return "To generate Fibonacci numbers, please enter a positive integer when prompted.";
}

function index() {
    console.log(fib_usage());
    const number = parseInt(prompt('Enter the number of terms: '));
    const result = fibList(number);
    if (Array.isArray(result)) {
        console.log('Fibonacci Series:', result.join(', '));
    } else {
        console.log(result);
    }
}

function test_script() {
    const testCases = [5, -1, 0, 'a', 10];
    testCases.forEach(test => {
        console.log(`Input: ${test} => Output: ${fibList(test)}`);
    });
}

index();
test_script();