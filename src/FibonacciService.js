package src;

class FibonacciService {
    calculateFibonacci(n) {
        if (!Number.isInteger(n) || n < 0) {
            throw new Error("Input must be a valid positive integer.");
        }
        if (n === 0) {
            return [];
        }
        const fibonacciSequence = [];
        for (let i = 0; i < n; i++) {
            if (i === 0) {
                fibonacciSequence.push(0);
            } else if (i === 1) {
                fibonacciSequence.push(1);
            } else {
                fibonacciSequence.push(fibonacciSequence[i - 1] + fibonacciSequence[i - 2]);
            }
        }
        return fibonacciSequence;
    }
}