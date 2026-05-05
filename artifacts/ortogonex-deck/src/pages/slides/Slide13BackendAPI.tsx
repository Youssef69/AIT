export default function Slide13BackendAPI() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#10b981", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          12 — Backend
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Backend API Routes
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#10b981", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3vw" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.5vh" }}>REST ENDPOINTS</div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw", display: "flex", alignItems: "center", gap: "1.2vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.1vw", color: "#10b981", width: "4vw", flexShrink: 0 }}>POST</div>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#e2e8f0", flex: 1 }}>/api/analysis/analyze</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>SOLO chart analysis (1 image)</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw", display: "flex", alignItems: "center", gap: "1.2vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.1vw", color: "#10b981", width: "4vw", flexShrink: 0 }}>POST</div>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#e2e8f0", flex: 1 }}>/api/analysis/octogone</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>OCTOGONE analysis (2 images)</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw", display: "flex", alignItems: "center", gap: "1.2vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.1vw", color: "#1a5fff", width: "4vw", flexShrink: 0 }}>GET</div>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#e2e8f0", flex: 1 }}>/api/analysis/history</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>List all past analyses</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw", display: "flex", alignItems: "center", gap: "1.2vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.1vw", color: "#1a5fff", width: "4vw", flexShrink: 0 }}>GET</div>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#e2e8f0", flex: 1 }}>/api/analysis/history/:id</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Single analysis record</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw", display: "flex", alignItems: "center", gap: "1.2vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.1vw", color: "#ef4444", width: "4vw", flexShrink: 0 }}>DEL</div>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#e2e8f0", flex: 1 }}>/api/analysis/history/:id</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Delete analysis record</div>
          </div>

          <div style={{ background: "#0d1e35", borderRadius: "0.5vw", padding: "1.2vh 1.5vw", display: "flex", alignItems: "center", gap: "1.2vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.1vw", color: "#1a5fff", width: "4vw", flexShrink: 0 }}>GET</div>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#e2e8f0", flex: 1 }}>/api/analysis/stats</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Signal statistics summary</div>
          </div>

        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.5vh" }}>WEBSOCKET ENDPOINTS</div>

          <div style={{ background: "#0d1e35", border: "1px solid rgba(16,185,129,0.2)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#10b981", marginBottom: "0.6vh" }}>WS /api/analysis/live</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>SOLO streaming — send single_frame, receive solo_signal events</div>
          </div>

          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#7c3aed", marginBottom: "0.6vh" }}>WS /api/analysis/octogone</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>OCTOGONE streaming — send dual_frame, receive octogone_signal events</div>
          </div>

          <div style={{ background: "#040d18", borderRadius: "0.6vw", padding: "2vh 1.8vw", border: "1px solid rgba(26,95,255,0.15)" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#1a5fff", marginBottom: "0.8vh" }}>ROUTING</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8", lineHeight: 1.5 }}>Global reverse proxy routes /api → Express 5. WS upgrades handled at http.Server level.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
