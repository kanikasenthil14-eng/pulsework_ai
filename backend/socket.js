import Activity from "./model/Activity.js";
import ChatMessage from "./model/ChatMessage.js";
import logger from "./utils/logger.js";
import sanitizeOutput from "./utils/sanitizeOutput.js";

// This function receives the io instance from server.js and sets up all events
const setupSocket = (io) => {

    io.on("connection", async (socket) => {

        const user = socket.user;

        console.log(`Socket connected: ${user.name} (${socket.id})`);

        // Audit log: socket connection
        logger.info({
            event: "socket_connected",
            userId: user.id,
            userName: user.name
        });

        // Send the last 20 activities to the newly connected user
        try {
            const recentActivities = await Activity.find()
                .sort({ createdAt: -1 })
                .limit(20);

            socket.emit("activity_history", recentActivities.reverse());
        } catch (error) {
            console.error("Error loading activity history:", error.message);
        }

        // Send the last 30 chat messages to the newly connected user
        try {
            const recentMessages = await ChatMessage.find()
                .sort({ createdAt: -1 })
                .limit(30);

            socket.emit("chat_history", recentMessages.reverse());
        } catch (error) {
            console.error("Error loading chat history:", error.message);
        }

        // Handle incoming chat messages from the client
        socket.on("send_message", async (data) => {

            // Sanitize message text to strip any HTML before saving
            const text = typeof data?.message === "string"
                ? sanitizeOutput(data.message)
                : "";

            if (!text || text.length > 500) {
                return;
            }

            try {

                // Save message to MongoDB
                const saved = await ChatMessage.create({
                    senderName: user.name,
                    senderId: user.id,
                    message: text
                });

                // Broadcast to all connected users
                io.emit("new_message", saved);

                // Audit log: chat message sent (no message content logged)
                logger.info({
                    event: "chat_message_sent",
                    userId: user.id,
                    userName: user.name
                });

            } catch (error) {
                console.error("Error saving chat message:", error.message);
            }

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
