import { useEffect, useRef } from "react";
import gsap from "gsap";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = gsap.timeline({
      onComplete: () => {
        if (rootRef.current) {
          rootRef.current.style.display = "none";
        }
        onComplete();
      },
    });

    timeline
      .to(barRef.current, { width: "100%", duration: 1.2, ease: "power2.inOut" })
      .to(labelRef.current, { opacity: 0, duration: 0.3, ease: "power2.out" })
      .to(barRef.current, { opacity: 0, duration: 0.2, ease: "power2.out" }, "<")
      .to(rootRef.current, { y: "-100%", duration: 0.8, ease: "power3.inOut" });
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "#000E1C",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        ref={labelRef}
        className="font-icelantic"
        style={{
          fontSize: "1.5rem",
          color: "#CAE9F5",
          textTransform: "uppercase",
          letterSpacing: "0.2rem",
          marginBottom: "1.5rem",
        }}
      >
        我的世界
      </span>
      <div
        style={{
          width: 200,
          height: 2,
          backgroundColor: "rgba(202, 233, 245, 0.2)",
          overflow: "hidden",
          borderRadius: 1,
        }}
      >
        <div
          ref={barRef}
          style={{ width: 0, height: "100%", backgroundColor: "#CAE9F5" }}
        />
      </div>
    </div>
  );
}
