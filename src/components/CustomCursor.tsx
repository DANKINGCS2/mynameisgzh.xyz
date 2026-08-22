import { useEffect, useRef } from "react";

type CursorMode = "default" | "hover" | "aboutme";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const position = useRef({ x: 0, y: 0 });
  const mode = useRef<CursorMode>("default");
  const frame = useRef(0);
  const isTouchDevice =
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

  useEffect(() => {
    if (isTouchDevice) return;
    const dot = dotRef.current;
    if (!dot) return;

    const handleMove = (event: MouseEvent) => {
      target.current = { x: event.clientX, y: event.clientY };
    };
    const handleHover = () => {
      mode.current = "hover";
    };
    const handleLeave = () => {
      mode.current = "default";
    };
    const attachHoverListeners = () => {
      document
        .querySelectorAll('a, button, [role="button"], input, textarea')
        .forEach((el) => {
          el.addEventListener("mouseenter", handleHover);
          el.addEventListener("mouseleave", handleLeave);
        });
    };
    const shrink = () => {
      if (dot) {
        dot.style.transform = `translate(${position.current.x}px, ${position.current.y}px) scale(0.8)`;
      }
    };
    const grow = () => {
      if (dot) {
        const scale = mode.current === "hover" ? 1.5 : 1;
        dot.style.transform = `translate(${position.current.x}px, ${position.current.y}px) scale(${scale})`;
      }
    };
    const loop = () => {
      const lerp = mode.current === "aboutme" ? 0.1 : 0.15;
      position.current.x += (target.current.x - position.current.x) * lerp;
      position.current.y += (target.current.y - position.current.y) * lerp;
      if (dot) {
        const scale = mode.current === "hover" ? 1.5 : mode.current === "aboutme" ? 0.6 : 1;
        const size = mode.current === "aboutme" ? 7 : 12;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.border = mode.current === "aboutme" ? "none" : "1px solid #FFFFFF";
        dot.style.background =
          mode.current === "aboutme"
            ? "#666666"
            : mode.current === "hover"
              ? "rgba(46, 109, 122, 0.3)"
              : "transparent";
        dot.style.transform = `translate(${position.current.x - size / 2}px, ${
          position.current.y - size / 2
        }px) scale(${scale})`;
      }
      frame.current = requestAnimationFrame(loop);
    };

    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mousedown", shrink);
    document.addEventListener("mouseup", grow);
    attachHoverListeners();

    const observer = new MutationObserver(attachHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });
    frame.current = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mousedown", shrink);
      document.removeEventListener("mouseup", grow);
      cancelAnimationFrame(frame.current);
      observer.disconnect();
    };
  }, [isTouchDevice]);

  useEffect(() => {
    const targetElement = document.getElementById("about");
    if (!targetElement) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        mode.current = entry.isIntersecting ? "aboutme" : "default";
      },
      { threshold: 0.3 },
    );
    observer.observe(targetElement);
    return () => observer.disconnect();
  }, []);

  if (isTouchDevice) return null;

  return (
    <div
      ref={dotRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 12,
        height: 12,
        borderRadius: "50%",
        border: "1px solid #FFFFFF",
        background: "transparent",
        pointerEvents: "none",
        zIndex: 9999,
        transition: "width 0.3s, height 0.3s, border 0.3s, background 0.3s",
        mixBlendMode: "difference",
      }}
    />
  );
}
