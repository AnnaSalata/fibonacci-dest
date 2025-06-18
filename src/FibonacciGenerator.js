package src;

class FibonacciGenerator {
    static final int MAX_FIBONACCI_COUNT = 10000;

    public static Result generateFibonacci(String input_count) {
        int count;
        try {
            count = Integer.parseInt(input_count);
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Invalid input: not a valid integer.");
        }

        if (count < 1) {
            return new Result("Count must be greater than 0.", new long[0]);
        }

        if (count > MAX_FIBONACCI_COUNT) {
            count = MAX_FIBONACCI_COUNT;
            return new Result("Count exceeded maximum limit, truncating to " + MAX_FIBONACCI_COUNT, generateFibonacciSequence(count));
        }

        return new Result("Success", generateFibonacciSequence(count));
    }

    private static long[] generateFibonacciSequence(int count) {
        long[] fibonacciSequence = new long[count];
        if (count >= 1) fibonacciSequence[0] = 0;
        if (count >= 2) fibonacciSequence[1] = 1;

        for (int i = 2; i < count; i++) {
            fibonacciSequence[i] = fibonacciSequence[i - 1] + fibonacciSequence[i - 2];
        }

        return fibonacciSequence;
    }

    public static class Result {
        String message;
        long[] sequence;

        Result(String message, long[] sequence) {
            this.message = message;
            this.sequence = sequence;
        }
    }
}