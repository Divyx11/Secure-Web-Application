import { Navigate, Outlet } from 'react-router'

const RoleBasedRoute = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (user.role !== "admin") {
        return <Navigate to="/unauthorised" replace />;
    }

    return <Outlet />;
}

export default RoleBasedRoute
