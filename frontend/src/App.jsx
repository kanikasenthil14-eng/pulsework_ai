
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Furniture from './components/Furniture'

import Dashboard from './pages/Dashboard'
import Listings from './pages/Listings'
import AddFurniture from './pages/AddFurniture'
import Login from './pages/Login'
import Search from './pages/Search'
import Enquiries from './pages/Enquiries'
import Register from './pages/Register'

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <div className="flex">

                <Sidebar />

                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/listings" element={<Listings />} />
                    <Route path="/add-furniture" element={<AddFurniture />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/enquiries" element={<Enquiries />} />
                    <Route path="/data" element={<Furniture />} />
                </Routes>

            </div>

            <Footer />

        </BrowserRouter>
    )
}

export default App
