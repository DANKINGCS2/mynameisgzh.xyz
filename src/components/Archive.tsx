import { useState, useEffect, useRef } from "react";

let seen = false;
export function Entrance() {
  const [visible, show] = useState(
    () => !seen && !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!visible) return;
    seen = true;
    const timer = setTimeout(() => show(false), 4200);
    const v = ref.current!;
    v.play().catch(() => show(false));
    return () => clearTimeout(timer);
  }, [visible]);
  return visible ? (
    <aside className="eyes">
      <video
        ref={ref}
        muted
        playsInline
        src="./tape/eyes.mp4"
        onEnded={() => show(false)}
        onError={() => show(false)}
      />
      <button onClick={() => show(false)}>跳过 ↗</button>
    </aside>
  ) : null;
}
const films = [
  "Attention",
  "Cool With You / Get Up",
  "How Sweet",
  "OMG",
  "Super Shy",
  "Supernatural",
  "Ditto",
];
export function Archive() {
  const [wide, widen] = useState(false);
  const [active, set] = useState(6);
  const [playing, play] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  return (
    <section className={wide ? "archive theater" : "archive"}>
      <div className="projection">
        <div className="marquee">
          <button aria-pressed={wide} onClick={() => widen(!wide)}>
            {wide ? "显示片单" : "影院模式　⛶"}
          </button>
          <b>
            {playing ? "播放中" : "已暂停"}　0{active + 1} / 07
          </b>
        </div>
        <div className="screen" key={active}>
          <video
            key={active}
            src={
              "./tape/" +
              (active === 1 ? "dance" : active === 6 ? "151" : "mv" + active) +
              ".mp4"
            }
            muted
            loop
            playsInline
            autoPlay={playing}
            controls
            onPlay={() => play(true)}
            onPause={(e) => {
              if (e.currentTarget.isConnected) play(false);
            }}
          />
        </div>
        <div className="reel">
          <button onClick={() => set((active + 6) % 7)} aria-label="上一支 MV">
            ←
          </button>
          <em key={active}>{films[active]}</em>
          {(active === 6 || active === 3) && (
            <img
              className="film-title"
              alt=""
              src={
                "./folio/" + (active === 6 ? 19 : 23) + "_sticker_1800x1600.png"
              }
            />
          )}
          <button onClick={() => set((active + 1) % 7)} aria-label="下一支 MV">
            →
          </button>
        </div>
      </div>
      <div className="shelf">
        {films.map((name, i) => (
          <button key={name} aria-pressed={active === i} onClick={() => set(i)}>
            <img
              loading="lazy"
              alt=""
              src={"./tape/" + (i === 6 ? "ditto" : "cover" + i) + ".webp"}
            />
            <span>{name}</span>
            <small>0{i + 1}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
