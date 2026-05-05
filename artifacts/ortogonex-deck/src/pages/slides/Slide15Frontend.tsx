export default function Slide15Frontend() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#1a5fff", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          14 — Frontend
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Frontend Pages
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#1a5fff", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2.5vw" }}>

        <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.25)", borderRadius: "0.8vw", padding: "3vh 2vw" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "1.5vh" }}>
            <div style={{ width: "1.5vw", height: "1.5vw", border: "2px solid #1a5fff", borderRadius: "4px" }} />
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#1a5fff" }}>LIVE</div>
            <div style={{ marginLeft: "auto", fontSize: "1vw", fontFamily: "DM Mono, monospace", background: "rgba(239,68,68,0.2)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "4px", padding: "0.2vh 0.5vw" }}>LIVE</div>
          </div>
          <div className="font-display font-bold" style={{ fontSize: "2vw", color: "#e2e8f0", marginBottom: "1.5vh" }}>Live Analysis</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginBottom: "0.6vh" }}>Mode toggle: SOLO / OCTOGONE</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginBottom: "0.6vh" }}>Drag-and-drop image upload</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginBottom: "0.6vh" }}>Analysis result card with indicator breakdowns</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Trade plan: Entry / Stop / TP1 / TP2</div>
        </div>

        <div style={{ background: "#0d1e35", border: "1px solid rgba(16,185,129,0.25)", borderRadius: "0.8vw", padding: "3vh 2vw" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "1.5vh" }}>
            <div style={{ width: "1.5vw", height: "1.5vw", borderRadius: "50%", border: "2px solid #10b981" }} />
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#10b981" }}>HISTORY</div>
          </div>
          <div className="font-display font-bold" style={{ fontSize: "2vw", color: "#e2e8f0", marginBottom: "1.5vh" }}>Analysis History</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginBottom: "0.6vh" }}>Searchable list of all analyses</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginBottom: "0.6vh" }}>Filter by signal, asset, or mode</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginBottom: "0.6vh" }}>Expandable rows with full detail</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Delete with one click</div>
        </div>

        <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.25)", borderRadius: "0.8vw", padding: "3vh 2vw" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "1.5vh" }}>
            <div style={{ width: "1.5vw", height: "1.5vw", border: "2px solid #7c3aed", transform: "rotate(45deg)" }} />
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#7c3aed" }}>STATISTICS</div>
          </div>
          <div className="font-display font-bold" style={{ fontSize: "2vw", color: "#e2e8f0", marginBottom: "1.5vh" }}>Statistics</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginBottom: "0.6vh" }}>Signal distribution pie chart</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginBottom: "0.6vh" }}>SOLO vs OCTOGONE bar chart</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginBottom: "0.6vh" }}>BUY / SELL / WAIT ratio bars</div>
          <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Today's analysis count</div>
        </div>

      </div>

      <div style={{ padding: "3vh 8vw 0" }}>
        <div style={{ background: "rgba(26,95,255,0.06)", border: "1px solid rgba(26,95,255,0.12)", borderRadius: "0.6vw", padding: "2vh 2.5vw", display: "flex", gap: "4vw" }}>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.4vh" }}>STATE</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>React Query (generated hooks)</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.4vh" }}>ROUTING</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>Wouter (lightweight)</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.4vh" }}>COMPONENTS</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>shadcn/ui + Recharts</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.4vh" }}>THEME</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>Dark terminal, navy #070f1c</div>
          </div>
        </div>
      </div>
    </div>
  );
}
