export default function Slide11OctogoneLogic() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#7c3aed", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          10 — OCTOGONE Logic
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          7-Step Inter-Market Analysis
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#7c3aed", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5vw" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.3vh" }}>

          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed", opacity: 0.5, flexShrink: 0, width: "1.5vw" }}>1</div>
            <div>
              <div className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "#e2e8f0", marginBottom: "0.3vh" }}>Local Belkhayate Analysis</div>
              <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Energy + Direction + Pivots analyzed per market</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed", opacity: 0.5, flexShrink: 0, width: "1.5vw" }}>2</div>
            <div>
              <div className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "#e2e8f0", marginBottom: "0.3vh" }}>Compress into 3 Vectors</div>
              <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>I1 = Directional Pressure · I2 = Momentum · I3 = Absorption</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed", opacity: 0.5, flexShrink: 0, width: "1.5vw" }}>3</div>
            <div>
              <div className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "#e2e8f0", marginBottom: "0.3vh" }}>Identify Macro Regime</div>
              <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>RISK_ON · RISK_OFF · INFLATION · LIQUIDITY · GROWTH · CHAOS</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed", opacity: 0.5, flexShrink: 0, width: "1.5vw" }}>4</div>
            <div>
              <div className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "#e2e8f0", marginBottom: "0.3vh" }}>Find the Market Leader</div>
              <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Asset with strongest I1 + I2 alignment sets the macro direction</div>
            </div>
          </div>

        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.3vh" }}>

          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed", opacity: 0.5, flexShrink: 0, width: "1.5vw" }}>5</div>
            <div>
              <div className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "#e2e8f0", marginBottom: "0.3vh" }}>Check Coherence</div>
              <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Count aligned vs. contradictory markets → confidence score</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed", opacity: 0.5, flexShrink: 0, width: "1.5vw" }}>6</div>
            <div>
              <div className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "#e2e8f0", marginBottom: "0.3vh" }}>Detect Lagging Tentacles</div>
              <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>Markets not yet following leader → entry opportunity</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.6vw", color: "#7c3aed", opacity: 0.5, flexShrink: 0, width: "1.5vw" }}>7</div>
            <div>
              <div className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "#e2e8f0", marginBottom: "0.3vh" }}>Final Trade Decision</div>
              <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b" }}>BUY · SELL · NO_TRADE with best asset, entry, stop, and TP</div>
            </div>
          </div>

          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.25)", borderRadius: "0.6vw", padding: "2vh 1.8vw", marginTop: "1vh" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", marginBottom: "0.8vh" }}>STRUCTURAL PAIRS</div>
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#94a3b8", lineHeight: 1.6 }}>ZN ↔ ES · DX ↔ GC · CL ↔ HG · BTC ↔ ES · 6J ↔ GC</div>
          </div>

        </div>
      </div>
    </div>
  );
}
