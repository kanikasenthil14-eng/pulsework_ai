import React, { useState, useEffect } from "react";

import { Button } from "./ui/button";

import {
    getFurniture,
    addFurniture,
    updateFurniture,
    deleteFurniture
} from "../services/FurnitureApi";

function Furniture() {

    const [furniture, setFurniture] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        condition: "",
        material: "",
        price: "",
        dimensions: ""
    });

    const [editId, setEditId] = useState(null);

    const fetchFurniture = async () => {

        try {
            const data = await getFurniture();
            setFurniture(data);
        } catch (error) {
            console.error(error);
        }

    };

    useEffect(() => {
        fetchFurniture();
    }, []);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = {
                ...formData,
                price: Number(formData.price)
            };

            if (editId) {

                await updateFurniture(editId, data);
                alert("Furniture updated successfully");

            } else {

                await addFurniture(data);
                alert("Furniture added successfully");

            }

            setFormData({
                name: "",
                condition: "",
                material: "",
                price: "",
                dimensions: ""
            });

            setEditId(null);

            fetchFurniture();

        } catch (error) {

            alert(error.response?.data?.message || "Something went wrong");

        }

    };

    const handleEdit = (item) => {

        setFormData({
            name: item.name,
            condition: item.condition,
            material: item.material,
            price: item.price,
            dimensions: item.dimensions
        });

        setEditId(item._id);

    };

    const handleDelete = async (id) => {

        try {

            await deleteFurniture(id);

            alert("Furniture deleted successfully");

            fetchFurniture();

        } catch (error) {

            alert(error.response?.data?.message || "Delete failed");

        }

    };

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold">
                Furniture CRUD
            </h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-5">

                <input
                    name="name"
                    placeholder="Furniture name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border p-2"
                />

                <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleChange}
                    required
                    className="border p-2"
                >
                    <option value="">Select condition</option>
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                </select>

                <input
                    name="material"
                    placeholder="Material"
                    value={formData.material}
                    onChange={handleChange}
                    required
                    className="border p-2"
                />

                <input
                    name="price"
                    type="number"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    className="border p-2"
                />

                <input
                    name="dimensions"
                    placeholder="Dimensions"
                    value={formData.dimensions}
                    onChange={handleChange}
                    required
                    className="border p-2"
                />

                <Button type="submit">
                    {editId ? "Update Furniture" : "Add Furniture"}
                </Button>

                {editId && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                            setEditId(null);
                            setFormData({
                                name: "",
                                condition: "",
                                material: "",
                                price: "",
                                dimensions: ""
                            });
                        }}
                    >
                        Cancel
                    </Button>
                )}

            </form>

            <h2 className="text-xl font-bold mt-8 mb-4">
                Furniture List
            </h2>

            <div className="overflow-x-auto">

                <table className="w-full border">

                    <thead>
                        <tr>
                            <th className="border p-2">Name</th>
                            <th className="border p-2">Condition</th>
                            <th className="border p-2">Material</th>
                            <th className="border p-2">Price</th>
                            <th className="border p-2">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {furniture.map((item) => (

                            <tr key={item._id}>

                                <td className="border p-2">{item.name}</td>
                                <td className="border p-2">{item.condition}</td>
                                <td className="border p-2">{item.material}</td>
                                <td className="border p-2">₹{item.price}</td>

                                <td className="border p-2">

                                    <Button onClick={() => handleEdit(item)}>
                                        Edit
                                    </Button>

                                    <Button
                                        variant="destructive"
                                        onClick={() => handleDelete(item._id)}
                                    >
                                        Delete
                                    </Button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Furniture;