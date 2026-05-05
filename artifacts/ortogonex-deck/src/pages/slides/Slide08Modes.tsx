export default function Slide08Modes() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#1a5fff", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          07 — Analysis
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Analysis Modes
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#1a5fff", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3vw" }}>
        <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.3)", borderRadius: "0.8vw", padding: "3.5vh 2.5vw" }}>
          <div className="font-mono" style={{ fontSize: "1.1vw", color: "#1a5fff", letterSpacing: "0.15em", marginBottom: "1.5vh" }}>SOLO MODE</div>
          <div className="font-display font-bold" style={{ fontSize: "2.8vw", color: "#e2e8f0", marginBottom: "2vh" }}>Single Market</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
            <div style={{ display: "flex", gap: "1vw" }}>
              <div style={{ color: "#1a5fff", flexShrink: 0, fontSize: "1.5vw" }}>→</div>
              <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8" }}>Upload one TradingView screenshot</div>
            </div>
            <div style={{ display: "flex", gap: "1vw" }}>
              <div style={{ color: "#1a5fff", flexShrink: 0, fontSize: "1.5vw" }}>→</div>
              <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8" }}>6-step Belkhayate algorithm runs</div>
            </div>
            <div style={{ display: "flex", gap: "1vw" }}>
              <div style={{ color: "#1a5fff", flexShrink: 0, fontSize: "1.5vw" }}>→</div>
              <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8" }}>Returns BUY / SELL / WAIT / NO_SIGNAL</div>
            </div>
            <div style={{ display: "flex", gap: "1vw" }}>
              <div style={{ color: "#1a5fff", flexShrink: 0, fontSize: "1.5vw" }}>→</div>
              <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8" }}>Full trade plan: Entry / Stop / TP1 / TP2</div>
            </div>
          </div>
          <div style={{ marginTop: "2.5vh", padding: "1.2vh 1.5vw", background: "rgba(26,95,255,0.08)", borderRadius: "0.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#1a5fff" }}>REST: POST /api/analysis/analyze</div>
          </div>
        </div>

        <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.3)", borderRadius: "0.8vw", padding: "3.5vh 2.5vw" }}>
          <div className="font-mono" style={{ fontSize: "1.1vw", color: "#7c3aed", letterSpacing: "0.15em", marginBottom: "1.5vh" }}>OCTOGONE MODE</div>
          <div className="font-display font-bold" style={{ fontSize: "2.8vw", color: "#e2e8f0", marginBottom: "2vh" }}>8 Markets</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
            <div style={{ display: "flex", gap: "1vw" }}>
              <div style={{ color: "#7c3aed", flexShrink: 0, fontSize: "1.5vw" }}>→</div>
              <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8" }}>Upload two screenshots (4 markets each)</div>
            </div>
            <div style={{ display: "flex", gap: "1vw" }}>
              <div style={{ color: "#7c3aed", flexShrink: 0, fontSize: "1.5vw" }}>→</div>
              <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8" }}>7-step inter-market logic runs on all 8</div>
            </div>
            <div style={{ display: "flex", gap: "1vw" }}>
              <div style={{ color: "#7c3aed", flexShrink: 0, fontSize: "1.5vw" }}>→</div>
              <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8" }}>Macro regime + leading market identified</div>
            </div>
            <div style={{ display: "flex", gap: "1vw" }}>
              <div style={{ color: "#7c3aed", flexShrink: 0, fontSize: "1.5vw" }}>→</div>
              <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8" }}>Best trade asset with confidence score</div>
            </div>
          </div>
          <div style={{ marginTop: "2.5vh", padding: "1.2vh 1.5vw", background: "rgba(124,58,237,0.08)", borderRadius: "0.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#7c3aed" }}>REST: POST /api/analysis/octogone</div>
          </div>
        </div>
      </div>
    </div>
  );
}
