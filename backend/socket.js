import logger from "./utils/logger.js";
import sanitizeOutput from "./utils/sanitizeOutput.js";

// This function receives the io instance from server.js and sets up all events
const setupSocket = (io) => {

    io.on("connection", (socket) => {

        const user = socket.user;

        console.log(`Socket connected: ${user.name} (${socket.id})`);

        // Audit log: socket connection
        logger.info({
            event: "socket_connected",
            userId: user.id,
            userName: user.name
        });

        // Handle incoming chat messages from the client
        socket.on("send_message", (data) => {

            const text = typeof data?.message === "string"
                ? sanitizeOutput(data.message)
                : "";

            if (!text || text.length > 500) {
                return;
            }

            const message = {
                senderName: user.name,
                senderId: user.id,
                message: text,
                createdAt: new Date()
            };

            // Broadcast to all connected users
            io.emit("new_message", message);

            logger.info({
                event: "chat_message_sent",
                userId: user.id,
                userName: user.name
            });

        });

        // Handle disconnection
        socket.on("disconnect", () => {
            console.log(`Socket disconnected: ${user.name} (${socket.id})`);

            logger.info({
                event: "socket_disconnected",
                userId: user.id,
                userName: user.name
            });
        });

    });

};

export default setupSocket;
