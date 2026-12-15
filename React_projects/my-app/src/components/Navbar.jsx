import { useNavigate } from "react-router";

export const NavBar = () => {
    const navigate = useNavigate();
    return (
        <>
            <header>
                <nav className="navbar">
                    <h1 className="logo">Campus Connect</h1>
                    <ul className="nav-item">
                        <li className="nav-link">Home</li>
                        <li className="nav-link" onClick={() => {
                            navigate("/dashboard")
                        }}>Dashboard</li>
                        <li className="nav-link">Contact Us</li>
                    </ul>
                </nav>
            </header>
        </>
    );
};
