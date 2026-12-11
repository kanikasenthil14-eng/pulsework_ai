import React, { useState, useEffect } from "react";
import { getProfile, getMyFurniture } from "../services/FurnitureApi";

const Profile = () => {

    const [user, setUser] = useState(null);
    const [myFurniture, setMyFurniture] = useState([]);
    const [loading, setLoading] = useState(true);

    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    const isAdmin = storedUser.role === "admin";

    useEffect(() => {
        const fetchData = async () => {
            try {
                const profileRes = await getProfile();
                setUser(profileRes.user);

                if (isAdmin) {
                    const furnitureRes = await getMyFurniture();
                    setMyFurniture(furnitureRes);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="p-5">Loading...</div>;
    if (!user) return <div className="p-5 text-red-500">Could not load profile.</div>;

    return (
        <div className="p-5 flex-1 max-w-xl">

            <h1 className="text-2xl font-bold mb-5">My Profile</h1>

            <div className="bg-white shadow-md rounded-lg p-5 mb-6">

                <div className="flex flex-col gap-3">
                    <div>
                        <p className="text-gray-500 text-sm">Name</p>
                        <p className="font-medium">{user.name}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Email</p>
                        <p className="font-medium">{user.email}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Phone</p>
                        <p className="font-medium">{user.phone || "Not provided"}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Role</p>
                        <p className="font-medium capitalize">{user.role}</p>
                    </div>
                </div>

            </div>

            {/* Admin: show their own listings */}
            {isAdmin && (
                <>
                    <h2 className="text-lg font-semibold mb-3">
                        My Listings ({myFurniture.length})
                    </h2>

                    {myFurniture.length === 0 ? (
                        <p className="text-gray-500">No listings yet.</p>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {myFurniture.map((item) => {
                                const img = (item.images && item.images[0]) || item.imageUrl;
                                return (
                                    <div key={item._id} className="bg-white shadow rounded-lg p-3 flex gap-3 items-center">
                                        {img && (
                                            <img
                                                src={img}
                                                alt={item.name}
                                                className="w-16 h-16 object-cover rounded"
                                            />
                                        )}
                                        <div>
                                            <p className="font-medium">{item.name}</p>
                                            <p className="text-sm text-gray-500">
                                                ₹{item.price} · {item.availability}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </>
            )}

        </div>
    );
};

export default Profile;
