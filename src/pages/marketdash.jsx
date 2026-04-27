import React from "react";
import "./marketdash.css";
import Footer from "../components/footer";

function MarketDash() {
  // Market navigation
  const openMarket = (market) => {
    if (market === "deriv") window.location.href = "/derivhome";
    if (market === "binance") window.location.href = "/binancehome";
    if (market === "coinbase") window.location.href = "/coinbasehome";
    if (market === "forex") window.location.href = "/forexhome";
  };

  return (
    <div>
      {/* TOP BAR */}
      <div className="topbar">
        <h2>Welcome, Trader 👋</h2>
      </div>

      {/* SLOGAN */}
      <div className="slogan">
        "Trade Smart. Stay Disciplined. Let the Market Reward Your Patience."
      </div>

      {/* MARKET INTRO */}
      <div className="market-intro">Select a market to start trading</div>

      {/* MARKET BUTTONS */}
      <div className="market-container">
        <div className="market-grid">
          <div className="market-card" onClick={() => openMarket("deriv")}>
            <div className="market-title">Deriv</div>
            <div className="market-desc">Trade synthetic indices and options</div>
          </div>

          <div className="market-card" onClick={() => openMarket("binance")}>
            <div className="market-title">Binance</div>
            <div className="market-desc">Crypto spot and futures trading</div>
          </div>

          <div className="market-card" onClick={() => openMarket("coinbase")}>
            <div className="market-title">Coinbase</div>
            <div className="market-desc">Bitcoin, Ethereum and altcoins</div>
          </div>

          <div className="market-card" onClick={() => openMarket("forex")}>
            <div className="market-title">Forex</div>
            <div className="market-desc">Trade global currency pairs</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default MarketDash;
