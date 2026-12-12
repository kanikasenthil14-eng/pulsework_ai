
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export async function connectTestDB() {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not configured");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database Connected");
}

// Do not clear the entire database.
export async function clearTestDB() {
    console.log("Skipping database cleanup to preserve existing records");
}

export async function closeTestDB() {
    await mongoose.connection.close();
    console.log("Database Connection Closed");
}
