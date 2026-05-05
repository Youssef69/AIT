export default function Slide12AIEngine() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: "30vw", height: "100vh", background: "linear-gradient(to left, rgba(245,158,11,0.04), transparent)" }} />

      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#f59e0b", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          11 — AI Layer
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          AI Prompting Engine
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#f59e0b", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3vw" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.8vh" }}>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "0.6vw", padding: "2.2vh 2vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#f59e0b", marginBottom: "0.8vh" }}>MODEL</div>
            <div className="font-display font-bold" style={{ fontSize: "2.2vw", color: "#e2e8f0" }}>GPT-5.2</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginTop: "0.5vh" }}>Vision capability · high detail image analysis · max 8192 tokens</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "0.6vw", padding: "2.2vh 2vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#f59e0b", marginBottom: "0.8vh" }}>INTEGRATION</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>Replit AI Integrations proxy</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginTop: "0.5vh" }}>No API key management required</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.5vh" }}>PROMPT ARCHITECTURE</div>
          <div style={{ background: "#040d18", border: "1px solid rgba(245,158,11,0.15)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#f59e0b", marginBottom: "0.8vh" }}>SOLO SYSTEM PROMPT</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8", lineHeight: 1.6 }}>Indicator validation → 6-step algorithm → JSON schema enforcement → English output only</div>
          </div>
          <div style={{ background: "#040d18", border: "1px solid rgba(124,58,237,0.15)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", marginBottom: "0.8vh" }}>OCTOGONE SYSTEM PROMPT</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8", lineHeight: 1.6 }}>Per-market analysis → I1/I2/I3 compression → regime detection → 7-step inter-market logic</div>
          </div>
          <div style={{ background: "#040d18", border: "1px solid rgba(26,95,255,0.15)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#1a5fff", marginBottom: "0.8vh" }}>VALIDATION</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8", lineHeight: 1.6 }}>Pre-check: all 3 indicators must be present or AI returns INDICATORS_MISSING</div>
          </div>
        </div>
      </div>
    </div>
  );
}
