import React from 'react'
import { Children } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router'

const ProtectedRoute = () => {
    // const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem("user"))

    if (!user) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute
