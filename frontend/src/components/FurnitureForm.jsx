import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import furnitureSchema from "../lib/furnitureSchema";
import { addFurniture } from "../services/FurnitureApi";
import { Button } from "./ui/button";

const CATEGORIES = [
    "Chair", "Table", "Sofa", "Bed", "Wardrobe",
    "Shelf", "Desk", "Cabinet", "Drawer", "Other"
];

const FurnitureForm = () => {

    const [success, setSuccess] = useState(false);
    const [selectedImages, setSelectedImages] = useState([]);
    const [imageError, setImageError] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({ resolver: zodResolver(furnitureSchema) });

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 3) {
            setImageError("You can upload a maximum of 3 images.");
            setSelectedImages([]);
            return;
        }
        setImageError("");
        setSelectedImages(files);
        setSuccess(false);
    };

    const onSubmit = async (data) => {
        try {
            const formData = new FormData();

            formData.append("name", data.name);
            formData.append("category", data.category);
            formData.append("condition", data.condition);
            formData.append("material", data.material);
            formData.append("description", data.description);
            formData.append("price", data.price);
            formData.append("dimensions", data.dimensions);

            selectedImages.forEach((img) => {
                formData.append("images", img);
            });

            await addFurniture(formData);

            setSuccess(true);
            setSelectedImages([]);
            reset();

        } catch (error) {
            alert(error.response?.data?.message || "Unable to add furniture");
        }
    };

    return (
        <div className="p-5 max-w-xl mx-auto">

            <h2 className="text-2xl font-bold mb-5">Add Furniture</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <div className="mb-4">
                    <label>Furniture Name</label>
                    <input
                        {...register("name")}
                        className="border p-2 w-full rounded"
                        placeholder="Enter furniture name"
                    />
                    <p className="text-red-500 text-sm">{errors.name?.message}</p>
                </div>

                <div className="mb-4">
                    <label>Category</label>
                    <select
                        {...register("category")}
                        className="border p-2 w-full rounded"
                    >
                        <option value="">Select category</option>
                        {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    <p className="text-red-500 text-sm">{errors.category?.message}</p>
                </div>

                <div className="mb-4">
                    <label>Condition</label>
                    <select
                        {...register("condition")}
                        className="border p-2 w-full rounded"
                    >
                        <option value="">Select condition</option>
                        <option value="Excellent">Excellent</option>
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                    </select>
                    <p className="text-red-500 text-sm">{errors.condition?.message}</p>
                </div>

                <div className="mb-4">
                    <label>Material</label>
                    <input
                        {...register("material")}
                        className="border p-2 w-full rounded"
                        placeholder="e.g. Wood, Metal, Fabric"
                    />
                    <p className="text-red-500 text-sm">{errors.material?.message}</p>
                </div>

                <div className="mb-4">
                    <label>Description</label>
                    <textarea
                        {...register("description")}
                        className="border p-2 w-full rounded h-24 resize-none"
                        placeholder="Describe the furniture..."
                    />
                    <p className="text-red-500 text-sm">{errors.description?.message}</p>
                </div>

                <div className="mb-4">
                    <label>Price (₹)</label>
                    <input
                        {...register("price")}
                        type="number"
                        className="border p-2 w-full rounded"
                        placeholder="Enter price"
                    />
                    <p className="text-red-500 text-sm">{errors.price?.message}</p>
                </div>

                <div className="mb-4">
                    <label>Dimensions</label>
                    <input
                        {...register("dimensions")}
                        className="border p-2 w-full rounded"
                        placeholder="e.g. 120 x 60 x 75 cm"
                    />
                    <p className="text-red-500 text-sm">{errors.dimensions?.message}</p>
                </div>

                <div className="mb-4">
                    <label>Furniture Images (up to 3)</label>
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageChange}
                        className="border p-2 w-full rounded"
                    />
                    {imageError && (
                        <p className="text-red-500 text-sm">{imageError}</p>
                    )}
                    {selectedImages.length > 0 && (
                        <p className="text-gray-500 text-sm mt-1">
                            {selectedImages.length} image(s) selected
                        </p>
                    )}
                </div>

                <Button type="submit">
                    Add Furniture
                </Button>

                {success && (
                    <p className="text-green-600 mt-4">
                        Furniture added successfully!
                    </p>
                )}

            </form>

        </div>
    );
};

export default FurnitureForm;
