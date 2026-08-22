import { type ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { GateTarget } from "../App";

type ModuleId = Exclude<GateTarget, "zodiac">;

interface HomePageProps {
  loaded: boolean;
  onSectionClick: (section: ModuleId) => void;
  onZodiacClick: () => void;
  unlocked: boolean;
}

const sectionItems: { label: string; sub: string; id: ModuleId }[] = [
  { label: "关于我", sub: "ABOUT ME", id: "about" },
  { label: "属性", sub: "FANS", id: "fans" },
  { label: "作品", sub: "WORKS", id: "works" },
  { label: "情感", sub: "EMOTIONS", id: "emotions" },
  { label: "扩列", sub: "CONTACT", id: "contact" },
];

const navIcons: ReactNode[] = [
  (
    <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%" }}>
      <polygon
        points="40,4 72,22 72,58 40,76 8,58 8,22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle
        cx="40"
        cy="40"
        r="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.5"
      />
      <circle
        cx="40"
        cy="40"
        r="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.3"
      />
    </svg>
  ),
  (
    <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%" }}>
      <polygon
        points="40,8 72,40 40,72 8,40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <line x1="40" y1="24" x2="40" y2="56" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
      <line x1="24" y1="40" x2="56" y2="40" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
      <circle
        cx="40"
        cy="40"
        r="8"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.3"
      />
    </svg>
  ),
  (
    <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%" }}>
      <polygon
        points="40,8 68,64 12,64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle
        cx="40"
        cy="38"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.4"
      />
      <circle cx="40" cy="38" r="4" fill="currentColor" opacity="0.2" />
    </svg>
  ),
  (
    <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%" }}>
      <path d="M8,40 Q20,20 40,40 Q60,60 72,40" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M8,40 Q20,60 40,40 Q60,20 72,40" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <circle cx="40" cy="40" r="16" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
    </svg>
  ),
  (
    <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%" }}>
      <circle cx="25" cy="25" r="6" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="55" cy="25" r="6" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="40" cy="55" r="6" fill="none" stroke="currentColor" strokeWidth="1" />
      <line x1="25" y1="25" x2="55" y2="25" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <line x1="25" y1="25" x2="40" y2="55" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <line x1="55" y1="25" x2="40" y2="55" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <circle cx="40" cy="35" r="3" fill="currentColor" opacity="0.3" />
    </svg>
  ),
];

function useStats() {
  const [time, setTime] = useState("");
  const [fps, setFps] = useState(0);
  const [latency, setLatency] = useState(0);
  const frames = useRef(0);
  const fpsTimer = useRef(performance.now());
  const pingTimer = useRef(performance.now());

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const now = performance.now();
      frames.current += 1;
      if (now - fpsTimer.current >= 500) {
        setFps(Math.round(frames.current / ((now - fpsTimer.current) / 1000)));
        frames.current = 0;
        fpsTimer.current = now;
      }
      if (now - pingTimer.current >= 2000) {
        setLatency(Math.round(15 + Math.random() * 25));
        pingTimer.current = now;
      }
      const date = new Date();
      setTime(
        `${String(date.getHours()).padStart(2, "0")}:${String(
          date.getMinutes(),
        ).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`,
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return { time, fps, latency };
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
      <span
        style={{
          fontSize: "0.6rem",
          color: "rgba(202, 233, 245, 0.5)",
          letterSpacing: "0.1rem",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: "0.75rem",
          color: "#CAE9F5",
          letterSpacing: "0.05rem",
          fontVariantNumeric: "tabular-nums",
          minWidth: 60,
          textAlign: "right",
        }}
      >
        {value}
      </span>
    </div>
  );
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.3 - 0.05,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.3 + 0.05,
    }));

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.y < -5) {
          particle.y = height + 5;
          particle.x = Math.random() * width;
        }
        if (particle.x < -5) particle.x = width + 5;
        if (particle.x > width + 5) particle.x = -5;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(202, 233, 245, ${particle.alpha})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 120) {
            ctx.strokeStyle = `rgba(202, 233, 245, ${(1 - distance / 120) * 0.05})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none" }}
    />
  );
}

export default function HomePage({
  loaded,
  onSectionClick,
  onZodiacClick,
  unlocked,
}: HomePageProps) {
  const navRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { time, fps, latency } = useStats();

  useEffect(() => {
    if (!loaded) return;
    navRefs.current.forEach((button, index) => {
      if (button) {
        gsap.to(button, {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.3 + index * 0.12,
        });
      }
    });
  }, [loaded]);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        backgroundColor: "#000000",
      }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          objectFit: "cover",
          zIndex: 0,
        }}
      >
        <source src="/video/vortex.mp4" type="video/mp4" />
      </video>
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.5) 100%)",
          zIndex: 1,
        }}
      />
      <ParticleCanvas />
      <button
        onClick={onZodiacClick}
        style={{
          position: "fixed",
          top: "clamp(1rem, 2vh, 2rem)",
          left: "clamp(1rem, 3vw, 4rem)",
          zIndex: 50,
          width: 44,
          height: 44,
          background: "transparent",
          border: "1px solid rgba(202, 233, 245, 0.3)",
          borderRadius: "50%",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "rgba(202, 233, 245, 0.5)",
          transition: "all 0.4s ease",
          padding: 8,
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.borderColor = "#CAE9F5";
          event.currentTarget.style.boxShadow = "0 0 20px rgba(202, 233, 245, 0.3)";
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.borderColor = "rgba(202, 233, 245, 0.3)";
          event.currentTarget.style.boxShadow = "none";
        }}
      >
        <img
          src="/images/libra.png"
          alt="Libra"
          style={{ width: "100%", height: "100%" }}
        />
      </button>
      <div
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
          padding: "0 clamp(1rem, 3vw, 4rem)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "clamp(1.5rem, 4vw, 4rem)",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {sectionItems.map((item, index) => (
            <button
              key={item.id}
              ref={(el) => {
                navRefs.current[index] = el;
              }}
              onClick={() => onSectionClick(item.id)}
              style={{
                position: "relative",
                width: "clamp(90px, 11vw, 130px)",
                height: "clamp(110px, 16vw, 170px)",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                opacity: 0,
                transform: "scale(0.8)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.6rem",
                color: "rgba(202, 233, 245, 0.95)",
                filter: "drop-shadow(0 0 4px rgba(202, 233, 245, 0.4))",
                transition:
                  "color 0.4s ease, filter 0.4s ease, transform 0.4s ease",
                padding: 0,
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.color = "#CAE9F5";
                event.currentTarget.style.filter =
                  "drop-shadow(0 0 16px rgba(202, 233, 245, 0.6))";
                event.currentTarget.style.transform = "scale(1.1) translateY(-6px)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.color = "rgba(202, 233, 245, 0.95)";
                event.currentTarget.style.filter =
                  "drop-shadow(0 0 4px rgba(202, 233, 245, 0.4))";
                event.currentTarget.style.filter = "none";
                event.currentTarget.style.transform = "scale(1) translateY(0)";
              }}
            >
              <div style={{ width: "55%", height: "40%", position: "relative" }}>
                {navIcons[index]}
              </div>
              <span
                className="font-space-mono"
                style={{
                  fontSize: "clamp(0.85rem, 1.2vw, 1.1rem)",
                  textTransform: "uppercase",
                  letterSpacing: "0.12rem",
                  fontWeight: 700,
                }}
              >
                {item.label}
              </span>
              <span
                className="font-space-mono"
                style={{
                  fontSize: "0.55rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.18rem",
                  opacity: 0.5,
                }}
              >
                {item.sub}
              </span>
              {unlocked && (
                <span
                  style={{
                    position: "absolute",
                    top: -4,
                    right: 4,
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: "#00ff88",
                    boxShadow: "0 0 8px #00ff88",
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
      <div
        className="font-space-mono"
        style={{
          position: "fixed",
          bottom: "clamp(1rem, 2vh, 2rem)",
          right: "clamp(1rem, 3vw, 4rem)",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "0.25rem",
        }}
      >
        <Stat label="TIME" value={time} />
        <Stat label="PING" value={`${latency}ms`} />
        <Stat label="FPS" value={`${fps}`} />
      </div>
    </section>
  );
}
