import React from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

// Pages
import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import AddFurniture from "./pages/AddFurniture";
import Listings from "./pages/Listings";
import MyFurniture from "./pages/MyFurniture";
import Search from "./pages/Search";
import FurnitureDetails from "./pages/FurnitureDetails";
import Profile from "./pages/Profile";
import AISummarizer from "./pages/AISummarizer";
import ActivityFeed from "./pages/ActivityFeed";
import WorkspaceChat from "./pages/WorkspaceChat";
import Enquiries from "./pages/Enquiries";
import Dashboard from "./pages/Dashboard";

function Layout({ children }) {
    const { pathname } = useLocation();
    const hideShell = pathname === "/register" || pathname === "/login";
    return (
        <>
            <Navbar />
            <div className="flex">
                {!hideShell && <Sidebar />}
                {children}
            </div>
            <Footer />
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Layout>

                <Routes>

                    {/* Default route → Register for new visitors */}
                    <Route path="/" element={<Navigate to="/register" replace />} />

                    {/* Public routes */}
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/listings" element={<Listings />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/furniture/:id" element={<FurnitureDetails />} />

                    {/* Admin-only routes */}
                    <Route
                        path="/admin-dashboard"
                        element={
                            <ProtectedRoute requiredRole="admin">
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/add-furniture"
                        element={
                            <ProtectedRoute requiredRole="admin">
                                <AddFurniture />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/my-furniture"
                        element={
                            <ProtectedRoute requiredRole="admin">
                                <MyFurniture />
                            </ProtectedRoute>
                        }
                    />

                    {/* User-only routes */}
                    <Route
                        path="/user-dashboard"
                        element={
                            <ProtectedRoute requiredRole="user">
                                <UserDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* Authenticated routes (any role) */}
                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/ai-summarizer"
                        element={
                            <ProtectedRoute>
                                <AISummarizer />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/activity-feed"
                        element={
                            <ProtectedRoute>
                                <ActivityFeed />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/workspace-chat"
                        element={
                            <ProtectedRoute>
                                <WorkspaceChat />
                            </ProtectedRoute>
                        }
                    />

                    {/* Keep existing routes working */}
                    <Route path="/enquiries" element={<Enquiries />} />
                    <Route path="/dashboard" element={<Dashboard />} />

                </Routes>
            </Layout>
        </BrowserRouter>
    );
}

export default App;
