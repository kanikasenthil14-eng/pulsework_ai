import React from "react";

function FurnitureCard({ furniture }) {

    return (
        <div className="bg-white shadow-md rounded-lg p-4 m-4 w-64">

            {furniture.imageUrl && (
                <img
                    src={furniture.imageUrl}
                    alt={furniture.name}
                    className="w-full h-40 object-cover rounded"
                />
            )}

            <h2 className="text-xl font-bold mt-3">
                {furniture.name}
            </h2>

            <p className="text-gray-600">
                Condition: {furniture.condition}
            </p>

            <p className="text-gray-600">
                Material: {furniture.material}
            </p>

            <p className="text-gray-600">
                Dimensions: {furniture.dimensions}
            </p>

            <p className="font-bold mt-2">
                Price: ₹{furniture.price}
            </p>

        </div>
    );
}

export default FurnitureCard;