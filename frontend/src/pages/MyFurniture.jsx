import React, { useState, useEffect } from "react";
import { getMyFurniture, deleteFurniture, updateAvailability, updateFurniture } from "../services/FurnitureApi";
import { Button } from "../components/ui/button";

const CATEGORIES = [
    "Chair", "Table", "Sofa", "Bed", "Wardrobe",
    "Shelf", "Desk", "Cabinet", "Drawer", "Other"
];

const MyFurniture = () => {

    const [furniture, setFurniture] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [editImages, setEditImages] = useState([]);

    const fetchMyFurniture = async () => {
        try {
            const data = await getMyFurniture();
            setFurniture(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyFurniture();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this furniture listing?")) return;
        try {
            await deleteFurniture(id);
            setFurniture((prev) => prev.filter((f) => f._id !== id));
        } catch (error) {
            alert(error.response?.data?.message || "Delete failed");
        }
    };

    const handleToggleAvailability = async (id, current) => {
        const next = current === "Available" ? "Sold" : "Available";
        try {
            const res = await updateAvailability(id, next);
            setFurniture((prev) =>
                prev.map((f) => f._id === id ? res.furniture : f)
            );
        } catch (error) {
            alert(error.response?.data?.message || "Update failed");
        }
    };

    const startEdit = (item) => {
        setEditingId(item._id);
        setEditForm({
            name: item.name,
            category: item.category || "",
            condition: item.condition,
            material: item.material,
            description: item.description || "",
            price: item.price,
            dimensions: item.dimensions
        });
        setEditImages([]);
    };

    const handleEditChange = (e) => {
        setEditForm({ ...editForm, [e.target.name]: e.target.value });
    };

    const handleEditSubmit = async (id) => {
        try {
            const formData = new FormData();
            Object.entries(editForm).forEach(([k, v]) => formData.append(k, v));
            editImages.forEach((img) => formData.append("images", img));

            const res = await updateFurniture(id, formData);
            setFurniture((prev) =>
                prev.map((f) => f._id === id ? res.furniture : f)
            );
            setEditingId(null);
        } catch (error) {
            alert(error.response?.data?.message || "Update failed");
        }
    };

    if (loading) return <div className="p-5">Loading...</div>;

    return (
        <div className="p-5 flex-1">

            <h1 className="text-2xl font-bold mb-5">My Furniture</h1>

            {furniture.length === 0 && (
                <p className="text-gray-500">You have not listed any furniture yet.</p>
            )}

            <div className="flex flex-col gap-5">
                {furniture.map((item) => {

                    const displayImage =
                        (item.images && item.images[0]) || item.imageUrl || "";

                    return (
                        <div key={item._id} className="bg-white shadow-md rounded-lg p-4">

                            {editingId === item._id ? (

                                // ── Edit form ──
                                <div className="flex flex-col gap-3">
                                    <h3 className="font-bold">Edit Furniture</h3>

                                    {["name", "material", "description", "dimensions"].map((field) => (
                                        <div key={field}>
                                            <label className="text-sm capitalize">{field}</label>
                                            <input
                                                name={field}
                                                value={editForm[field]}
                                                onChange={handleEditChange}
                                                className="border p-2 w-full rounded"
                                            />
                                        </div>
                                    ))}

                                    <div>
                                        <label className="text-sm">Category</label>
                                        <select
                                            name="category"
                                            value={editForm.category}
                                            onChange={handleEditChange}
                                            className="border p-2 w-full rounded"
                                        >
                                            {CATEGORIES.map((c) => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="text-sm">Condition</label>
                                        <select
                                            name="condition"
                                            value={editForm.condition}
                                            onChange={handleEditChange}
                                            className="border p-2 w-full rounded"
                                        >
                                            <option value="Excellent">Excellent</option>
                                            <option value="Good">Good</option>
                                            <option value="Fair">Fair</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="text-sm">Price (₹)</label>
                                        <input
                                            name="price"
                                            type="number"
                                            value={editForm.price}
                                            onChange={handleEditChange}
                                            className="border p-2 w-full rounded"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm">Replace Images (optional, up to 3)</label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            multiple
                                            onChange={(e) => setEditImages(Array.from(e.target.files).slice(0, 3))}
                                            className="border p-2 w-full rounded"
                                        />
                                    </div>

                                    <div className="flex gap-2">
                                        <Button onClick={() => handleEditSubmit(item._id)}>
                                            Save
                                        </Button>
                                        <button
                                            onClick={() => setEditingId(null)}
                                            className="px-3 py-1 border rounded text-sm"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>

                            ) : (

                                // ── Display row ──
                                <div className="flex gap-4 items-start">

                                    {displayImage && (
                                        <img
                                            src={displayImage}
                                            alt={item.name}
                                            className="w-24 h-24 object-cover rounded"
                                        />
                                    )}

                                    <div className="flex-1">
                                        <h2 className="font-bold text-lg">{item.name}</h2>
                                        <p className="text-sm text-gray-600">
                                            {item.category} · {item.condition} · ₹{item.price}
                                        </p>
                                        <span className={`text-xs font-semibold px-2 py-1 rounded mt-1 inline-block ${
                                            item.availability === "Sold"
                                                ? "bg-red-100 text-red-600"
                                                : "bg-green-100 text-green-600"
                                        }`}>
                                            {item.availability}
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <Button onClick={() => startEdit(item)}>
                                            Edit
                                        </Button>
                                        <button
                                            onClick={() => handleToggleAvailability(item._id, item.availability)}
                                            className="px-3 py-1 border rounded text-sm hover:bg-gray-100"
                                        >
                                            Mark {item.availability === "Available" ? "Sold" : "Available"}
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item._id)}
                                            className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                                        >
                                            Delete
                                        </button>
                                    </div>

                                </div>

                            )}

                        </div>
                    );
                })}
            </div>

        </div>
    );
};

export default MyFurniture;
