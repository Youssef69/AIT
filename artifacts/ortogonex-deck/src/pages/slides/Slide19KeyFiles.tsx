export default function Slide19KeyFiles() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#06b6d4", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          18 — Reference
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Key Source Files
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#06b6d4", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2vw" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.3vh" }}>BACKEND</div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#06b6d4" }}>src/lib/belkhayatePrompt.ts</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>English SOLO system prompt + JSON schema</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#06b6d4" }}>src/lib/octogonePrompt.ts</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>English OCTOGONE 8-market prompt</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#06b6d4" }}>src/routes/analysis.ts</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>All REST route handlers</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#06b6d4" }}>src/lib/liveAnalysisWs.ts</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>SOLO WebSocket streaming handler</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#06b6d4" }}>src/lib/octogoneAnalysisWs.ts</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>OCTOGONE WebSocket streaming handler</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#06b6d4" }}>src/index.ts</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>HTTP server + WS upgrade routing</div>
          </div>

        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.3vh" }}>FRONTEND</div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#10b981" }}>src/pages/live.tsx</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>Live analysis UI — SOLO + OCTOGONE modes</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#10b981" }}>src/pages/history.tsx</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>Analysis history with search</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#10b981" }}>src/pages/stats.tsx</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>Statistics dashboard with Recharts</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#10b981" }}>src/components/signal-badge.tsx</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>BUY / SELL / WAIT / NO_SIGNAL badge</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#10b981" }}>src/components/analysis-result-card.tsx</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>Full analysis result display</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw" }}>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#10b981" }}>src/components/layout.tsx</div>
            <div className="font-body" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "0.3vh" }}>Sidebar navigation + dark shell</div>
          </div>

        </div>
      </div>
    </div>
  );
}
