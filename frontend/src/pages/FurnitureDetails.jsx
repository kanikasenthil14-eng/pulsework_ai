import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getFurnitureById, getSellerInfo } from "../services/FurnitureApi";
import { Button } from "../components/ui/button";

const FurnitureDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [furniture, setFurniture] = useState(null);
    const [seller, setSeller] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sellerLoading, setSellerLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchFurniture = async () => {
            try {
                const data = await getFurnitureById(id);
                setFurniture(data);
            } catch {
                setError("Furniture not found.");
            } finally {
                setLoading(false);
            }
        };
        fetchFurniture();
    }, [id]);

    const handleContactSeller = async () => {
        setSellerLoading(true);
        try {
            const data = await getSellerInfo(id);
            setSeller(data.seller);
        } catch (err) {
            alert(err.response?.data?.message || "Unable to fetch seller info");
        } finally {
            setSellerLoading(false);
        }
    };

    if (loading) return <div className="p-5">Loading...</div>;
    if (error) return <div className="p-5 text-red-500">{error}</div>;
    if (!furniture) return null;

    const isSold = furniture.availability === "Sold";
    const images = furniture.images?.length > 0
        ? furniture.images
        : furniture.imageUrl
            ? [furniture.imageUrl]
            : [];

    return (
        <div className="p-5 flex-1 max-w-2xl">

            <button
                onClick={() => navigate(-1)}
                className="text-blue-600 hover:underline mb-4 block"
            >
                ← Back
            </button>

            <h1 className="text-2xl font-bold mb-4">{furniture.name}</h1>

            {/* Images */}
            {images.length > 0 && (
                <div className="flex gap-3 mb-5 flex-wrap">
                    {images.map((url, i) => (
                        <img
                            key={i}
                            src={url}
                            alt={`${furniture.name} ${i + 1}`}
                            className="w-48 h-36 object-cover rounded shadow"
                        />
                    ))}
                </div>
            )}

            {/* Details */}
            <div className="bg-white shadow-md rounded-lg p-5 mb-5">

                <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                        <span className="text-gray-500">Category</span>
                        <p className="font-medium">{furniture.category || "—"}</p>
                    </div>
                    <div>
                        <span className="text-gray-500">Condition</span>
                        <p className="font-medium">{furniture.condition}</p>
                    </div>
                    <div>
                        <span className="text-gray-500">Material</span>
                        <p className="font-medium">{furniture.material}</p>
                    </div>
                    <div>
                        <span className="text-gray-500">Dimensions</span>
                        <p className="font-medium">{furniture.dimensions}</p>
                    </div>
                    <div>
                        <span className="text-gray-500">Price</span>
                        <p className="font-bold text-lg">₹{furniture.price}</p>
                    </div>
                    <div>
                        <span className="text-gray-500">Availability</span>
                        <p className={`font-semibold ${isSold ? "text-red-600" : "text-green-600"}`}>
                            {furniture.availability}
                        </p>
                    </div>
                </div>

                {furniture.description && (
                    <div className="mt-4">
                        <span className="text-gray-500 text-sm">Description</span>
                        <p className="mt-1">{furniture.description}</p>
                    </div>
                )}

            </div>

            {/* Seller contact */}
            {isSold ? (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-600 font-medium">
                        This item has been sold and is no longer available.
                    </p>
                </div>
            ) : seller ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h3 className="font-bold mb-2">Seller Information</h3>
                    <p className="text-sm">Name: <span className="font-medium">{seller.name}</span></p>
                    <p className="text-sm mt-1">
                        Phone:{" "}
                        <a
                            href={`tel:${seller.phone}`}
                            className="text-blue-600 font-medium hover:underline"
                        >
                            {seller.phone || "Not provided"}
                        </a>
                    </p>
                    {seller.phone && (
                        <a
                            href={`tel:${seller.phone}`}
                            className="mt-3 inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm"
                        >
                            📞 Call Seller
                        </a>
                    )}
                </div>
            ) : (
                <Button onClick={handleContactSeller} disabled={sellerLoading}>
                    {sellerLoading ? "Loading..." : "Contact Seller"}
                </Button>
            )}

        </div>
    );
};

export default FurnitureDetails;
