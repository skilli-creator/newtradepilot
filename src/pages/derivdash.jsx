import React, { useState } from "react";

function DerivBotUI() {
  // Core states
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState("manual"); // manual or auto
  const [market, setMarket] = useState("");
  const [stake, setStake] = useState("");
  const [duration, setDuration] = useState(2);
  const [tradeType, setTradeType] = useState("rise_fall");
  const [lookback, setLookback] = useState(5);
  const [history, setHistory] = useState([]);

  // Manual trade handler
  const handleManualTrade = (direction) => {
    const result = Math.random() > 0.5 ? "WIN" : "LOSS"; // placeholder
    const newTrade = { direction, market, stake, duration, result };
    setHistory((prev) => [...prev, newTrade]);
    console.log("Manual trade executed:", newTrade);
  };

  return (
    <div style={styles.container}>
      {/* Top Bar */}
      <div style={styles.topBar}>
        <h2>Deriv Bot</h2>
        <span style={styles.balance}>Balance: $0.02</span>
      </div>

      {/* Mode Selection */}
      <div style={styles.card}>
        <p style={styles.label}>TRADING MODE</p>
        <div style={styles.row}>
          {["manual", "auto"].map((m) => (
            <label key={m} style={styles.radioLabel}>
              <input
                type="radio"
                value={m}
                checked={mode === m}
                onChange={() => setMode(m)}
              />
              {m === "manual" ? "Manual" : "Automatic"}
            </label>
          ))}
        </div>
      </div>

      {/* Trade Panel */}
      <div style={styles.card}>
        <p style={styles.label}>TRADE TYPE</p>
        <select
          style={styles.input}
          value={tradeType}
          onChange={(e) => setTradeType(e.target.value)}
        >
          <option value="rise_fall">Rise & Fall</option>
          <option value="higher_lower">Higher & Lower</option>
        </select>

        <div style={styles.row}>
          <input
            placeholder="Market"
            style={styles.input}
            value={market}
            onChange={(e) => setMarket(e.target.value)}
          />
          <input
            placeholder="Stake"
            style={styles.input}
            value={stake}
            onChange={(e) => setStake(e.target.value)}
          />
        </div>

        <p style={styles.label}>Duration</p>
        <div style={styles.row}>
          {[2, 4, 8, 10].map((d) => (
            <button
              key={d}
              style={{
                ...styles.smallBtn,
                background: duration === d ? "#374151" : "#0b1220",
              }}
              onClick={() => setDuration(d)}
            >
              {d}
            </button>
          ))}
        </div>

        {mode === "manual" && (
          <div style={styles.row}>
            <button
              style={styles.greenBtn}
              onClick={() => handleManualTrade("rise")}
            >
              Rise
            </button>
            <button
              style={styles.redBtn}
              onClick={() => handleManualTrade("fall")}
            >
              Fall
            </button>
          </div>
        )}
      </div>

      {/* Momentum */}
      <div style={styles.card}>
        <p style={styles.label}>MOMENTUM CONFIRMATION</p>
        <div style={styles.rowBetween}>
          <span>Lookback ticks</span>
          <div style={styles.row}>
            <button
              style={styles.smallBtn}
              onClick={() => setLookback(Math.max(1, lookback - 1))}
            >
              -
            </button>
            <span>{lookback}</span>
            <button
              style={styles.smallBtn}
              onClick={() => setLookback(lookback + 1)}
            >
              +
            </button>
          </div>
        </div>
        <div style={styles.momentumBox}>NO MOMENTUM</div>
      </div>

      {/* Last Ticks */}
      <div style={styles.card}>
        <p style={styles.label}>LAST 5 TICKS</p>
        <div style={styles.row}>
          <div style={styles.greenTick}>↑</div>
          <div style={styles.greenTick}>↑</div>
          <div style={styles.redTick}>↓</div>
          <div style={styles.redTick}>↓</div>
          <div style={styles.greenTick}>↑</div>
        </div>
      </div>

      {/* Bot Control */}
      {mode === "auto" && (
        <div style={styles.card}>
          <button
            onClick={() => setRunning(true)}
            style={styles.greenBtnFull}
          >
            Start Bot
          </button>
          <button
            onClick={() => setRunning(false)}
            style={styles.redBtnFull}
          >
            Stop Bot
          </button>
          <p style={{ textAlign: "center" }}>
            Status:{" "}
            <span style={{ color: running ? "#22c55e" : "#ef4444" }}>
              {running ? "Running" : "Stopped"}
            </span>
          </p>
        </div>
      )}

      {/* Trade History */}
      <div style={styles.card}>
        <p style={styles.label}>TRADE HISTORY</p>
        {history.length === 0 ? (
          <p>No trades yet</p>
        ) : (
          history.map((h, i) => (
            <p key={i}>
              #{i + 1} {h.direction.toUpperCase()} - {h.result}
            </p>
          ))
        )}
      </div>
    </div>
  );
}

export default DerivBotUI;

// Styles
const styles = {
  container: {
    minHeight: "100vh",
    background: "#0b1220",
    color: "white",
    padding: "15px",
    fontFamily: "Arial",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },
  balance: { color: "#9ca3af" },
  card: {
    background: "#111827",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "15px",
  },
  label: {
    fontSize: "12px",
    color: "#9ca3af",
    marginBottom: "5px",
  },
  input: {
    flex: 1,
    padding: "8px",
    marginBottom: "10px",
    background: "#0b1220",
    border: "none",
    color: "white",
    borderRadius: "6px",
  },
  row: {
    display: "flex",
    gap: "10px",
    marginBottom: "10px",
    alignItems: "center",
  },
  rowBetween: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },
  radioLabel: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
  },
  smallBtn: {
    padding: "5px 10px",
    background: "#0b1220",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  greenBtn: {
    flex: 1,
    padding: "10px",
    background: "#22c55e",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  redBtn: {
    flex: 1,
    padding: "10px",
    background: "#ef4444",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  greenBtnFull: {
    width: "100%",
    padding: "10px",
    background: "#22c55e",
    border: "none",
    borderRadius: "6px",
    marginBottom: "10px",
    cursor: "pointer",
  },
  redBtnFull: {
    width: "100%",
    padding: "10px",
    background: "#ef4444",
    border: "none",
    borderRadius: "6px",
    marginBottom: "10px",
    cursor: "pointer",
  },
  momentumBox: {
    background: "#0b1220",
    padding: "10px",
    borderRadius: "6px",
    textAlign: "center",
    color: "#9ca3af",
  },
    
 greenTick: {
  flex: 1,
  background: "#22c55e",
  textAlign: "center",
  padding: "10px",
  borderRadius: "6px",
},

redTick: {
  flex: 1,
  background: "#ef4444",
  textAlign: "center",
  padding: "10px",
  borderRadius: "6px",
}
};