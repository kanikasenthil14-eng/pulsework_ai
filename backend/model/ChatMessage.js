import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema({

    // Who sent the message
    senderName: {
        type: String,
        required: true
    },

    senderId: {
        type: String,
        required: true
    },

    // The message text
    message: {
        type: String,
        required: true,
        trim: true,
        maxlength: 500
    }

}, { timestamps: true });

const ChatMessage = mongoose.model("ChatMessage", chatMessageSchema);

export default ChatMessage;
