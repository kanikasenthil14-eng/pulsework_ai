
import React from 'react'
import { Link } from 'react-router-dom'

function Sidebar() {
    return (
        <div className="bg-gray-100 w-64 min-h-screen p-5">

            <h2 className="text-xl font-bold mb-6">
                Menu
            </h2>

            <ul className="space-y-4">

                <li>
                    <Link
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "text-blue-600 font-bold" : "text-gray-700"
                        }
                    >
                        Dashboard
                    </Link>
                </li>

                <li>
                    <Link
                        to="/listings"
                        className={({ isActive }) =>
                            isActive ? "text-blue-600 font-bold" : "text-gray-700"
                        }
                    >
                        Furniture Listings
                    </Link>
                </li>

                <li>
                    <Link
                        to="/add-furniture"
                        className={({ isActive }) =>
                            isActive ? "text-blue-600 font-bold" : "text-gray-700"
                        }
                    >
                        Add Furniture
                    </Link>
                </li>

                <li>
                    <Link
                        to="/search"
                        className={({ isActive }) =>
                            isActive ? "text-blue-600 font-bold" : "text-gray-700"
                        }
                    >
                        Search Furniture
                    </Link>
                </li>

                <li>
                    <Link
                        to="/enquiries"
                        className={({ isActive }) =>
                            isActive ? "text-blue-600 font-bold" : "text-gray-700"
                        }
                    >
                        Seller Enquiries
                    </Link>
                </li>

                <li>
                    <Link
                        to="/data"
                        className={({ isActive }) =>
                            isActive ? "text-blue-600 font-bold" : "text-gray-700"
                        }
                    >
                        Furniture Data
                    </Link>
                </li>


            </ul>
        </div>
    )
}

export default Sidebar

