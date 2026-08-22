interface PlaceholderPageProps {
  section: "about" | "works" | "emotions" | "contact";
  onBack: () => void;
}

const sectionMeta: Record<PlaceholderPageProps["section"], { title: string; subtitle: string }> = {
  about: { title: "关于我", subtitle: "ABOUT ME" },
  works: { title: "作品", subtitle: "WORKS" },
  emotions: { title: "情感", subtitle: "EMOTIONS" },
  contact: { title: "扩列", subtitle: "CONTACT" },
};

export default function PlaceholderPage({ section, onBack }: PlaceholderPageProps) {
  const meta = sectionMeta[section] || { title: "未知", subtitle: "UNKNOWN" };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "#000E1C",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 200,
        padding: "2rem",
      }}
    >
      <h1
        className="font-icelantic"
        style={{
          fontSize: "clamp(2.5rem, 7.5vw, 6rem)",
          color: "#FFFFFF",
          textTransform: "uppercase",
          lineHeight: 1.1,
          textAlign: "center",
          margin: 0,
        }}
      >
        {meta.title}
      </h1>
      <p
        className="font-space-mono"
        style={{
          fontSize: "0.8rem",
          color: "#CAE9F5",
          letterSpacing: "0.2rem",
          marginTop: "1rem",
        }}
      >
        {meta.subtitle}
      </p>
      <p
        className="font-space-mono"
        style={{
          fontSize: "0.85rem",
          color: "rgba(255,255,255,0.4)",
          marginTop: "2rem",
          textAlign: "center",
          maxWidth: 400,
          lineHeight: 1.6,
        }}
      >
        这个板块正在建设中...
        <br />
        评论区和内容即将上线。
      </p>
      <button
        onClick={onBack}
        className="font-space-mono"
        style={{
          marginTop: "3rem",
          borderRadius: 100,
          border: "1px solid #CAE9F5",
          background: "transparent",
          color: "#CAE9F5",
          padding: "0.75rem 2.5rem",
          fontSize: "0.8rem",
          textTransform: "uppercase",
          letterSpacing: "0.1rem",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.background = "#CAE9F5";
          event.currentTarget.style.color = "#000E1C";
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.background = "transparent";
          event.currentTarget.style.color = "#CAE9F5";
        }}
      >
        返回首页
      </button>
    </div>
  );
}
