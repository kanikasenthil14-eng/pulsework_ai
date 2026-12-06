import mongoose from "mongoose";

const furnitureSchema = new mongoose.Schema({

    name: {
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

    imagePublicId: {
        type: String,
        default: ""
    },

    imageUrl: {
        type: String,
        default: ""
    }

}, { timestamps: true });

const Furniture = mongoose.model("Furniture", furnitureSchema);

export default Furniture;