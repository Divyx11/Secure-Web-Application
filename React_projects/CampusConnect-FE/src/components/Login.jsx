import React, { useState } from 'react'
import { useNavigate } from 'react-router';

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const dummyUsers = {
        "d@gmail.com": {
            role: "user",
            id: 0,
            name: "Deep"
        },
        "admin@gmail.com": {
            role: "admin",
            id: 2,
            name: "Admin"
        }
    }

    const handleLogin = (e) => {
        e.preventDefault();

        const user = dummyUsers[email]
        if (!user) {
            alert("user is not registered")
            return;
        }

        localStorage.setItem("user", JSON.stringify(user))
        navigate("/dashboard");
        return;

    }


    return (
        <section className="form-section">
            <form className="form-box" >
                <h1 className="student-reg">Student Registration</h1>

                <div className="form-field">
                    <label className="form-label" htmlFor="email"> email</label>
                    <input
                        className="form-input"
                        type="email"
                        name="email"
                        id="email"
                        placeholder="enter your email"
                        required
                        onChange={(e) => { setEmail(e.target.value) }}
                    />
                </div>

                <div className="form-field">
                    <label className="form-label" htmlFor="Password"> Password</label>
                    <input
                        className="form-input"
                        type="Password"
                        name="Password"
                        id="Password"
                        placeholder="enter your Password"
                        minLength={8}
                        required
                        onChange={(e) => { setPassword(e.target.value) }}
                    />
                </div>

                <button className="form-submit" onClick={handleLogin}>Submit</button>
            </form>

        </section>
    )
}

export default Login
