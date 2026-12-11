import React from "react";
import { Navigate } from "react-router-dom";

// Redirects to /login if not logged in
// Redirects to / if logged in but wrong role
function ProtectedRoute({ children, requiredRole }) {

    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : null;

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && currentUser.role !== requiredRole) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;
