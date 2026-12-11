import React from "react";
import { Link } from "react-router-dom";

function Navbar() {

    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : null;

    return (
        <nav className="bg-blue-500 text-white p-4 flex items-center justify-between">
            <h1 className="text-xl font-bold">Second-Hand Furniture Catalog</h1>

            {/* {currentUser && (
                <Link
                    to="/profile"
                    className="text-sm bg-white text-blue-600 px-3 py-1 rounded hover:bg-blue-50"
                >
                    {currentUser.name}
                </Link>
            )} */}
        </nav>
    );
}

export default Navbar;
