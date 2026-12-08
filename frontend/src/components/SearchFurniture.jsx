import React from "react";

const SearchFurniture = ({ Name, SetName }) => {

    return (
        <div className="p-5">

            <h2 className="text-xl font-bold mb-3">
                Search Furniture
            </h2>

            <input
                type="text"
                value={Name}
                onChange={(e) => SetName(e.target.value)}
                placeholder="Enter furniture name"
                className="border p-2 rounded w-full"
            />
            <button>search</button>

        </div>
    );
};

export default SearchFurniture;