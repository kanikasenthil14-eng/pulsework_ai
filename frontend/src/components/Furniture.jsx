
import React, { useState } from 'react'
import axios from 'axios'
import { Button } from './ui/button'

// Axios configuration
const allowedDomain = "http://localhost:5000"

const api = axios.create({
    baseURL: allowedDomain
})

// Domain whitelisting
api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL)

    if (url.origin !== allowedDomain) {
        throw new Error("Request to unallowed domain")
    }

    return config
})

const Furniture = () => {

    const [furniture, setFurniture] = useState([])
    const [Name, setName] = useState("")
    const [condition, setCondition] = useState("")
    const [material, setMaterial] = useState("")
    const [price, setPrice] = useState("")

    // GET furniture
    const getFurniture = async () => {
        try {
            const response = await api.get("/furniture")
            setFurniture(response.data)
        } catch (error) {
            console.error("Error fetching furniture:", error)
        }
    }

    // POST furniture
    const addFurniture = async () => {
        try {
            const response = await api.post("/furniture", {
                Name, condition, material, price
            })

            setFurniture([...furniture, response.data])

            setName("")
            setCondition("")
            setMaterial("")
            setPrice("")
        } catch (error) {
            console.error("Error adding furniture:", error)
        }
    }

    // PUT furniture
    const updateFurniture = async (id) => {
        try {
            const response = await api.put(`/furniture/${id}`, {
                Name, condition, material, price
            })

            const updatedFurniture = furniture.map((item) =>
                item.id === id ? response.data : item
            )

            setFurniture(updatedFurniture)
        } catch (error) {
            console.error("Error updating furniture:", error)
        }
    }

    // DELETE furniture
    const deleteFurniture = async (id) => {
        try {
            await api.delete(`/furniture/${id}`)

            const deletedFurniture = furniture.filter(
                (item) => item.id !== id
            )

            setFurniture(deletedFurniture)
        } catch (error) {
            console.error("Error deleting furniture:", error)
        }
    }

    return (
        <div>
            <h2 className="text-xl font-semibold">Furniture Data</h2>

            <Button onClick={getFurniture}>Get Furniture</Button>

            <br /><br />

            <input
                placeholder="Furniture Name"
                value={Name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                placeholder="Condition"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
            />

            <input
                placeholder="Material"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
            />

            <input
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <Button onClick={addFurniture}>Add Furniture</Button>

            <ul>
                {furniture.map((item) => (
                    <li key={item.id}>
                        {item.Name} - {item.condition} -
                        {item.material} - ₹{item.price}

                        <Button onClick={() => {
                            setName(item.Name)
                            setCondition(item.condition)
                            setMaterial(item.material)
                            setPrice(item.price)
                        }}>
                            Edit
                        </Button>

                        <Button onClick={() => updateFurniture(item.id)}>
                            Update
                        </Button>

                        <Button onClick={() => deleteFurniture(item.id)}>
                            Delete
                        </Button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Furniture
