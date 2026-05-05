export default function Slide04Energy() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#1a5fff", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          03 — Indicator 1
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Belkhayate Energy
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#1a5fff", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3vw" }}>
        <div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.8vh" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "1.5vw" }}>
              <div style={{ width: "1.2vw", height: "1.2vw", background: "#94a3b8", borderRadius: "2px", marginTop: "0.3vh", flexShrink: 0 }} />
              <div>
                <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.3vh" }}>Gray bars — Buying energy</div>
                <div className="font-body" style={{ fontSize: "1.5vw", color: "#64748b" }}>Bullish pressure active in the market</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "1.5vw" }}>
              <div style={{ width: "1.2vw", height: "1.2vw", background: "#3b82f6", borderRadius: "2px", marginTop: "0.3vh", flexShrink: 0 }} />
              <div>
                <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.3vh" }}>Blue bars — Selling energy</div>
                <div className="font-body" style={{ fontSize: "1.5vw", color: "#64748b" }}>Bearish pressure active in the market</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "1.5vw" }}>
              <div style={{ width: "1.2vw", height: "0.3vw", background: "#64748b", borderRadius: "2px", marginTop: "0.7vh", flexShrink: 0 }} />
              <div>
                <div className="font-mono font-medium" style={{ fontSize: "1.3vw", color: "#e2e8f0", marginBottom: "0.3vh" }}>Flat / small bars — No energy</div>
                <div className="font-body" style={{ fontSize: "1.5vw", color: "#64748b" }}>No trade possible → NO_SIGNAL</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(16,185,129,0.25)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#10b981", letterSpacing: "0.1em", marginBottom: "0.8vh" }}>BULLISH DIVERGENCE</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>Price makes a lower low, but selling energy is less deep → fewer sellers → reversal up</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#ef4444", letterSpacing: "0.1em", marginBottom: "0.8vh" }}>BEARISH DIVERGENCE</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>Price makes a higher high, but buying energy is weaker → fewer buyers → reversal down</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(26,95,255,0.25)", borderRadius: "0.6vw", padding: "2vh 1.8vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#1a5fff", letterSpacing: "0.1em", marginBottom: "0.8vh" }}>ACCELERATION</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>Sudden growth in bars → strong directional signal in that bar's color</div>
          </div>
        </div>
      </div>
    </div>
  );
}
