package src;

class ErrorHandler {
    handleError(message) {
        const formattedMessage = JSON.stringify({ error: message });
        console.error(formattedMessage);
        this.logInvalidRequest(formattedMessage);
        return formattedMessage;
    }

    logInvalidRequest(message) {
        // Implement logging logic here, e.g., sending to a logging service or saving to a file
        console.log("Invalid request logged:", message);
    }
}