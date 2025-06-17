package src;

function isValidInput(input) {
    const num = parseFloat(input);
    return !isNaN(num) && Number.isInteger(num) && num >= 0;
}

function convertToInteger(input) {
    const num = parseFloat(input);
    if (!isValidInput(input)) {
        throw new Error("Invalid input: must be a non-negative integer.");
    }
    return Math.floor(num);
}

function generateFibonacci(count) {
    if (count < 0) return [];
    if (count > 1000) throw new Error("Count is too large, please use a smaller number.");
    const fibonacci = [];
    let a = 0, b = 1;
    for (let i = 0; i < count; i++) {
        fibonacci.push(a);
        [a, b] = [b, a + b];
    }
    return fibonacci;
}

export { isValidInput, convertToInteger, generateFibonacci };