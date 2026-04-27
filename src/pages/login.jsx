import React, { useState } from "react";
import "./login.css";
import Footer from "../components/footer";  // ✅ import Footer

function Login() {
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    // Fake login: always succeeds
    setMessage(`Logged in successfully as ${email}`);

    // Save username in sessionStorage
    sessionStorage.setItem("username", email);

    // Redirect to dashboard after successful login
    setTimeout(() => {
      window.location.href = "/markets"; // ✅ React route for MarketDash
    }, 1000);
  };

  return (
    <div className="login-container">
      <h2>Tradepilot Login</h2>

      <form id="loginForm" onSubmit={handleLogin}>
        <div className="input-group">
          <label>Email</label>
          <input type="email" id="email" name="email" required />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" id="password" name="password" required />
        </div>

        <button className="login-btn" type="submit">
          Login
        </button>
      </form>

      <p id="loginMessage" style={{ color: "lightgreen" }}>
        {message}
      </p>

      <div className="footer-text">
        Don't have an account? <a href="/register">Sign up</a>
      </div>

      <Footer /> {/* ✅ React footer instead of <div id="footer"> */}
    </div>
  );
}

export default Login;
