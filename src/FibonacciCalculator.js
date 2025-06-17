package src;

class FibonacciCalculator {
    static final int MAX_FIBONACCI_COUNT = 10000;

    generateFibonacci(inputValue) {
        inputValue = Number(inputValue);
        if (typeof inputValue !== 'number' || inputValue < 0 || !Number.isInteger(inputValue)) {
            throw new Error('Invalid input: must be a non-negative integer');
        }
        inputValue = Math.min(inputValue, MAX_FIBONACCI_COUNT);
        let fibonacciList = [];
        if (inputValue === 0) return fibonacciList;
        if (inputValue > 0) fibonacciList.push(0);
        if (inputValue > 1) fibonacciList.push(1);
        for (let i = 2; i < inputValue; i++) {
            fibonacciList.push(fibonacciList[i - 1] + fibonacciList[i - 2]);
        }
        return fibonacciList;
    }
}