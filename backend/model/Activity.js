import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({

    // What happened: furniture_added, furniture_updated, furniture_deleted, user_login
    action: {
        type: String,
        required: true
    },

    // Who did it
    userName: {
        type: String,
        required: true
    },

    userId: {
        type: String,
        required: true
    },

    // Human-readable description
    description: {
        type: String,
        required: true
    }

}, { timestamps: true });

const Activity = mongoose.model("Activity", activitySchema);

export default Activity;
