import React, { useEffect } from "react";
import "./binancehome.css"; // external stylesheet

function BinanceHome() {
  useEffect(() => {
    // Load footer HTML dynamically
    fetch("../components/footer.html")
      .then((res) => res.text())
      .then((data) => {
        document.getElementById("footer").innerHTML = data;
      });
  }, []);

  // Handle connect button click
  const connectBinance = (e) => {
    e.preventDefault();
    alert("🚧 Binance feature coming soon!");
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
        <div className="badge">AI-Powered Binance Trading Signals</div>

        <h1>
          Outsmart The Market with <span className="highlight">AI</span>
        </h1>

        <p className="subtitle">
          Tradepilot AI — guiding your moves with precision and executing
          multiple contracts at once.
        </p>

        {/* Connect Button */}
        <a href="#" className="button" onClick={connectBinance}>
          Connect Binance Account
        </a>

        <br />
        <br />

        {/* Signup Link */}
        <div className="account-signup">
          Don't have a Binance account?{" "}
          <a
            href="https://www.binance.com/en"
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
            <h3>Quick Binance Connect</h3>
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

export default BinanceHome;
