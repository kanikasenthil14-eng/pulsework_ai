import React, { useEffect, useState } from "react";
import FurnitureCard from "../components/FurnitureCard";
import { getFurniture } from "../services/FurnitureApi";

const Listings = () => {

    const [furniture, setFurniture] = useState([]);
    const [loading, setLoading] = useState(true);

    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : null;
    const isAdmin = currentUser?.role === "admin";

    useEffect(() => {
        const fetchFurniture = async () => {
            try {
                const data = await getFurniture();
                setFurniture(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchFurniture();
    }, []);

    return (
        <div className="p-5 flex-1">

            <h1 className="text-2xl font-bold mb-5">
                {isAdmin ? "All Furniture" : "Browse Furniture"}
            </h1>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="flex flex-wrap">
                    {furniture.map((item) => (
                        <FurnitureCard
                            key={item._id}
                            furniture={item}
                            isAdminView={isAdmin}
                        />
                    ))}
                    {furniture.length === 0 && (
                        <p>No furniture available.</p>
                    )}
                </div>
            )}

        </div>
    );
};

export default Listings;
