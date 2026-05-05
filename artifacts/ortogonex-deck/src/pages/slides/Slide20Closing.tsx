const base = import.meta.env.BASE_URL;

export default function Slide20Closing() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <img
        src={`${base}hero-trading.png`}
        crossOrigin="anonymous"
        alt="Trading terminal"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.2 }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(225deg, rgba(26,95,255,0.12) 0%, #070f1c 60%)" }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ textAlign: "center" }}>
        <div
          style={{ width: "8vw", height: "8vw", border: "2px solid rgba(26,95,255,0.4)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "4vh" }}
        >
          <div className="font-mono font-bold" style={{ fontSize: "2.5vw", color: "#1a5fff" }}>OX</div>
        </div>
        <div
          className="font-display font-bold tracking-tight"
          style={{ fontSize: "5.5vw", color: "#e2e8f0", marginBottom: "2vh", textWrap: "balance" }}
        >
          Ortogonex
        </div>
        <div
          className="font-display font-semibold"
          style={{ fontSize: "2.2vw", color: "#1a5fff", marginBottom: "4vh" }}
        >
          Belkhayate AI Trader
        </div>
        <div style={{ width: "6vw", height: "1px", background: "rgba(26,95,255,0.4)", marginBottom: "4vh" }} />
        <div style={{ display: "flex", gap: "4vw" }}>
          <div style={{ textAlign: "center" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.5vh" }}>STACK</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8" }}>React · Express · PostgreSQL · GPT-5.2</div>
          </div>
          <div style={{ width: "1px", background: "rgba(255,255,255,0.1)" }} />
          <div style={{ textAlign: "center" }}>
            <div className="font-mono" style={{ fontSize: "1vw", color: "#64748b", marginBottom: "0.5vh" }}>METHOD</div>
            <div className="font-body" style={{ fontSize: "1.5vw", color: "#94a3b8" }}>Belkhayate 3-indicator · SOLO + OCTOGONE</div>
          </div>
        </div>
      </div>

      <div className="absolute" style={{ bottom: "6vh", left: 0, right: 0, textAlign: "center" }}>
        <div className="font-mono" style={{ fontSize: "1.1vw", color: "#64748b", letterSpacing: "0.15em" }}>
          Ortogonex — Belkhayate AI · Technical Overview
        </div>
      </div>
    </div>
  );
}
