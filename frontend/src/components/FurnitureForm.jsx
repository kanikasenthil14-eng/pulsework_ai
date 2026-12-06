import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import furnitureSchema from "../lib/furnitureSchema";
import { addFurniture } from "../services/FurnitureApi";
import { Button } from "./ui/button";

const FurnitureForm = () => {

    const [success, setSuccess] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(furnitureSchema)
    });

    const onSubmit = async (data) => {

        try {

            const formData = new FormData();

            formData.append("name", data.name);
            formData.append("condition", data.condition);
            formData.append("material", data.material);
            formData.append("price", data.price);
            formData.append("dimensions", data.dimensions);

            if (selectedImage) {
                formData.append("image", selectedImage);
            }

            await addFurniture(formData);

            setSuccess(true);
            setSelectedImage(null);
            reset();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to add furniture"
            );

        }

    };

    return (
        <div className="p-5 max-w-xl mx-auto">

            <h2 className="text-2xl font-bold mb-5">
                Add Furniture
            </h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <div className="mb-4">
                    <label>Furniture Name</label>

                    <input
                        {...register("name")}
                        className="border p-2 w-full rounded"
                        placeholder="Enter furniture name"
                    />

                    <p className="text-red-500">
                        {errors.name?.message}
                    </p>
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

                    <p className="text-red-500">
                        {errors.condition?.message}
                    </p>
                </div>

                <div className="mb-4">
                    <label>Material</label>

                    <input
                        {...register("material")}
                        className="border p-2 w-full rounded"
                        placeholder="Enter material"
                    />

                    <p className="text-red-500">
                        {errors.material?.message}
                    </p>
                </div>

                <div className="mb-4">
                    <label>Price</label>

                    <input
                        {...register("price")}
                        type="number"
                        className="border p-2 w-full rounded"
                        placeholder="Enter price"
                    />

                    <p className="text-red-500">
                        {errors.price?.message}
                    </p>
                </div>

                <div className="mb-4">
                    <label>Dimensions</label>

                    <input
                        {...register("dimensions")}
                        className="border p-2 w-full rounded"
                        placeholder="120 x 60 x 75 cm"
                    />

                    <p className="text-red-500">
                        {errors.dimensions?.message}
                    </p>
                </div>

                <div className="mb-4">
                    <label>Furniture Image</label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            setSelectedImage(e.target.files[0]);
                            setSuccess(false);
                        }}
                    />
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