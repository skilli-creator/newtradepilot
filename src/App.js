import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages (match lowercase filenames in your src/pages folder)
import Index from "./pages/index";
import Login from "./pages/login";
import Register from "./pages/register";
import MarketDash from "./pages/marketdash";
import DerivHome from "./pages/derivhome";
import ForexHome from "./pages/forexhome";
import BinanceHome from "./pages/binancehome";
import CoinbaseHome from "./pages/coinbasehome";

// Dashboards
import DerivDash from "./pages/derivdash";

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<Index />} />

        {/* Auth pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Market dashboard overview */}
        <Route path="/markets" element={<MarketDash />} />

        {/* Market home pages */}
        <Route path="/derivhome" element={<DerivHome />} />
        <Route path="/forexhome" element={<ForexHome />} />
        <Route path="/binancehome" element={<BinanceHome />} />
        <Route path="/coinbasehome" element={<CoinbaseHome />} />

        {/* Trading dashboards */}
        <Route path="/derivdash" element={<DerivDash />} />
      </Routes>
    </Router>
  );
}

export default App;
