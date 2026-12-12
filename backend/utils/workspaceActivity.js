import logger from "./logger.js";

let ioInstance = null;

export const setIo = (io) => {
    ioInstance = io;
};

// Log activity and broadcast to all connected sockets (no longer saved to MongoDB)
export const broadcastActivity = ({ action, userName, userId, description }) => {
    logger.info({
        event: action,
        userId,
        userName,
        description
    });

    if (ioInstance) {
        ioInstance.emit("new_activity", { action, userName, userId, description });
    }
};
