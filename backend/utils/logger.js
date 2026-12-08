import winston from "winston";

// Create logs directory if it doesn't exist
// Winston writes to logs/activity.log and logs/error.log
const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    transports: [
        // Save error-level logs
        new winston.transports.File({
            filename: "logs/error.log",
            level: "error"
        }),

        // Save all activity logs
        new winston.transports.File({
            filename: "logs/activity.log"
        })
    ]
});

export default logger;
