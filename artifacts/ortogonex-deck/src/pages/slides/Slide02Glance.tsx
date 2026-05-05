export default function Slide02Glance() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#1a5fff", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          01 — Overview
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Project at a Glance
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#1a5fff", marginBottom: "5vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2vw" }}>
        <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.2)", borderRadius: "1vw", padding: "3.5vh 2.5vw" }}>
          <div className="font-display font-bold" style={{ fontSize: "5vw", color: "#1a5fff", lineHeight: 1 }}>3</div>
          <div className="font-mono" style={{ fontSize: "1.1vw", color: "#1a5fff", marginBottom: "1vh", letterSpacing: "0.1em" }}>PAGES</div>
          <div className="font-body" style={{ fontSize: "1.6vw", color: "#94a3b8", lineHeight: 1.5 }}>Live · History · Statistics</div>
        </div>
        <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.2)", borderRadius: "1vw", padding: "3.5vh 2.5vw" }}>
          <div className="font-display font-bold" style={{ fontSize: "5vw", color: "#10b981", lineHeight: 1 }}>2</div>
          <div className="font-mono" style={{ fontSize: "1.1vw", color: "#10b981", marginBottom: "1vh", letterSpacing: "0.1em" }}>MODES</div>
          <div className="font-body" style={{ fontSize: "1.6vw", color: "#94a3b8", lineHeight: 1.5 }}>SOLO · OCTOGONE (8 markets)</div>
        </div>
        <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.2)", borderRadius: "1vw", padding: "3.5vh 2.5vw" }}>
          <div className="font-display font-bold" style={{ fontSize: "5vw", color: "#7c3aed", lineHeight: 1 }}>1</div>
          <div className="font-mono" style={{ fontSize: "1.1vw", color: "#7c3aed", marginBottom: "1vh", letterSpacing: "0.1em" }}>AI MODEL</div>
          <div className="font-body" style={{ fontSize: "1.6vw", color: "#94a3b8", lineHeight: 1.5 }}>GPT-5.2 vision with chart analysis</div>
        </div>
      </div>

      <div style={{ padding: "3vh 8vw 0" }}>
        <div style={{ background: "rgba(26,95,255,0.06)", border: "1px solid rgba(26,95,255,0.15)", borderRadius: "0.8vw", padding: "2.5vh 2.5vw", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "1vw" }}>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.5vh" }}>FRONTEND</div>
            <div className="font-body font-medium" style={{ fontSize: "1.6vw", color: "#e2e8f0" }}>React + Vite</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.5vh" }}>BACKEND</div>
            <div className="font-body font-medium" style={{ fontSize: "1.6vw", color: "#e2e8f0" }}>Express 5 + Drizzle</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.5vh" }}>DATABASE</div>
            <div className="font-body font-medium" style={{ fontSize: "1.6vw", color: "#e2e8f0" }}>PostgreSQL</div>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.5vh" }}>LANGUAGE</div>
            <div className="font-body font-medium" style={{ fontSize: "1.6vw", color: "#e2e8f0" }}>TypeScript</div>
          </div>
        </div>
      </div>
    </div>
  );
}
