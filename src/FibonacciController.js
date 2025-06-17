package src;

import org.json.JSONObject;

public class FibonacciController {
    private static final int FIB_LIMIT = 100;

    public JSONObject fibEndpoint(String num) {
        if (!isValidInput(num)) {
            return createErrorResponse("Invalid input. Please provide a non-negative integer.");
        }
        int n = Integer.parseInt(num);
        if (n > FIB_LIMIT) {
            return createErrorResponse("Input exceeds the maximum limit of " + FIB_LIMIT + ".");
        }
        JSONObject response = new JSONObject();
        response.put("input", n);
        response.put("fibonacci", calculateFibonacci(n));
        response.put("message", "Fibonacci calculation successful.");
        return response;
    }

    private boolean isValidInput(String num) {
        return num != null && num.matches("\\d+");
    }

    private JSONObject createErrorResponse(String message) {
        JSONObject errorResponse = new JSONObject();
        errorResponse.put("error", message);
        return errorResponse;
    }

    private int calculateFibonacci(int n) {
        if (n == 0) return 0;
        if (n == 1) return 1;
        int a = 0, b = 1, fibonacci = 0;
        for (int i = 2; i <= n; i++) {
            fibonacci = a + b;
            a = b;
            b = fibonacci;
        }
        return fibonacci;
    }
}