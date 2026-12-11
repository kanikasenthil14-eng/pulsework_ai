import React, { useState } from "react";
import { searchFurniture } from "../services/FurnitureApi";
import FurnitureCard from "../components/FurnitureCard";
import { Button } from "../components/ui/button";

const CATEGORIES = [
    "", "Chair", "Table", "Sofa", "Bed", "Wardrobe",
    "Shelf", "Desk", "Cabinet", "Drawer", "Other"
];

const Search = () => {

    const [filters, setFilters] = useState({
        name: "",
        category: "",
        availability: "",
        minPrice: "",
        maxPrice: ""
    });

    const [results, setResults] = useState([]);
    const [searched, setSearched] = useState(false);
    const [loading, setLoading] = useState(false);

    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : null;

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleSearch = async () => {
        setLoading(true);
        try {
            // Remove empty params
            const params = Object.fromEntries(
                Object.entries(filters).filter(([, v]) => v !== "")
            );
            const data = await searchFurniture(params);
            setResults(data);
            setSearched(true);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setFilters({ name: "", category: "", availability: "", minPrice: "", maxPrice: "" });
        setResults([]);
        setSearched(false);
    };

    return (
        <div className="p-5 flex-1">

            <h1 className="text-2xl font-bold mb-5">Search Furniture</h1>

            {/* Filters */}
            <div className="bg-white shadow-md rounded-lg p-4 mb-5 flex flex-wrap gap-3">

                <input
                    name="name"
                    type="text"
                    placeholder="Search by name"
                    value={filters.name}
                    onChange={handleChange}
                    className="border p-2 rounded flex-1 min-w-36"
                />

                <select
                    name="category"
                    value={filters.category}
                    onChange={handleChange}
                    className="border p-2 rounded"
                >
                    <option value="">All Categories</option>
                    {CATEGORIES.filter(Boolean).map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>

                <select
                    name="availability"
                    value={filters.availability}
                    onChange={handleChange}
                    className="border p-2 rounded"
                >
                    <option value="">All Availability</option>
                    <option value="Available">Available</option>
                    <option value="Sold">Sold</option>
                </select>

                <input
                    name="minPrice"
                    type="number"
                    placeholder="Min Price"
                    value={filters.minPrice}
                    onChange={handleChange}
                    className="border p-2 rounded w-28"
                />

                <input
                    name="maxPrice"
                    type="number"
                    placeholder="Max Price"
                    value={filters.maxPrice}
                    onChange={handleChange}
                    className="border p-2 rounded w-28"
                />

                <Button onClick={handleSearch} disabled={loading}>
                    {loading ? "Searching..." : "Search"}
                </Button>

                <button
                    onClick={handleClear}
                    className="px-3 py-1 border rounded text-sm hover:bg-gray-100"
                >
                    Clear
                </button>

            </div>

            {/* Results */}
            {searched && (
                <>
                    <p className="text-gray-500 mb-3">
                        {results.length} result{results.length !== 1 ? "s" : ""} found
                    </p>

                    <div className="flex flex-wrap">
                        {results.map((item) => (
                            <FurnitureCard
                                key={item._id}
                                furniture={item}
                                isAdminView={false}
                            />
                        ))}
                        {results.length === 0 && (
                            <p className="text-red-500">No furniture matches your search.</p>
                        )}
                    </div>
                </>
            )}

        </div>
    );
};

export default Search;
