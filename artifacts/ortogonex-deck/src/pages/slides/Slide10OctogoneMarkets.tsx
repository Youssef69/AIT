const base = import.meta.env.BASE_URL;

export default function Slide10OctogoneMarkets() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <img
        src={`${base}octogone-bg.png`}
        crossOrigin="anonymous"
        alt="Octogone background"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.08 }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #070f1c 15%, transparent 50%, #070f1c 85%)" }} />

      <div className="relative" style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#7c3aed", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          09 — OCTOGONE Mode
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          8 Correlated Markets
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#7c3aed", marginBottom: "4vh" }} />
      </div>

      <div className="relative" style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3vw" }}>

        <div>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", letterSpacing: "0.15em", marginBottom: "1.5vh" }}>SCREEN A — 4 MARKETS</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1vw" }}>

            <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "1.5vh 1.3vw" }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed" }}>DX</div>
              <div className="font-body font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0" }}>Dollar Index</div>
              <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Safe haven / risk gauge</div>
            </div>

            <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "1.5vh 1.3vw" }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed" }}>BTC</div>
              <div className="font-body font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0" }}>Bitcoin</div>
              <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Risk appetite / liquidity</div>
            </div>

            <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "1.5vh 1.3vw" }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed" }}>ZN</div>
              <div className="font-body font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0" }}>10Y T-Bonds</div>
              <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Rate sentiment</div>
            </div>

            <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "0.6vw", padding: "1.5vh 1.3vw" }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed" }}>6J</div>
              <div className="font-body font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0" }}>Japanese Yen</div>
              <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Safe haven flows</div>
            </div>

          </div>
        </div>

        <div>
          <div className="font-mono" style={{ fontSize: "1vw", color: "#1a5fff", letterSpacing: "0.15em", marginBottom: "1.5vh" }}>SCREEN B — 4 MARKETS</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1vw" }}>

            <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.2)", borderRadius: "0.6vw", padding: "1.5vh 1.3vw" }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#1a5fff" }}>ES</div>
              <div className="font-body font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0" }}>S&amp;P 500</div>
              <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Equity risk appetite</div>
            </div>

            <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.2)", borderRadius: "0.6vw", padding: "1.5vh 1.3vw" }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#1a5fff" }}>CL</div>
              <div className="font-body font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0" }}>Crude Oil</div>
              <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Global economic cycle</div>
            </div>

            <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.2)", borderRadius: "0.6vw", padding: "1.5vh 1.3vw" }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#1a5fff" }}>GC</div>
              <div className="font-body font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0" }}>Gold</div>
              <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Dollar hedge / inflation</div>
            </div>

            <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.2)", borderRadius: "0.6vw", padding: "1.5vh 1.3vw" }}>
              <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#1a5fff" }}>HG</div>
              <div className="font-body font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0" }}>Copper</div>
              <div className="font-body" style={{ fontSize: "1.2vw", color: "#64748b" }}>Industrial demand</div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
