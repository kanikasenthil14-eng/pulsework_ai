
import React, { useState, useEffect } from "react";

import FurnitureCard from "../components/FurnitureCard";
import SearchFurniture from "../components/SearchFurniture";
import { getFurniture } from "../services/FurnitureApi";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

const Dashboard = () => {

    const [furniture, setFurniture] = useState([]);
    const [Name, SetName] = useState("");
    const [category, setCategory] = useState("All");
    const [availability, setAvailability] = useState("All");
    const [maxPrice, setMaxPrice] = useState("");
    const [loading, setLoading] = useState(true);

    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : null;
    const isAdmin = currentUser?.role === "admin";

    useEffect(() => {

        const fetchData = async () => {
            try {
                const data = await getFurniture();
                setFurniture(data);
            } catch (error) {
                console.error("Error fetching furniture:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

    }, []);

    // Get unique categories
    const categories = [
        "All",
        ...new Set(furniture.map((item) => item.category))
    ];

    // Filter furniture
    const filteredFurniture = furniture.filter((item) => {

        const matchesName = item.name
            .toLowerCase()
            .includes(Name.toLowerCase());

        const matchesCategory =
            category === "All" || item.category === category;

        const matchesAvailability =
            availability === "All" ||
            item.availability === availability;

        const matchesPrice =
            maxPrice === "" || Number(item.price) <= Number(maxPrice);

        return (
            matchesName &&
            matchesCategory &&
            matchesAvailability &&
            matchesPrice
        );
    });

    return (
        <div className="p-5 flex-1">

            <div className="flex justify-between items-center mb-5">
                <h1 className="text-2xl font-bold">
                    Explore Furniture
                </h1>

                {isAdmin && (
                    <Link to="/add-furniture">
                        <Button>
                            Add Furniture
                        </Button>
                    </Link>
                )}
            </div>

            {/* Search */}
            <SearchFurniture
                Name={Name}
                SetName={SetName}
            />

            {/* Filters */}
            <div className="flex flex-wrap gap-4 my-5">

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border rounded-md p-2"
                >
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>

                <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="border rounded-md p-2"
                >
                    <option value="All">All Availability</option>
                    <option value="Available">Available</option>
                    <option value="Sold">Sold</option>
                </select>

                <input
                    type="number"
                    placeholder="Maximum price"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="border rounded-md p-2"
                />

                <Button
                    variant="outline"
                    onClick={() => {
                        SetName("");
                        setCategory("All");
                        setAvailability("All");
                        setMaxPrice("");
                    }}
                >
                    Clear Filters
                </Button>

            </div>

            {/* Furniture count */}
            <p className="text-sm text-gray-500 mb-4">
                Showing {filteredFurniture.length} furniture items
            </p>

            {/* Furniture list */}
            {loading ? (
                <p>Loading furniture...</p>
            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

                    {filteredFurniture.map((item) => (
                        <FurnitureCard
                            key={item._id}
                            furniture={item}
                        />
                    ))}

                    {filteredFurniture.length === 0 && (
                        <p className="text-red-500 p-4">
                            No furniture found!
                        </p>
                    )}

                </div>

            )}

        </div>
    );
};

export default Dashboard;
