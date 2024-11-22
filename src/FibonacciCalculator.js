package src;

const TRUNCATE_AFTER_THIS_MANY = 10000;

function calculateFibonacci(num) {
    if (typeof num === 'string' && isNaN(num)) {
        return 'Invalid input. Please enter a valid integer number.';
    }
    num = Number(num);
    if (!Number.isInteger(num)) {
        return 'Invalid input. Please enter a valid integer number.';
    }
    if (num < 0) {
        return 'Negative inputs are not allowed.';
    }
    if (num > TRUNCATE_AFTER_THIS_MANY) {
        return `Input exceeds the limit of ${TRUNCATE_AFTER_THIS_MANY}. Please enter a number less than or equal to ${TRUNCATE_AFTER_THIS_MANY}.`;
    }
    if (num === 0) {
        return [];
    }
    
    const fibonacci = [];
    let a = 0, b = 1;
    
    for (let i = 0; i < num; i++) {
        fibonacci.push(a);
        [a, b] = [b, a + b];
    }
    
    return fibonacci;
}

export { calculateFibonacci };