export default function Slide14Database() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#7c3aed", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          13 — Data Layer
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Database Schema
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#7c3aed", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "3vw" }}>
        <div>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "1.2vh" }}>TABLE: analyses</div>
          <div style={{ background: "#040d18", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "2vh 2vw" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5vh 2vw" }}>

              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>id</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>serial PK</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>signal</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text NOT NULL</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>asset</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>timeframe</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>synthesis</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text NOT NULL</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>raw_analysis</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text NOT NULL</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>energy_state</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text NOT NULL</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>direction_trend</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text NOT NULL</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>nearest_pivot</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text NOT NULL</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>entry</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>stop_loss</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>tp1 / tp2</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>mode</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>session_id</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>text</div>
              </div>
              <div style={{ display: "flex", gap: "0.8vw", alignItems: "baseline", padding: "0.3vh 0" }}>
                <div className="font-mono font-medium" style={{ fontSize: "1.2vw", color: "#e2e8f0", flexShrink: 0 }}>created_at</div>
                <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b" }}>timestamp</div>
              </div>

            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", marginBottom: "0.8vh" }}>ORM</div>
            <div className="font-body font-medium" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>Drizzle ORM</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginTop: "0.5vh" }}>Type-safe · drizzle-zod schemas · push migrations</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", marginBottom: "0.8vh" }}>SIGNALS STORED</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#10b981" }}>BUY</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#ef4444" }}>SELL</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#f59e0b" }}>WAIT</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#64748b" }}>NO_SIGNAL / NO_TRADE</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", marginBottom: "0.8vh" }}>MODE TRACKING</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8" }}>SOLO · OCTOGONE with session_id to group 8-market runs</div>
          </div>
        </div>
      </div>
    </div>
  );
}
