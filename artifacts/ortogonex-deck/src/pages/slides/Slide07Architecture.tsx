export default function Slide07Architecture() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#1a5fff", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          06 — Infrastructure
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          System Architecture
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#1a5fff", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "1.8vw" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#1a5fff", letterSpacing: "0.12em", marginBottom: "0.5vh" }}>FRONTEND</div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.25)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>React + Vite</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Port 20412 / path /</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.2)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>Tailwind CSS</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Dark terminal theme</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.2)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>React Query</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Generated Orval hooks</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#10b981", letterSpacing: "0.12em", marginBottom: "0.5vh" }}>BACKEND</div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(16,185,129,0.25)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>Express 5</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Port 8080 / path /api</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(16,185,129,0.2)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>Drizzle ORM</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Type-safe queries</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(16,185,129,0.2)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>WebSocket</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Live + Octogone WS</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", letterSpacing: "0.12em", marginBottom: "0.5vh" }}>DATA</div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.25)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>PostgreSQL</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Replit managed DB</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>OpenAPI spec</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Orval codegen</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>Zod schemas</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Runtime validation</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#f59e0b", letterSpacing: "0.12em", marginBottom: "0.5vh" }}>AI</div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(245,158,11,0.25)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>GPT-5.2</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Vision model</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>Replit AI proxy</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Managed API key</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "0.6vw", padding: "1.8vh 1.5vw" }}>
            <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.5vh" }}>JSON output</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Structured signals</div>
          </div>
        </div>
      </div>
    </div>
  );
}
