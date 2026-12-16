import { Link, NavLink, useNavigate } from "react-router";

export const NavBar = () => {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user")) || ''

    const isAuthenticated = !!user;

    const userRole = user.role;


    return (
        <>
            <header>
                <nav className="navbar">
                    <h1 className="logo">Campus Connect</h1>
                    <ul className="nav-item ">
                        {
                            isAuthenticated ?
                                <>
                                    {
                                        userRole === "admin" ? <>
                                            <Link className={"nav-link"} to="/admin-dashboard">Admin Dashboard</Link>
                                            <Link className={"nav-link"} to="/user-management">User Management</Link>
                                        </> :
                                            <>

                                                <Link className={"nav-link"} to="/home">Home</Link>
                                                <Link className={"nav-link"} to="/dashboard">Dashboard</Link>
                                                <Link className={"nav-link"} to="/contact-us" >Contact Us</Link>
                                                <Link className={"nav-link"} to="/about-us" >About Us</Link>
                                            </>
                                    }
                                    <span className={"nav-link"} onClick={() => {
                                        localStorage.clear()
                                        navigate("/")
                                    }} >Logout</span>
                                </>
                                : <>
                                    <Link className={"nav-link"} to="/">Login</Link>
                                    <Link className={"nav-link"} to="/register">Register</Link>
                                </>
                        }
                    </ul>
                </nav>
            </header>
        </>
    );
};