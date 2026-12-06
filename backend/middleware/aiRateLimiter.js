import { rateLimit } from "express-rate-limit";

// Allow max 5 AI requests per minute per client
const aiRateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many AI requests. Please try again later."
    }
});

export default aiRateLimiter;
