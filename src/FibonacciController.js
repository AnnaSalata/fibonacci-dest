package src;

import org.json.JSONObject;

public class FibonacciController {
    private static final int FIB_LIMIT = 100;

    public static JSONObject calculateFibonacci(int num) {
        if (num < 0) {
            return new JSONObject().put("error", "Input must be a non-negative integer.");
        }
        if (num > FIB_LIMIT) {
            return new JSONObject().put("error", "Input exceeds the limit of " + FIB_LIMIT + ".");
        }
        if (num == 0) {
            return new JSONObject().put("fibonacci", 0);
        }
        if (num == 1) {
            return new JSONObject().put("fibonacci", 1);
        }
        
        int a = 0, b = 1, fibonacci = 0;
        for (int i = 2; i <= num; i++) {
            fibonacci = a + b;
            a = b;
            b = fibonacci;
        }
        return new JSONObject().put("fibonacci", fibonacci);
    }
}