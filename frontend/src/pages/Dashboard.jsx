import React, { useState, useEffect } from "react";

import FurnitureCard from "../components/FurnitureCard";
import SearchFurniture from "../components/SearchFurniture";
import { getFurniture } from "../services/FurnitureApi";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

const Dashboard = () => {

    const [furniture, setFurniture] = useState([]);
    const [Name, SetName] = useState("");
    const [loading, setLoading] = useState(true);

    // Get logged-in user from localStorage
    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : null;
    const isAdmin = currentUser?.role === "admin";

    useEffect(() => {

        const fetchData = async () => {

            try {
                const data = await getFurniture();
                setFurniture(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }

        };

        fetchData();

    }, []);

    const filteredFurniture = furniture.filter((item) =>
        item.name.toLowerCase().includes(Name.toLowerCase())
    );

    return (
        <div className="p-5 flex-1">

            <h1 className="text-2xl font-bold mb-5">
                Furniture Dashboard
            </h1>

            {/* Only admins can add furniture */}
            {isAdmin && (
                <Link to="/add-furniture">
                    <Button className="mb-4">
                        Add Furniture
                    </Button>
                </Link>
            )}

            <SearchFurniture
                Name={Name}
                SetName={SetName}
            />

            {loading ? (
                <p>Loading furniture...</p>
            ) : (

                <div className="flex flex-wrap">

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