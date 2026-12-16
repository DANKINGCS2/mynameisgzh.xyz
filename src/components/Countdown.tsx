import { motion } from "motion/react";
import { useState, useEffect, useRef } from "react";
const end = Date.parse("2029-07-31T00:00:00+08:00");
const left = () => Math.max(0, Math.ceil((end - Date.now()) / 1000));
export function Countdown({ compact = false }: { compact?: boolean }) {
  const [seconds, set] = useState(left);
  const [face, cycle] = useState(0);
  const [weeks, toggle] = useState(false);
  const pop = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const id = setInterval(() => set(left()), 1000);
    return () => clearInterval(id);
  }, []);
  const days = Math.floor(seconds / 86400);
  const title = "NewJeans · 倒计时";
  if (compact)
    return (
      <>
        <button className="deadline" onClick={() => pop.current?.showModal()}>
          <span>{title}</span> <b>{days} 天</b>
        </button>
        <dialog className="clockpop" ref={pop}>
          <button className="exit" onClick={() => pop.current?.close()}>
            关闭 ×
          </button>
          <button
            className="orbit-face"
            aria-label="切换倒计时照片"
            onClick={() => cycle((face + 1) % 5)}
            style={
              {
                "--elapsed": (60 - (seconds % 60)) * 6 + "deg",
              } as React.CSSProperties
            }
          >
            <motion.img
              key={face}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              src={"./tape/roll" + [13, 1, 3, 6, 9][face] + ".webp"}
              alt="NewJeans"
            />
            <span>{days} 天</span>
          </button>
          <Countdown />
        </dialog>
      </>
    );
  return (
    <section className="countdown">
      <div className="date">2029.07.31　00:00 北京时间</div>
      <h3>{title}</h3>
      {seconds ? (
        <button
          className="digits"
          onClick={() => toggle(!weeks)}
          title="切换周数与天数"
        >
          {(weeks ? [Math.floor(days / 7), days % 7] : [days])
            .concat(
              Math.floor(seconds / 3600) % 24,
              Math.floor(seconds / 60) % 60,
              seconds % 60,
            )
            .map((v, i) => (
              <span key={i}>
                <motion.b
                  key={v}
                  initial={{ rotateX: -85, y: -5 }}
                  animate={{ rotateX: 0, y: 0 }}
                >
                  {String(v).padStart(2, "0")}
                </motion.b>
                {
                  (weeks
                    ? ["周", "天", "时", "分", "秒"]
                    : ["天", "时", "分", "秒"])[i]
                }
              </span>
            ))}
        </button>
      ) : (
        <strong>2029.07.31</strong>
      )}
      {seconds > 0 && (
        <button className="units" onClick={() => toggle(!weeks)}>
          ↻ 按{weeks ? "天" : "周"}显示
        </button>
      )}
    </section>
  );
}
