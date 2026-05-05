const base = import.meta.env.BASE_URL;

export default function Slide01Title() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#070f1c" }}>
      <img
        src={`${base}hero-trading.png`}
        crossOrigin="anonymous"
        alt="Trading terminal"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.35 }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #070f1c 45%, rgba(7,15,28,0.5) 100%)" }}
      />
      <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "8vh 8vw" }}>
        <div
          className="font-mono uppercase tracking-widest"
          style={{ fontSize: "1.2vw", color: "#1a5fff", marginBottom: "2vh", letterSpacing: "0.25em" }}
        >
          Technical Architecture Overview
        </div>
        <div
          className="font-display font-bold leading-none tracking-tight"
          style={{ fontSize: "6.5vw", color: "#e2e8f0", textWrap: "balance", marginBottom: "1.5vh" }}
        >
          Ortogonex
        </div>
        <div
          className="font-display font-semibold leading-none tracking-tight"
          style={{ fontSize: "3.2vw", color: "#1a5fff", marginBottom: "3vh" }}
        >
          Belkhayate AI Trader
        </div>
        <div style={{ width: "8vw", height: "2px", background: "#1a5fff", marginBottom: "3vh" }} />
        <div
          className="font-body"
          style={{ fontSize: "1.6vw", color: "#94a3b8", maxWidth: "45vw", lineHeight: 1.6 }}
        >
          AI-powered chart analysis · Belkhayate 3-indicator method · SOLO + OCTOGONE modes
        </div>
      </div>
      <div
        className="absolute"
        style={{ top: "8vh", right: "8vw", width: "6vw", height: "6vw", border: "2px solid rgba(26,95,255,0.3)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <div className="font-mono font-bold" style={{ fontSize: "1.5vw", color: "#1a5fff" }}>OX</div>
      </div>
    </div>
  );
}
