import dotenv from "dotenv";
dotenv.config();

import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";
import setupSocket from "./socket.js";
import { setIo } from "./utils/workspaceActivity.js";

const PORT = process.env.PORT || 5000;

// Wrap Express app in a plain HTTP server so Socket.io can attach to it
const server = createServer(app);

// Attach Socket.io to the HTTP server
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        credentials: true
    }
});

// Authenticate every socket connection using JWT cookie
io.use(socketAuth);

// Register all socket events (chat, activity feed)
setupSocket(io);

// Make io available to the activity broadcaster
setIo(io);

async function startServer() {
    await connectDB();

    server.listen(PORT, () => {
        console.log(`Server running on Port ${PORT}`);
    });
}

startServer();
