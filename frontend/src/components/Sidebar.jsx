import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../services/FurnitureApi";

const Sidebar = () => {

    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : null;
    const isAdmin = currentUser?.role === "admin";
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch {
            // proceed even if request fails
        }
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="w-48 min-h-screen bg-gray-200 p-5 flex flex-col">

            <h2 className="font-bold mb-2">Menu</h2>

            {/* ── Admin navigation ── */}
            {isAdmin && (
                <>
                    <Link to="/admin-dashboard" className="mt-3 hover:underline">
                        Dashboard
                    </Link>
                    <Link to="/add-furniture" className="mt-3 hover:underline">
                        Add Furniture
                    </Link>
                    {/* <Link to="/listings" className="mt-3 hover:underline">
                        All Furniture
                    </Link> */}
                    <Link to="/my-furniture" className="mt-3 hover:underline">
                        My Furniture
                    </Link>
                    <Link to="/search" className="mt-3 hover:underline">
                        Search Furniture
                    </Link>
                    <Link to="/ai-summarizer" className="mt-3 hover:underline">
                        AI Summarizer
                    </Link>
                    {/* <Link to="/activity-feed" className="mt-3 hover:underline">
                        Activity Feed
                    </Link> */}
                    <Link to="/workspace-chat" className="mt-3 hover:underline">
                        Workspace Chat
                    </Link>
                </>
            )}

            {/* ── User navigation ── */}
            {!isAdmin && currentUser && (
                <>
                    <Link to="/user-dashboard" className="mt-3 hover:underline">
                        Dashboard
                    </Link>
                    {/*<Link to="/listings" className="mt-3 hover:underline">
                        Browse Furniture
                    </Link>*/}
                    <Link to="/search" className="mt-3 hover:underline">
                        Search Furniture
                    </Link>
                    <Link to="/ai-summarizer" className="mt-3 hover:underline">
                        AI Summarizer
                    </Link>
                </>
            )}

            {/* ── Guest navigation ── */}
            {!currentUser && (
                <>
                    {/*<Link to="/listings" className="mt-3 hover:underline">
                        Browse Furniture
                    </Link>*/}
                    <Link to="/search" className="mt-3 hover:underline">
                        Search Furniture
                    </Link>
                    <Link to="/register" className="mt-3 hover:underline">
                        Register
                    </Link>
                    <Link to="/login" className="mt-3 hover:underline">
                        Login
                    </Link>
                </>
            )}

            {/* ── User info + logout at bottom ── */}
            {currentUser && (
                <div className="mt-auto pt-5 border-t border-gray-400">
                    <Link to="/profile" className="block hover:underline mb-1">
                        Profile
                    </Link>
                    <p className="text-sm font-medium truncate">{currentUser.name}</p>
                    <p className="text-xs text-gray-500 capitalize mb-3">
                        {currentUser.role}
                    </p>
                    <button
                        onClick={handleLogout}
                        className="w-full bg-blue-500 text-white text-sm py-1 rounded hover:bg-blue-600"
                    >
                        Logout
                    </button>
                </div>
            )}

        </div>
    );
};

export default Sidebar;
