export default function Slide06Pivots() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <div style={{ padding: "7vh 8vw 0" }}>
        <div className="font-mono uppercase tracking-widest" style={{ fontSize: "1.1vw", color: "#7c3aed", marginBottom: "1.2vh", letterSpacing: "0.2em" }}>
          05 — Indicator 3
        </div>
        <div className="font-display font-bold" style={{ fontSize: "4vw", color: "#e2e8f0", marginBottom: "0.8vh" }}>
          Belkhayate Pivots
        </div>
        <div style={{ width: "5vw", height: "2px", background: "#7c3aed", marginBottom: "4vh" }} />
      </div>

      <div style={{ padding: "0 8vw", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "4vw", alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>

          <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.4vw", color: "#ef4444", width: "3vw", flexShrink: 0 }}>SI</div>
            <div style={{ flex: 1, height: "1px", background: "#ef4444", opacity: 0.4 }} />
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", width: "14vw", textAlign: "right" }}>Extreme resistance</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.4vw", color: "#f97316", width: "3vw", flexShrink: 0 }}>LA</div>
            <div style={{ flex: 1, height: "1px", background: "#f97316", opacity: 0.4 }} />
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", width: "14vw", textAlign: "right" }}>Strong resistance</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.4vw", color: "#eab308", width: "3vw", flexShrink: 0 }}>SOL</div>
            <div style={{ flex: 1, height: "1px", background: "#eab308", opacity: 0.4 }} />
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", width: "14vw", textAlign: "right" }}>Moderate resistance</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.4vw", color: "#94a3b8", width: "3vw", flexShrink: 0 }}>FA</div>
            <div style={{ flex: 1, height: "1px", background: "#94a3b8", opacity: 0.4 }} />
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", width: "14vw", textAlign: "right" }}>Central pivot</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.4vw", color: "#22d3ee", width: "3vw", flexShrink: 0 }}>MI</div>
            <div style={{ flex: 1, height: "1px", background: "#22d3ee", opacity: 0.4 }} />
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", width: "14vw", textAlign: "right" }}>Moderate support</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.4vw", color: "#10b981", width: "3vw", flexShrink: 0 }}>RE</div>
            <div style={{ flex: 1, height: "1px", background: "#10b981", opacity: 0.4 }} />
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", width: "14vw", textAlign: "right" }}>Strong support</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
            <div className="font-mono font-bold" style={{ fontSize: "1.4vw", color: "#10b981", width: "3vw", flexShrink: 0 }}>DO</div>
            <div style={{ flex: 1, height: "1px", background: "#10b981", opacity: 0.4 }} />
            <div className="font-body" style={{ fontSize: "1.4vw", color: "#64748b", width: "14vw", textAlign: "right" }}>Extreme support</div>
          </div>

        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.8vh" }}>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.25)", borderRadius: "0.6vw", padding: "2.2vh 2vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", letterSpacing: "0.1em", marginBottom: "0.8vh" }}>ENTRY RULE</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>BUY at DO / RE / MI (supports). SELL at SOL / LA / SI (resistances).</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.25)", borderRadius: "0.6vw", padding: "2.2vh 2vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", letterSpacing: "0.1em", marginBottom: "0.8vh" }}>TAKE PROFIT RULE</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>TP1 = next pivot in trade direction. TP2 = pivot after that when energy is strong.</div>
          </div>
          <div style={{ background: "#0d1e35", border: "1px solid rgba(124,58,237,0.25)", borderRadius: "0.6vw", padding: "2.2vh 2vw" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#7c3aed", letterSpacing: "0.1em", marginBottom: "0.8vh" }}>BREAKOUT RULE</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5 }}>FA broken upward becomes support. FA broken downward becomes resistance.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
