import React from 'react'
import { Navigate } from 'react-router-dom'

function AdminRoute({ children }) {

    const storedUser = localStorage.getItem("user")

    const currentUser = storedUser
        ? JSON.parse(storedUser)
        : null

    if (!currentUser || currentUser.role !== "admin") {
        return <Navigate to="/login" replace />
    }

    return children
}

export default AdminRoute