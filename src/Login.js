import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {

  const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLoginData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { email, password } = loginData;

        if (!email || !password) {
            alert("All fields are required");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const validUser = users.find(
            user => user.email === email && user.password === password
        );

        if (validUser) {
            localStorage.setItem("loggedInUser", JSON.stringify(validUser));
            alert("Login successful!");
            navigate("/profile"); // redirect to profile page
        } else {
            alert("Invalid email or password");
        }
    };

    return (
      <div className="container">
        <div className='form-box'>
          <h1 id='title'>Login</h1>
          <form id="registerForm" onSubmit={handleSubmit}>
            <div className="input-group">
              <div className="input-field">
                {/* <label for="username">Username</label> */}
                <input type="text" id="username" name="email" placeholder='Username' value={loginData.email} onChange={handleChange} required />
              </div>
              <div className="input-field">
                {/* <label for="password">Password</label> */}
                <input type="password" id="password" name="password" placeholder='password'value={loginData.pas} onChange={handleChange} required />
              </div>
              <p><Link>Forgot password?</Link></p>
            </div>
            <div className='btn-field'>
              <button type="submit" id="submit">Submit</button>
            </div>
            <p id="pass">Don't have an account?<Link to="/signup">Sign Up</Link></p>
          </form>
        </div>
      </div>

    )
  }
