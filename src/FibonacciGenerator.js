package src;

class FibonacciGenerator {
    static final int MAX_FIBONACCI_COUNT = 10000;

    public Object generateFibonacci(int num) {
        if (num < 0 || num != (int) num) {
            throw new IllegalArgumentException("Input must be a positive integer.");
        }

        if (num == 0) {
            return new Result(new int[0], "No Fibonacci numbers generated.");
        }

        int[] fibonacciSequence = new int[Math.min(num, MAX_FIBONACCI_COUNT)];
        String message = "";

        if (num >= 1) fibonacciSequence[0] = 0;
        if (num >= 2) {
            fibonacciSequence[1] = 1;
            if (num == 2) {
                return new Result(fibonacciSequence, "Fibonacci sequence generated for input 2.");
            }
        }

        for (int i = 2; i < fibonacciSequence.length; i++) {
            fibonacciSequence[i] = fibonacciSequence[i - 1] + fibonacciSequence[i - 2];
        }

        if (num > MAX_FIBONACCI_COUNT) {
            message = "Output truncated to " + MAX_FIBONACCI_COUNT + " Fibonacci numbers.";
        }

        return new Result(fibonacciSequence, message);
    }

    static class Result {
        int[] fibonacciSequence;
        String message;

        Result(int[] fibonacciSequence, String message) {
            this.fibonacciSequence = fibonacciSequence;
            this.message = message;
        }
    }
}