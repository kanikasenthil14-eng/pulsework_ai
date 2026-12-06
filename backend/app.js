import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import furnitureRouter from "./route/furnitureRuter.js";
import aiRouter from "./route/aiRouter.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// Read JSON data
app.use(express.json());

// Read cookies
app.use(cookieParser());

// Security headers
app.use(helmet());

// Test route
app.get("/api/test", (req, res) => {
    res.status(200).json({
        message: "Backend is working"
    });
});

// Furniture routes
app.use("/api/furniture", furnitureRouter);

// AI routes
app.use("/api/ai", aiRouter);

// Not found route
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Global error handler
app.use(errorHandler);

export default app;