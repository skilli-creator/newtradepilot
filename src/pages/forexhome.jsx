import React, { useEffect } from "react";
import "./forexhome.css";

function ForexHome() {
  useEffect(() => {
    fetch("../components/footer.html")
      .then((res) => res.text())
      .then((data) => {
        const footer = document.getElementById("footer");
        if (footer) footer.innerHTML = data;
      });
  }, []);

  const connectForex = (e) => {
    e.preventDefault();
    alert("🚧 Forex feature coming soon!");
  };

  return (
    <div className="forex-home">
      {/* Topbar */}
      <div className="topbar">
        <h2>🔷Tradepilot</h2>
      </div>

      {/* Main Container */}
      <div className="container">
        <div className="badge">AI-Powered Forex Trading Signals</div>

        <h1>
          Outsmart The Market with <span className="highlight">AI</span>
        </h1>

        <p className="subtitle">
          Tradepilot AI — guiding your moves with precision and executing
          multiple contracts at once.
        </p>

        {/* Button */}
        <a href="#" className="button" onClick={connectForex}>
          Connect Forex Account
        </a>

        <br />
        <br />

        {/* Signup */}
        <div className="account-signup">
          Don't have a Forex account?{" "}
          <a
            href="https://www.exness.com/"
            target="_blank"
            rel="noreferrer"
            className="signup-link"
          >
            Sign up here
          </a>
        </div>

        {/* Cards */}
        <div className="cards">
          <div className="card">
            <h3>All Trades Engine</h3>
            <p>
              Executes all types of trades with smart controls and reliable
              order flow.
            </p>
          </div>

          <div className="card">
            <h3>High-Spec Analysis</h3>
            <p>
              Real-time market analysis and confidence view to help pick better
              entries.
            </p>
          </div>

          <div className="card">
            <h3>Quick Forex Connect</h3>
            <p>
              Secure OAuth login so you don't need to copy API tokens manually.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div id="footer"></div>
    </div>
  );
}

export default ForexHome;