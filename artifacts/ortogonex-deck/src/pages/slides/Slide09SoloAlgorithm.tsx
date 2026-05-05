export default function Slide09SoloAlgorithm() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#1a5fff", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          08 — SOLO Mode
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          6-Step Decision Algorithm
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#1a5fff", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.8vw" }}>

        <div style={{ background: "#0d1e35", borderRadius: "0.6vw", padding: "2.2vh 1.8vw", borderTop: "2px solid #1a5fff" }}>
          <div className="font-mono font-bold" style={{ fontSize: "2vw", color: "#1a5fff", marginBottom: "0.8vh", opacity: 0.4 }}>01</div>
          <div className="font-display font-semibold" style={{ fontSize: "1.6vw", color: "#e2e8f0", marginBottom: "1vh" }}>Energy Filter</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", lineHeight: 1.6 }}>Is there visible acceleration or divergence in Belkhayate Energy? No → NO_SIGNAL, stop.</div>
        </div>

        <div style={{ background: "#0d1e35", borderRadius: "0.6vw", padding: "2.2vh 1.8vw", borderTop: "2px solid #10b981" }}>
          <div className="font-mono font-bold" style={{ fontSize: "2vw", color: "#10b981", marginBottom: "0.8vh", opacity: 0.4 }}>02</div>
          <div className="font-display font-semibold" style={{ fontSize: "1.6vw", color: "#e2e8f0", marginBottom: "1vh" }}>Direction</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", lineHeight: 1.6 }}>Are the Belkhayate Direction dots GREEN or RED? Sets allowed trade direction.</div>
        </div>

        <div style={{ background: "#0d1e35", borderRadius: "0.6vw", padding: "2.2vh 1.8vw", borderTop: "2px solid #7c3aed" }}>
          <div className="font-mono font-bold" style={{ fontSize: "2vw", color: "#7c3aed", marginBottom: "0.8vh", opacity: 0.4 }}>03</div>
          <div className="font-display font-semibold" style={{ fontSize: "1.6vw", color: "#e2e8f0", marginBottom: "1vh" }}>Level</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", lineHeight: 1.6 }}>Is price at or very close to a Belkhayate pivot? No → WAIT for price to reach a pivot.</div>
        </div>

        <div style={{ background: "#0d1e35", borderRadius: "0.6vw", padding: "2.2vh 1.8vw", borderTop: "2px solid #f59e0b" }}>
          <div className="font-mono font-bold" style={{ fontSize: "2vw", color: "#f59e0b", marginBottom: "0.8vh", opacity: 0.4 }}>04</div>
          <div className="font-display font-semibold" style={{ fontSize: "1.6vw", color: "#e2e8f0", marginBottom: "1vh" }}>Cross-Confirmation</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", lineHeight: 1.6 }}>Are all 3 conditions aligned? Partial alignment → WAIT. Full alignment → signal.</div>
        </div>

        <div style={{ background: "#0d1e35", borderRadius: "0.6vw", padding: "2.2vh 1.8vw", borderTop: "2px solid #ef4444" }}>
          <div className="font-mono font-bold" style={{ fontSize: "2vw", color: "#ef4444", marginBottom: "0.8vh", opacity: 0.4 }}>05</div>
          <div className="font-display font-semibold" style={{ fontSize: "1.6vw", color: "#e2e8f0", marginBottom: "1vh" }}>Trade Plan</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", lineHeight: 1.6 }}>Entry at current pivot. Stop = pivot beyond. TP1 = next pivot. TP2 = if energy strong.</div>
        </div>

        <div style={{ background: "#0d1e35", borderRadius: "0.6vw", padding: "2.2vh 1.8vw", borderTop: "2px solid #06b6d4" }}>
          <div className="font-mono font-bold" style={{ fontSize: "2vw", color: "#06b6d4", marginBottom: "0.8vh", opacity: 0.4 }}>06</div>
          <div className="font-display font-semibold" style={{ fontSize: "1.6vw", color: "#e2e8f0", marginBottom: "1vh" }}>Synthesis</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", lineHeight: 1.6 }}>Energy + Direction + Pivot → final BUY, SELL, WAIT, or NO_SIGNAL output.</div>
        </div>

      </div>
    </div>
  );
}
