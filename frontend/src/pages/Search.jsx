import React, { useEffect, useState } from "react";

import SearchFurniture from "../components/SearchFurniture";
import FurnitureCard from "../components/FurnitureCard";
import { getFurniture } from "../services/FurnitureApi";

const Search = () => {

    const [Name, SetName] = useState("");
    const [furniture, setFurniture] = useState([]);

    useEffect(() => {

        const fetchFurniture = async () => {

            try {
                const data = await getFurniture();
                setFurniture(data);
            } catch (error) {
                console.error(error);
            }

        };

        fetchFurniture();

    }, []);

    const filtered = furniture.filter((item) =>
        item.name.toLowerCase().includes(Name.toLowerCase())
    );

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-5">
                Search Furniture
            </h1>

            <SearchFurniture
                Name={Name}
                SetName={SetName}
            />

            <div className="flex flex-wrap">

                {filtered.map((item) => (
                    <FurnitureCard
                        key={item._id}
                        furniture={item}
                    />
                ))}

            </div>

            {filtered.length === 0 && (
                <p className="text-red-500">
                    No furniture found!
                </p>
            )}

        </div>
    );
};

export default Search;