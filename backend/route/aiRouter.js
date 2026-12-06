import express from "express";

import { summarizeTask } from "../controller/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Only logged-in users can use the AI summarizer
// Rate limited to 5 requests per minute
router.post("/summarize", authMiddleware, aiRateLimiter, summarizeTask);

export default router;
