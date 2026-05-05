export default function Slide16Signals() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#1a5fff", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          15 — Output
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Signal Decision Output
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#1a5fff", marginBottom: "4.5vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "2vw" }}>

        <div style={{ background: "#0d1e35", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "0.8vw", padding: "3.5vh 1.8vw", textAlign: "center" }}>
          <div className="font-display font-bold" style={{ fontSize: "3.5vw", color: "#10b981", marginBottom: "1.5vh" }}>BUY</div>
          <div style={{ width: "3vw", height: "2px", background: "#10b981", margin: "0 auto 2vh" }} />
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8", lineHeight: 1.6 }}>Bullish energy + Green dots + At support pivot</div>
        </div>

        <div style={{ background: "#0d1e35", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "0.8vw", padding: "3.5vh 1.8vw", textAlign: "center" }}>
          <div className="font-display font-bold" style={{ fontSize: "3.5vw", color: "#ef4444", marginBottom: "1.5vh" }}>SELL</div>
          <div style={{ width: "3vw", height: "2px", background: "#ef4444", margin: "0 auto 2vh" }} />
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8", lineHeight: 1.6 }}>Bearish energy + Red dots + At resistance pivot</div>
        </div>

        <div style={{ background: "#0d1e35", border: "1px solid rgba(245,158,11,0.3)", borderRadius: "0.8vw", padding: "3.5vh 1.8vw", textAlign: "center" }}>
          <div className="font-display font-bold" style={{ fontSize: "3.5vw", color: "#f59e0b", marginBottom: "1.5vh" }}>WAIT</div>
          <div style={{ width: "3vw", height: "2px", background: "#f59e0b", margin: "0 auto 2vh" }} />
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8", lineHeight: 1.6 }}>Energy present but not all conditions aligned yet</div>
        </div>

        <div style={{ background: "#0d1e35", border: "1px solid rgba(100,116,139,0.3)", borderRadius: "0.8vw", padding: "3.5vh 1.8vw", textAlign: "center" }}>
          <div className="font-display font-bold" style={{ fontSize: "2.8vw", color: "#64748b", marginBottom: "1.5vh" }}>NO SIGNAL</div>
          <div style={{ width: "3vw", height: "2px", background: "#64748b", margin: "0 auto 2vh" }} />
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8", lineHeight: 1.6 }}>No energy present — never trade a flat histogram</div>
        </div>

      </div>

      <div style={{ padding: "3.5vh 8vw 0" }}>
        <div style={{ background: "rgba(26,95,255,0.06)", border: "1px solid rgba(26,95,255,0.12)", borderRadius: "0.6vw", padding: "2.5vh 2.5vw", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2vw" }}>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.4vh" }}>EACH SIGNAL INCLUDES</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>Entry · Stop Loss · TP1 · TP2</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.4vh" }}>ENERGY DETAIL</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>State · Intensity · Divergence</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.4vh" }}>PIVOT DETAIL</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>Nearest · Type · Next target</div>
          </div>
        </div>
      </div>
    </div>
  );
}
