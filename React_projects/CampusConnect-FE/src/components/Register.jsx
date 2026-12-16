import React, { useState } from 'react'

const Register = ({ handleLogin }) => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [date, setDate] = useState("");
    const [gender, setGender] = useState("");
    const [terms, setTerms] = useState(false);


    return (
        <section className="form-section">
            <form className="form-box">
                <h1 className="student-reg">Student Registration</h1>
                <div className="form-field">
                    <label className="form-label" htmlFor="username"> Username</label>
                    <input
                        className="form-input"
                        type="text"
                        name="username"
                        id="username"
                        placeholder="enter your username"
                        minLength={3}
                        required
                        onChange={(e) => { setName(e.target.value) }}
                    />
                </div>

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

                <div className="form-field">
                    <label className="form-label" htmlFor="Password"> Date</label>
                    <input
                        className="form-input"
                        type="date"
                        name="date"
                        id="date"
                        required
                        onChange={(e) => { setDate(e.target.value) }}
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="gender"
                    >Male
                        <input type="radio" name="gender" value="male" onChange={(e) => {
                            setGender("Male")
                        }} />
                    </label>
                    <label htmlFor="gender">
                        Female
                        <input type="radio" name="gender" value="female" onChange={(e) => {
                            setGender("Male")
                        }} />
                    </label>
                </div>

                <div className="form-field">
                    <label htmlFor="terms">
                        <input id="terms" type="checkbox" required onChange={(e) => {
                            setTerms(e.target.checked)
                        }} />
                        Accept terms and condition
                    </label>
                </div>

                <button className="form-submit" onClick={() => {

                    console.log("Name :" + name);
                    console.log("Email :" + email);
                    console.log("Date :" + date);
                    console.log("Terms : " + terms);
                    console.log("Gender :" + gender);
                    handleLogin({
                        name, email, date, gender, terms
                    })

                }}>Submit</button>
            </form>

        </section>
    )
}

export default Register
