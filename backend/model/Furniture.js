import mongoose from "mongoose";

const furnitureSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    condition: {
        type: String,
        required: true,
        enum: ["Excellent", "Good", "Fair"]
    },

    material: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    dimensions: {
        type: String,
        required: true,
        trim: true
    },

    // Multiple image URLs from Cloudinary
    images: {
        type: [String],
        default: []
    },

    // Keep old single-image fields for backward compatibility
    imageUrl: {
        type: String,
        default: ""
    },

    imagePublicId: {
        type: String,
        default: ""
    },

    availability: {
        type: String,
        enum: ["Available", "Sold"],
        default: "Available"
    },

    // Reference to the admin who listed this furniture
    sellerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

const Furniture = mongoose.model("Furniture", furnitureSchema);

export default Furniture;
