import React from 'react'
import { Children } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router'
import Unautorised from './Unautorised';

const RoleBasedRoute = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const userRole = user.role;

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (userRole != "admin") {
        return <Navigate to="/unauthorised" replace></Navigate>
    }
}

export default RoleBasedRoute
