export default function Slide05Direction() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#10b981", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          04 — Indicator 2
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Belkhayate Direction
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#10b981", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "4vw" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.8vh" }}>
          <div style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: "0.6vw", padding: "2.5vh 2vw" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "1vh" }}>
              <div style={{ width: "1vw", height: "1vw", borderRadius: "50%", background: "#10b981" }} />
              <div className="font-mono font-medium" style={{ fontSize: "1.4vw", color: "#10b981" }}>Green dots — BULLISH</div>
            </div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>Only look for BUY setups. Do not trade short.</div>
          </div>
          <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "0.6vw", padding: "2.5vh 2vw" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "1vh" }}>
              <div style={{ width: "1vw", height: "1vw", borderRadius: "50%", background: "#ef4444" }} />
              <div className="font-mono font-medium" style={{ fontSize: "1.4vw", color: "#ef4444" }}>Red dots — BEARISH</div>
            </div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>Only look for SELL setups. Do not trade long.</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.8vh" }}>
          <div style={{ background: "#0d1e35", borderLeft: "3px solid #10b981", padding: "2vh 1.8vw", borderRadius: "0 0.6vw 0.6vw 0" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#10b981", marginBottom: "0.8vh" }}>SPRING EFFECT</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>Price returns to band without dot color change → bounce signal, not a reversal</div>
          </div>
          <div style={{ background: "#0d1e35", borderLeft: "3px solid #1a5fff", padding: "2vh 1.8vw", borderRadius: "0 0.6vw 0.6vw 0" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#1a5fff", marginBottom: "0.8vh" }}>REVERSAL</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>Green → Red: exit long, enter short. Red → Green: exit short, enter long.</div>
          </div>
          <div style={{ background: "#0d1e35", borderLeft: "3px solid #64748b", padding: "2vh 1.8vw", borderRadius: "0 0.6vw 0.6vw 0" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.8vh" }}>ABSOLUTE RULE</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>Never trade against the Belkhayate Direction indicator.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
