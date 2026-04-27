import React, { useState } from "react";
import "./register.css";

function Register() {
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      const res = await fetch("http://192.168.0.101:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();
      setMessage(data.message || data.error);

      if (res.status === 201) {
        // Redirect to login page after successful signup
        setTimeout(() => {
          window.location.href = "/login"; // React route for Login.jsx
        }, 1500);
      }
    } catch (err) {
      setMessage("Server error. Please try again.");
    }
  };

  return (
    <div className="register-container">
      <h2>Create Account</h2>

      <form id="registerForm" onSubmit={handleRegister}>
        <div className="input-group">
          <label>Username</label>
          <input type="text" id="username" name="username" required />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input type="email" id="email" name="email" required />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" id="password" name="password" required />
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            required
          />
        </div>

        <button className="register-btn" type="submit">
          Register
        </button>
      </form>

      <p id="registerMessage" style={{ color: "lightgreen" }}>
        {message}
      </p>

      <div className="login-link">
        Already have an account? <a href="/login">Login</a>
      </div>

      <div id="footer"></div>
    </div>
  );
}

export default Register;
