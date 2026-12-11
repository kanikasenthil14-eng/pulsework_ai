import React, { useState, useEffect } from "react";
import { getFurniture } from "../services/FurnitureApi";
import FurnitureCard from "../components/FurnitureCard";

const UserDashboard = () => {

    const [furniture, setFurniture] = useState([]);
    const [loading, setLoading] = useState(true);

    const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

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

    return (
        <div className="p-5 flex-1">

            <h1 className="text-2xl font-bold mb-1">Welcome to Secondhand Furniture Catalog</h1>
            <p className="text-gray-500 mb-5">Hi {currentUser.name}</p>
            {loading ? (
                <p>Loading furniture...</p>
            ) : (
                <>
                    <h2 className="text-lg font-semibold mb-3">
                        All Listings ({furniture.length})
                    </h2>
                <div className="flex flex-wrap">
                    {furniture.map((item) => (
                        <FurnitureCard
                            key={item._id}
                            furniture={item}
                            isAdminView={false}
                        />
                    ))}
                    {furniture.length === 0 && (
                        <p className="text-gray-500">No furniture available.</p>
                    )}
                </div>
                </>
            )}

        </div>
    );
};

export default UserDashboard;
