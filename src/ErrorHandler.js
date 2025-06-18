package src;

import { createLogger, format, transports } from 'winston';

const logger = createLogger({
    level: 'error',
    format: format.combine(
        format.timestamp(),
        format.json()
    ),
    transports: [
        new transports.Console(),
    ],
});

export function returnErrorMessage(message, isInvalidRequest = false) {
    const formattedMessage = `Error: ${message}`;
    if (isInvalidRequest) {
        logger.warn(`Invalid Request: ${formattedMessage}`);
    } else {
        logger.error(formattedMessage);
    }
    return formattedMessage;
}