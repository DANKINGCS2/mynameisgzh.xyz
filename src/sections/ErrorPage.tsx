interface ErrorPageProps {
  onBack: () => void;
}

export default function ErrorPage({ onBack }: ErrorPageProps) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 200,
        padding: "2rem",
      }}
    >
      <div
        className="font-icelantic"
        style={{
          fontSize: "clamp(3rem, 10vw, 8rem)",
          color: "#ff4444",
          textTransform: "uppercase",
          textShadow: "0 0 40px rgba(255, 68, 68, 0.5)",
          lineHeight: 1.1,
          textAlign: "center",
        }}
      >
        ACCESS
        <br />
        DENIED
      </div>
      <p
        className="font-space-mono"
        style={{
          fontSize: "0.85rem",
          color: "rgba(255, 68, 68, 0.6)",
          marginTop: "2rem",
          letterSpacing: "0.1rem",
          textAlign: "center",
        }}
      >
        wrong passphrase. the gate remains sealed.
      </p>
      <button
        onClick={onBack}
        className="font-space-mono"
        style={{
          marginTop: "3rem",
          borderRadius: 100,
          border: "1px solid rgba(255, 68, 68, 0.4)",
          background: "transparent",
          color: "#ff4444",
          padding: "0.75rem 2.5rem",
          fontSize: "0.8rem",
          textTransform: "uppercase",
          letterSpacing: "0.1rem",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.background = "#ff4444";
          event.currentTarget.style.color = "#000000";
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.background = "transparent";
          event.currentTarget.style.color = "#ff4444";
        }}
      >
        back to origin
      </button>
    </div>
  );
}
