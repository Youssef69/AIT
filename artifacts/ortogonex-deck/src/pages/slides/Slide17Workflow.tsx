export default function Slide17Workflow() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#1a5fff", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          16 — End-to-End
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Full Request Workflow
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#1a5fff", marginBottom: "4.5vh" }} />
      </div>

      <div style={{ padding: "0 8vw" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "0" }}>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
            <div style={{ position: "absolute", top: "2.2vh", left: "50%", width: "100%", height: "2px", background: "rgba(255,255,255,0.06)", zIndex: 0 }} />
            <div style={{ width: "4.5vh", height: "4.5vh", borderRadius: "50%", background: "#1a5fff", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, marginBottom: "1.5vh", flexShrink: 0 }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.3vw", color: "#070f1c" }}>1</div>
            </div>
            <div className="font-body font-medium" style={{ fontSize: "1.4vw", color: "#e2e8f0", textAlign: "center", lineHeight: 1.3, marginBottom: "0.6vh" }}>User uploads screenshot</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b", textAlign: "center", lineHeight: 1.4 }}>PNG / JPG via drag-drop or file picker</div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
            <div style={{ position: "absolute", top: "2.2vh", left: "50%", width: "100%", height: "2px", background: "rgba(255,255,255,0.06)", zIndex: 0 }} />
            <div style={{ width: "4.5vh", height: "4.5vh", borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, marginBottom: "1.5vh", flexShrink: 0 }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.3vw", color: "#070f1c" }}>2</div>
            </div>
            <div className="font-body font-medium" style={{ fontSize: "1.4vw", color: "#e2e8f0", textAlign: "center", lineHeight: 1.3, marginBottom: "0.6vh" }}>Frontend sends request</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b", textAlign: "center", lineHeight: 1.4 }}>POST /api/analysis/analyze with base64 image</div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
            <div style={{ position: "absolute", top: "2.2vh", left: "50%", width: "100%", height: "2px", background: "rgba(255,255,255,0.06)", zIndex: 0 }} />
            <div style={{ width: "4.5vh", height: "4.5vh", borderRadius: "50%", background: "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, marginBottom: "1.5vh", flexShrink: 0 }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.3vw", color: "#070f1c" }}>3</div>
            </div>
            <div className="font-body font-medium" style={{ fontSize: "1.4vw", color: "#e2e8f0", textAlign: "center", lineHeight: 1.3, marginBottom: "0.6vh" }}>Express validates body</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b", textAlign: "center", lineHeight: 1.4 }}>Zod schema parses request payload</div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
            <div style={{ position: "absolute", top: "2.2vh", left: "50%", width: "100%", height: "2px", background: "rgba(255,255,255,0.06)", zIndex: 0 }} />
            <div style={{ width: "4.5vh", height: "4.5vh", borderRadius: "50%", background: "#f59e0b", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, marginBottom: "1.5vh", flexShrink: 0 }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.3vw", color: "#070f1c" }}>4</div>
            </div>
            <div className="font-body font-medium" style={{ fontSize: "1.4vw", color: "#e2e8f0", textAlign: "center", lineHeight: 1.3, marginBottom: "0.6vh" }}>GPT-5.2 receives chart</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b", textAlign: "center", lineHeight: 1.4 }}>System prompt + image + text sent to vision API</div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
            <div style={{ position: "absolute", top: "2.2vh", left: "50%", width: "100%", height: "2px", background: "rgba(255,255,255,0.06)", zIndex: 0 }} />
            <div style={{ width: "4.5vh", height: "4.5vh", borderRadius: "50%", background: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, marginBottom: "1.5vh", flexShrink: 0 }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.3vw", color: "#070f1c" }}>5</div>
            </div>
            <div className="font-body font-medium" style={{ fontSize: "1.4vw", color: "#e2e8f0", textAlign: "center", lineHeight: 1.3, marginBottom: "0.6vh" }}>AI returns JSON signal</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b", textAlign: "center", lineHeight: 1.4 }}>Parsed and validated → stored in PostgreSQL</div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
            <div style={{ width: "4.5vh", height: "4.5vh", borderRadius: "50%", background: "#06b6d4", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, marginBottom: "1.5vh", flexShrink: 0 }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.3vw", color: "#070f1c" }}>6</div>
            </div>
            <div className="font-body font-medium" style={{ fontSize: "1.4vw", color: "#e2e8f0", textAlign: "center", lineHeight: 1.3, marginBottom: "0.6vh" }}>Response to client</div>
            <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b", textAlign: "center", lineHeight: 1.4 }}>Signal card rendered · History updated</div>
          </div>

        </div>

        <div style={{ marginTop: "5vh", background: "rgba(26,95,255,0.06)", border: "1px solid rgba(26,95,255,0.12)", borderRadius: "0.6vw", padding: "2.5vh 2.5vw", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2vw" }}>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.4vh" }}>CODEGEN PIPELINE</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>OpenAPI → Orval → Zod + React Query</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.4vh" }}>PROXY LAYER</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>Replit reverse proxy on port 80</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.4vh" }}>MONOREPO</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>pnpm workspaces · shared libs</div>
          </div>
        </div>
      </div>
    </div>
  );
}
