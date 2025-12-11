import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Signup() {

     const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { email, password, confirmPassword } = formData;

        if (!email || !password || !confirmPassword) {
            alert("All fields are required");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const userExists = users.some(user => user.email === email);
        if (userExists) {
            alert("User already exists");
            return;
        }

        users.push({ email, password });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Signup successful!");
        navigate("/");  // redirect to login page
    };

    return (
        <div className="container">
            <div className="form-box">
                <h1 id="title">Sign Up</h1>
                <form action="" id="registerForm" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <div className="input-field" id="emailField">
                            <i className="fa-solid fa-user"></i>
                            <input type="email" placeholder="email" name="email" value={formData.email} onChange={handleChange} />
                        </div>
                        <div className="input-field">
                            <i className="fa-solid fa-lock"></i>
                            <input type="password" placeholder="password" id="password" name='password' value={formData.password} onChange={handleChange} />
                        </div>
                        <div className="input-field">
                            <i className="fa-solid fa-lock"></i>
                            <input type="password" placeholder="Confirm password" name='confirmPassword' value={formData.confirmPassword} id="confirm_password" onChange={handleChange} />
                        </div>
                        <error id="alert"></error>
                    </div>
                    <div className="btn-field">
                        <error id="alert1"></error>
                        <error id="alert-caps"></error>
                        <button type="submit">Sign up</button>
                    </div>
                    <p id="pass">Already have an account?<Link to="/">Login</Link></p>
                </form>
            </div>
        </div>
    )
}
