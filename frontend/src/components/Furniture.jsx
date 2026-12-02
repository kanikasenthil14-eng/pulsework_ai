
import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'

import {
    getFurniture,
    addFurniture,
    updateFurniture,
    deleteFurniture
} from "../services/FurnitureApi";

function Furniture() {

    const [furniture, setFurniture] = useState([])

    const [formData, setFormData] = useState({
        name: "",
        condition: "",
        material: "",
        price: ""
    })

    const [editId, setEditId] = useState(null)

    // GET - Fetch furniture
    const fetchFurniture = async () => {
        try {
            const data = await getFurniture()
            setFurniture(data)
        } catch (error) {
            console.error("Error fetching furniture:", error)
        }
    }

    useEffect(() => {
        fetchFurniture()
    }, [])

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    // POST - Add furniture
    // PUT - Update furniture
    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const furnitureData = {
                ...formData,
                price: Number(formData.price)
            }

            if (editId) {
                await updateFurniture(editId, furnitureData)
                alert("Furniture updated successfully")
            } else {
                await addFurniture(furnitureData)
                alert("Furniture added successfully")
            }

            setFormData({
                name: "",
                condition: "",
                material: "",
                price: ""
            })

            setEditId(null)

            fetchFurniture()

        } catch (error) {
            console.log(error)
            alert(error.response?.data?.message || "Something went wrong")
        }
    }

    // Edit furniture
    const handleEdit = (item) => {
        setFormData({
            name: item.name,
            condition: item.condition,
            material: item.material,
            price: item.price
        })

        setEditId(item._id)
    }

    // DELETE - Delete furniture
    const handleDelete = async (id) => {
        try {
            await deleteFurniture(id)
            alert("Furniture deleted successfully")
            fetchFurniture()

        } catch (error) {
            console.log(error)
            alert("Error deleting furniture")
        }
    }

    // Cancel update
    const handleCancel = () => {
        setEditId(null)

        setFormData({
            name: "",
            condition: "",
            material: "",
            price: ""
        })
    }

    return (
        <div className="p-6">

            <h1 className="text-xl font-semibold">
                Furniture Catalog
            </h1>

            <h2 className="font-semibold mt-4">
                {editId ? "Update Furniture" : "Add Furniture"}
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Furniture Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="condition"
                    placeholder="Enter Condition"
                    value={formData.condition}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="material"
                    placeholder="Enter Material"
                    value={formData.material}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="price"
                    placeholder="Enter Price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    required
                />

                <br /><br />

                <Button type="submit">
                    {editId ? "Update Furniture" : "Add Furniture"}
                </Button>

                {editId && (
                    <Button
                        type="button"
                        onClick={handleCancel}
                    >
                        Cancel
                    </Button>
                )}

            </form>

            <hr className="my-4" />

            <h2 className="font-semibold">
                Furniture List
            </h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Condition</th>
                        <th>Material</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {furniture.map((item) => (
                        <tr key={item._id}>

                            <td>{item.Name}</td>
                            <td>{item.condition}</td>
                            <td>{item.material}</td>
                            <td>₹{item.price}</td>

                            <td>
                                <Button
                                    type="button"
                                    onClick={() => handleEdit(item)}
                                >
                                    Edit
                                </Button>

                                <Button
                                    type="button"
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
    )
}

export default Furniture
