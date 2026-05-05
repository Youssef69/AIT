export default function Slide03BelkhayateMethod() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: "35vw", height: "100vh", background: "linear-gradient(to left, rgba(26,95,255,0.04), transparent)" }} />

      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#1a5fff", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          02 — Foundation
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          The Belkhayate Method
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#1a5fff", marginBottom: "5vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2vw" }}>
        <div style={{ background: "#0d1e35", borderTop: "3px solid #1a5fff", borderRadius: "0.5vw", padding: "3vh 2vw" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#1a5fff", letterSpacing: "0.15em", marginBottom: "1.5vh" }}>INDICATOR 1</div>
          <div className="font-display font-bold" style={{ fontSize: "2.2vw", color: "#e2e8f0", marginBottom: "1.5vh" }}>Energy</div>
          <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.6 }}>Bottom histogram measuring buying and selling pressure with divergence detection</div>
        </div>
        <div style={{ background: "#0d1e35", borderTop: "3px solid #10b981", borderRadius: "0.5vw", padding: "3vh 2vw" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#10b981", letterSpacing: "0.15em", marginBottom: "1.5vh" }}>INDICATOR 2</div>
          <div className="font-display font-bold" style={{ fontSize: "2.2vw", color: "#e2e8f0", marginBottom: "1.5vh" }}>Direction</div>
          <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.6 }}>Channel bands around price with colored center dots indicating trend direction</div>
        </div>
        <div style={{ background: "#0d1e35", borderTop: "3px solid #7c3aed", borderRadius: "0.5vw", padding: "3vh 2vw" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", letterSpacing: "0.15em", marginBottom: "1.5vh" }}>INDICATOR 3</div>
          <div className="font-display font-bold" style={{ fontSize: "2.2vw", color: "#e2e8f0", marginBottom: "1.5vh" }}>Pivots</div>
          <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.6 }}>Seven harmonic horizontal levels DO→SI used for entries, targets, and stops</div>
        </div>
      </div>

      <div style={{ padding: "3.5vh 8vw 0" }}>
        <div style={{ borderLeft: "3px solid rgba(26,95,255,0.4)", paddingLeft: "2vw" }}>
          <div className="font-body" style={{ fontSize: "1.7vw", color: "#64748b", fontStyle: "italic" }}>
            A signal is only valid when all three indicators confirm simultaneously.
          </div>
        </div>
      </div>
    </div>
  );
}
