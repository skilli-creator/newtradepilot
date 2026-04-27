import React from "react";
import "./index.css";

function Index() {
  return (
    <div>
      {/* NAVBAR */}
      <header className="container">
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 0",
          }}
        >
          <h2>🔷Tradepilot</h2>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero container">
        <h1>Automate Your Trading skills with Tradepilot</h1>
        <p>
          Deploy powerful trading bots, monitor markets in real-time,
          and grow your strategy — all from one dashboard.
        </p>
        <a href="/register" className="btn btn-primary">Start Trading</a>
        <a href="/login" className="btn btn-secondary">Login</a>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="container">
          <h2 style={{ textAlign: "center", marginBottom: "50px" }}>
            Platform Features
          </h2>
          <div className="feature-grid">
            <div className="feature"><h3>🤖 Automated Bots</h3><p>Use and manage trading bots running 24/7.</p></div>
            <div className="feature"><h3>📊 Live Market Data</h3><p>Real-time charts and analytics powered by live feeds.</p></div>
            <div className="feature"><h3>🛡 Risk Management</h3><p>Control exposure with smart portfolio protection tools.</p></div>
            <div className="feature"><h3>☁ Cloud Ready</h3><p>Your bots run securely anytime, anywhere.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps container">
        <h2>How It Works</h2>
        <div><h3>1️⃣ Create Account</h3><p>Sign up and access your trading dashboard.</p></div>
        <div><h3>2️⃣ Deploy markets</h3><p>Select market and connect your exchange.</p></div>
        <div><h3>3️⃣ Monitor Profits</h3><p>Track performance with live analytics.</p></div>
      </section>

      {/* MARKET PREVIEW */}
      <section style={{ padding: "80px 0", background: "#020617" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
            Trade Global Markets in Real-Time
          </h2>
          <p style={{ color: "#94a3b8", marginBottom: "40px" }}>
            Forex, Crypto, Synthetic Indices — all in one powerful platform.
          </p>
          <img
            src="https://images.pexels.com/photos/34482029/pexels-photo-34482029.jpeg"
            alt="Trading on phone"
            style={{
              width: "100%",
              maxWidth: "450px",
              borderRadius: "20px",
              boxShadow: "0 0 40px rgba(0,0,0,0.6)",
              display: "block",
              margin: "auto",
            }}
          />
        </div>
      </section>

      {/* WHY TRADEPILOT */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", marginBottom: "50px" }}>
            Why Traders Choose Tradepilot
          </h2>
          <div className="feature-grid">
            <div className="feature"><h3>⚡ Fast Execution</h3><p>Execute trades instantly with low latency infrastructure.</p></div>
            <div className="feature"><h3>📡 AI Signals</h3><p>Advanced algorithms analyze markets and generate signals.</p></div>
            <div className="feature"><h3>🔐 Secure Platform</h3><p>Bank-level encryption keeps your data and funds protected.</p></div>
            <div className="feature"><h3>📈 Multi-Market Access</h3><p>Trade Forex, Crypto, Deriv indices and more.</p></div>
          </div>
        </div>
      </section>

      {/* LIVE TRADING FEEL */}
      <section style={{ padding: "80px 0", background: "#020617" }}>
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
            alignItems: "center",
          }}
        >
          <div>
            <h2>Built for Real Traders</h2>
            <p style={{ color: "#94a3b8", marginTop: "15px" }}>
              Tradepilot gives you full control of your strategy.
              Monitor charts, automate trades, and react to markets instantly.
            </p>
            <a href="/register" className="btn btn-primary">Get Started</a>
          </div>
          <img
            src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3"
            alt="Trading dashboard"
            style={{ width: "100%", borderRadius: "12px" }}
          />
        </div>
      </section>

      {/* STATS SECTION */}
      <section style={{ padding: "80px 0", textAlign: "center" }}>
        <div className="container">
          <h2>Platform Growth</h2>
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginTop: "40px",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            <div><h1>10K+</h1><p style={{ color: "#94a3b8" }}>Active Traders</p></div>
            <div><h1>$2M+</h1><p style={{ color: "#94a3b8" }}>Trades Executed</p></div>
            <div><h1>99.9%</h1><p style={{ color: "#94a3b8" }}>Uptime</p></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: "100px 20px", textAlign: "center", background: "#22c55e", color: "black" }}>
        <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>Start Trading Smarter Today</h2>
        <p style={{ marginBottom: "30px" }}>Join thousands of traders using Tradepilot to automate and grow.</p>
        <a href="/register" className="btn btn-secondary" style={{ borderColor: "black", color: "black" }}>
          Create Free Account
        </a>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Tradepilot — Automated Trading Platform</p>
      </footer>
    </div>
  );
}

export default Index;
