import React, { useEffect, useState } from "react";

import FurnitureCard from "../components/FurnitureCard";
import { getFurniture } from "../services/FurnitureApi";

const Listings = () => {

    const [furniture, setFurniture] = useState([]);
    const [loading, setLoading] = useState(true);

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
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-5">
                Furniture Listings
            </h1>

            {loading ? (
                <p>Loading...</p>
            ) : (

                <div className="flex flex-wrap">

                    {furniture.map((item) => (
                        <FurnitureCard
                            key={item._id}
                            furniture={item}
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