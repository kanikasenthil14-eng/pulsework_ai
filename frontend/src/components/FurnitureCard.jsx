import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

function FurnitureCard({ furniture, isAdminView = false }) {

    const navigate = useNavigate();
    const isSold = furniture.availability === "Sold";

    // Pick first available image
    const displayImage =
        (furniture.images && furniture.images[0]) ||
        furniture.imageUrl ||
        "";

    const handleBuy = () => {
        navigate(`/furniture/${furniture._id}`);
    };

    // ── Admin card: shows full details ──
    if (isAdminView) {
        return (
            <div className="bg-white shadow-md rounded-lg p-4 m-4 w-64">

                {displayImage && (
                    <img
                        src={displayImage}
                        alt={furniture.name}
                        className="w-full h-40 object-cover rounded"
                    />
                )}

                <h2 className="text-xl font-bold mt-3">{furniture.name}</h2>

                <p className="text-gray-600 text-sm">
                    Category: {furniture.category}
                </p>
                <p className="text-gray-600 text-sm">
                    Condition: {furniture.condition}
                </p>
                <p className="text-gray-600 text-sm">
                    Material: {furniture.material}
                </p>
                <p className="text-gray-600 text-sm">
                    Dimensions: {furniture.dimensions}
                </p>
                <p className="font-bold mt-2">₹{furniture.price}</p>

                <span className={`text-xs font-semibold px-2 py-1 rounded mt-2 inline-block ${
                    isSold
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                }`}>
                    {furniture.availability}
                </span>

            </div>
        );
    }

    // ── User card: image + name + availability + Buy button only ──
    return (
        <div className="bg-white shadow-md rounded-lg p-4 m-4 w-64">

            {displayImage ? (
                <img
                    src={displayImage}
                    alt={furniture.name}
                    className="w-full h-40 object-cover rounded"
                />
            ) : (
                <div className="w-full h-40 bg-gray-100 rounded flex items-center justify-center">
                    <span className="text-gray-400 text-sm">No image</span>
                </div>
            )}

            <h2 className="text-xl font-bold mt-3">{furniture.name}</h2>

            {isSold ? (
                <span className="text-xs font-semibold px-2 py-1 rounded mt-2 inline-block bg-red-100 text-red-600">
                    Sold
                </span>
            ) : (
                <>
                    <span className="text-xs font-semibold px-2 py-1 rounded mt-2 inline-block bg-green-100 text-green-600">
                        Available
                    </span>
                    <div className="mt-3">
                        <Button onClick={handleBuy} className="w-full">
                            Buy
                        </Button>
                    </div>
                </>
            )}

        </div>
    );
}

export default FurnitureCard;
