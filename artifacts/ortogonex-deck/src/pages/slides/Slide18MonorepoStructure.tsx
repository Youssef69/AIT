export default function Slide18MonorepoStructure() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#f59e0b", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          17 — Codebase
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Monorepo Structure
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#f59e0b", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3vw" }}>
        <div>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "1.2vh" }}>WORKSPACE PACKAGES</div>
          <div style={{ background: "#040d18", borderRadius: "0.6vw", padding: "2.2vh 2vw" }}>
            <div className="font-mono" style={{ fontSize: "1.3vw", color: "#64748b", marginBottom: "1vh" }}>artifacts/</div>
            <div style={{ paddingLeft: "1.5vw" }}>
              <div className="font-mono" style={{ fontSize: "1.3vw", color: "#1a5fff", marginBottom: "0.3vh" }}>api-server/</div>
              <div className="font-mono" style={{ fontSize: "1.2vw", color: "#64748b", paddingLeft: "1.5vw", marginBottom: "0.6vh" }}>Express 5 · Drizzle · WS handlers</div>
              <div className="font-mono" style={{ fontSize: "1.3vw", color: "#10b981", marginBottom: "0.3vh" }}>belkhayate-trader/</div>
              <div className="font-mono" style={{ fontSize: "1.2vw", color: "#64748b", paddingLeft: "1.5vw" }}>React + Vite · Tailwind · pages</div>
            </div>
            <div className="font-mono" style={{ fontSize: "1.3vw", color: "#64748b", marginTop: "1vh", marginBottom: "1vh" }}>lib/</div>
            <div style={{ paddingLeft: "1.5vw" }}>
              <div className="font-mono" style={{ fontSize: "1.3vw", color: "#7c3aed", marginBottom: "0.3vh" }}>api-spec/</div>
              <div className="font-mono" style={{ fontSize: "1.2vw", color: "#64748b", paddingLeft: "1.5vw", marginBottom: "0.6vh" }}>openapi.yaml · orval.config.ts</div>
              <div className="font-mono" style={{ fontSize: "1.3vw", color: "#7c3aed", marginBottom: "0.3vh" }}>api-zod/</div>
              <div className="font-mono" style={{ fontSize: "1.2vw", color: "#64748b", paddingLeft: "1.5vw", marginBottom: "0.6vh" }}>Generated Zod schemas</div>
              <div className="font-mono" style={{ fontSize: "1.3vw", color: "#7c3aed", marginBottom: "0.3vh" }}>api-client-react/</div>
              <div className="font-mono" style={{ fontSize: "1.2vw", color: "#64748b", paddingLeft: "1.5vw", marginBottom: "0.6vh" }}>Generated React Query hooks</div>
              <div className="font-mono" style={{ fontSize: "1.3vw", color: "#7c3aed", marginBottom: "0.3vh" }}>db/</div>
              <div className="font-mono" style={{ fontSize: "1.2vw", color: "#64748b", paddingLeft: "1.5vw" }}>Drizzle schema · migrations</div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#f59e0b", marginBottom: "0.8vh" }}>PACKAGE MANAGER</div>
            <div className="font-body font-medium" style={{ fontSize: "1.5vw", color: "#e2e8f0" }}>pnpm workspaces</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", marginTop: "0.5vh" }}>Catalog-pinned dependencies · shared devDeps at root</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#f59e0b", marginBottom: "0.8vh" }}>TYPE SAFETY</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8", lineHeight: 1.5 }}>TypeScript strict mode · composite lib builds · leaf app noEmit checks</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#f59e0b", marginBottom: "0.8vh" }}>KEY COMMANDS</div>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#94a3b8", lineHeight: 1.7 }}>pnpm --filter @workspace/api-spec run codegen</div>
            <div className="font-mono" style={{ fontSize: "1.2vw", color: "#94a3b8" }}>pnpm --filter @workspace/db run push</div>
          </div>
        </div>
      </div>
    </div>
  );
}
