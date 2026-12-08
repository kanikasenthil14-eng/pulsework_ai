import Activity from "../model/Activity.js";
import logger from "./logger.js";

// io is passed in from server.js after Socket.io is set up
// We store it here so the controller can call broadcastActivity without importing io directly
let ioInstance = null;

export const setIo = (io) => {
    ioInstance = io;
};

// Save activity to MongoDB and broadcast to all connected sockets
export const broadcastActivity = async ({ action, userName, userId, description }) => {
    try {

        const activity = await Activity.create({
            action,
            userName,
            userId,
            description
        });

        // Audit log: activity recorded
        logger.info({
            event: action,
            userId,
            userName,
            description
        });

        // Broadcast to all connected authenticated users
        if (ioInstance) {
            ioInstance.emit("new_activity", activity);
        }

    } catch (error) {
        console.error("Error broadcasting activity:", error.message);
    }
};
