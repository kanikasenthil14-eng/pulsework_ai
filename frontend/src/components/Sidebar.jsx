
import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {

    // Get logged-in user from localStorage
    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : null;
    const isAdmin = currentUser?.role === "admin";

    return (
        <div className="w-48 min-h-screen bg-gray-200 p-5 flex flex-col">

            <h2 className="font-bold">Menu</h2>

            <Link to="/" className="mt-3 hover:underline">
                Dashboard
            </Link>

            <Link to="/listings" className="mt-3 hover:underline">
                Furniture Listings
            </Link>

            {/* Admin-only links */}
            {isAdmin && (
                <Link to="/add-furniture" className="mt-3 hover:underline">
                    Add Furniture
                </Link>
            )}

            <Link to="/search" className="mt-3 hover:underline">
                Search Furniture
            </Link>

            <Link to="/enquiries" className="mt-3 hover:underline">
                Seller Enquiries
            </Link>

            <Link to="/ai-summarizer" className="mt-3 hover:underline">
                AI Summarizer
            </Link>

            <Link to="/activity-feed" className="mt-3 hover:underline">
                Activity Feed
            </Link>

            <Link to="/workspace-chat" className="mt-3 hover:underline">
                Workspace Chat
            </Link>

            <Link to="/register" className="mt-3 hover:underline">
                Register
            </Link>

            <Link to="/login" className="mt-3 hover:underline">
                Login
            </Link>

        </div>
    )
}

export default Sidebar
