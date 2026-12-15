import React from 'react'
import { Children } from 'react'
import { Outlet, useNavigate } from 'react-router'

const ProtectedRoute = () => {
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem("user"))

    if (!user) {
        return navigate("/")
    }

    return (
        <Outlet />
    )
}

export default ProtectedRoute
