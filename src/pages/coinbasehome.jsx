import React, { useEffect } from "react";
import "./coinbasehome.css"; // external stylesheet

function CoinbaseHome() {
  useEffect(() => {
    // Load footer HTML dynamically
    fetch("../components/footer.html")
      .then((res) => res.text())
      .then((data) => {
        document.getElementById("footer").innerHTML = data;
      });
  }, []);

  // Handle connect button click
  const connectCoinbase = (e) => {
    e.preventDefault();
    alert("🚧 Coinbase feature coming soon!");
  };

  return (
    <div>
      {/* Topbar */}
      <div className="topbar">
        <div>
          <h2>🔷Tradepilot</h2>
        </div>
      </div>

      {/* Main Container */}
      <div className="container">
        <div className="badge">AI-Powered Coinbase Trading Signals</div>

        <h1>
          Outsmart The Market with <span className="highlight">AI</span>
        </h1>

        <p className="subtitle">
          Tradepilot AI — guiding your moves with precision and executing
          multiple contracts at once.
        </p>

        {/* Connect Button */}
        <a href="#" className="button" onClick={connectCoinbase}>
          Connect Coinbase Account
        </a>

        <br />
        <br />

        {/* Signup Link */}
        <div className="account-signup">
          Don't have a Coinbase account?{" "}
          <a
            href="https://www.coinbase.com/"
            target="_blank"
            rel="noreferrer"
            className="signup-link"
          >
            Sign up here
          </a>
        </div>

        {/* Feature Cards */}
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
            <h3>Quick Coinbase Connect</h3>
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

export default CoinbaseHome;
