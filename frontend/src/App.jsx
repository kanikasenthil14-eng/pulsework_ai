

import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Furniture from './components/Furniture'
import AdminRoute from './components/AdminRoute'

import Dashboard from './pages/Dashboard'
import Listings from './pages/Listings'
import AddFurniture from './pages/AddFurniture'
import Login from './pages/Login'
import Search from './pages/Search'
import Enquiries from './pages/Enquiries'
import Register from './pages/Register'
import AISummarizer from './pages/AISummarizer'
import ActivityFeed from './pages/ActivityFeed'
import WorkspaceChat from './pages/WorkspaceChat'

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <div className="flex">

                <Sidebar />

                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/listings" element={<Listings />} />

                    <Route
                        path="/add-furniture"
                        element={
                            <AdminRoute>
                                <AddFurniture />
                            </AdminRoute>
                        }
                    />

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/enquiries" element={<Enquiries />} />

                    <Route
                        path="/data"
                        element={
                            <AdminRoute>
                                <Furniture />
                            </AdminRoute>
                        }
                    />

                    <Route path="/ai-summarizer" element={<AISummarizer />} />
                    <Route path="/activity-feed" element={<ActivityFeed />} />
                    <Route path="/workspace-chat" element={<WorkspaceChat />} />

                </Routes>

            </div>

            <Footer />

        </BrowserRouter>
    )
}

export default App
