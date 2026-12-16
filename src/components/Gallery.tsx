import { useState, useEffect, useRef } from "react";
const frames = [13, 20, 3, 6, 9, 25];
const photo = (id: number) => "./tape/roll" + id + ".webp";
export default function Gallery({ onBack }: { onBack: () => void }) {
  const [index, set] = useState(0);
  const start = useRef(0);
  const step = (d: number) =>
    set((i) => (i + d + frames.length) % frames.length);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <article className="book works">
      <button onClick={onBack}>← 首页</button>
      <div className="print-title">
        <h2>Works</h2>
        <span>NewJeans　/　影像选集</span>
      </div>
      <div
        className="print-view"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - start.current;
          if (Math.abs(d) > 40) step(d < 0 ? 1 : -1);
        }}
      >
        <img
          key={index}
          src={photo(frames[index])}
          alt={"NewJeans 合照 " + (index + 1)}
        />
      </div>
      <div className="print-tools">
        <button aria-label="上一张" onClick={() => step(-1)}>
          ←
        </button>
        <span aria-live="polite">0{index + 1} / 06</span>
        <button aria-label="下一张" onClick={() => step(1)}>
          →
        </button>
      </div>
      <div className="prints">
        {frames.map((id, i) => (
          <button
            key={id}
            aria-label={"查看第" + (i + 1) + "张"}
            aria-pressed={i === index}
            onClick={() => set(i)}
          >
            <img alt="" src={photo(id)} />
          </button>
        ))}
      </div>
    </article>
  );
}
