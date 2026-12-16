import Atmosphere from "./components/Atmosphere";

import { ShimmerButton } from "./components/ui/shimmer-button";

import { motion, MotionConfig } from "motion/react";
import "./styles/studio.css";
import { gsap } from "gsap";
import { useLayoutEffect } from "react";
import { Player } from "./components/Player";
import { Countdown } from "./components/Countdown";
import { lazy, Suspense, useState, useRef, useEffect } from "react";
import { gatePasswords } from "./keys";
import PlaceholderPage from "./sections/PlaceholderPage";
const Fans = lazy(() => import("./sections/FansPage"));
const sections = {
  about: "关于我",
  fans: "属性",
  works: "作品",
  emotions: "情感",
  contact: "扩列",
  zodiac: "天秤座",
};
export type GateTarget = keyof typeof sections;
type Page = Exclude<GateTarget, "zodiac">;
function Gate({
  id,
  close,
  enter,
}: {
  id: GateTarget;
  close: () => void;
  enter: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [visible, reveal] = useState(false);
  const [tries, set] = useState(3);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      className="pass"
      aria-label="输入口令"
      ref={dialog}
      onCancel={close}
    >
      <motion.form
        animate={{ x: tries < 3 ? [0, -8, 7, -4, 0] : 0 }}
        onSubmit={(e) => {
          e.preventDefault();
          const field = e.currentTarget.elements.namedItem(
            "key",
          ) as HTMLInputElement;
          if (
            field.value.replace(/\s/g, "").toLowerCase() ===
            gatePasswords[id].toLowerCase()
          )
            enter();
          else {
            set(tries - 1);
            field.select();
            field.focus();
          }
        }}
      >
        <button type="button" className="exit" onClick={close}>
          关闭 ×
        </button>
        <small>Gh0stn0te　/　访客口令</small>
        <h2>{id === "zodiac" ? "全站解锁" : sections[id]}</h2>
        {tries ? (
          <>
            <label htmlFor="visitor-key">输入口令</label>
            <div className="key-field">
              <input
                autoFocus
                required
                id="visitor-key"
                name="key"
                type={visible ? "text" : "password"}
                autoComplete="off"
              />

              <button
                type="button"
                className="show-key"
                aria-pressed={visible}
                onClick={() => reveal(!visible)}
              >
                {visible ? "隐藏" : "显示"}
              </button>
            </div>
            <p role="status">
              {tries < 3 ? "口令不对，还可以试 " + tries + " 次" : ""}
            </p>
            <ShimmerButton
              type="submit"
              background="#423423"
              className="enter-pass"
            >
              解锁进入　↗
            </ShimmerButton>
          </>
        ) : (
          <button onClick={close} type="button">
            未能解锁，返回 ↩
          </button>
        )}
      </motion.form>
    </dialog>
  );
}
const photos = ["group", "Minji", "Hanni", "Haerin", "Danielle", "Hyein"];
function Polaroid() {
  const [index, next] = useState(0);
  const name = photos[index];
  return (
    <button
      className="photo"
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--twist",
          ((e.clientX - b.left) / b.width - 0.5) * 22 + "deg",
        );
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--twist")}
      onClick={() => next((index + 1) % photos.length)}
      aria-label="切换下一张 NewJeans 照片"
    >
      <img
        key={name}
        src={
          "./tape/" +
          (index === 1 || index === 2 ? name + "-0" : name) +
          ".webp"
        }
        style={{
          objectPosition: [
            "50% 50%",
            "50% 37%",
            "50% 23%",
            "50% 0%",
            "50% 38%",
            "50% 0%",
          ][index],
        }}
        alt={index ? name : "NewJeans"}
      />
      {index > 0 && (
        <img
          className="autograph"
          src={"./tape/" + name + "-tag.webp"}
          alt=""
        />
      )}
      <span>
        {index ? name : "NewJeans"} <small>0{index + 1} / 06 ↻</small>
      </span>
    </button>
  );
}
const tapes = [
  ["Ditto · Rain", "./tape/151.mp4", "./tape/151.webp"],
  ["Ditto · School", "./tape/41.mp4", "./tape/41.webp"],
  ["Attention", "./tape/home0.mp4", "./tape/home0.webp"],
  ["Cool With You", "./tape/dance.mp4", "./tape/dance.webp"],
  ["How Sweet", "./tape/home2.mp4", "./tape/home2.webp"],
  ["Supernatural", "./tape/home3.mp4", "./tape/home3.webp"],
  ["Super Shy", "./tape/home4.mp4", "./tape/home4.webp"],
  ["Forest", "./video/vortex.mp4", "./forest.webp"],
];
function Signature({ change }: { change: () => void }) {
  const [pulse, set] = useState(0);
  return (
    <h1>
      <button
        className="wordmark"
        aria-label="Gh0stn0te，切换背景"
        title="点击换一段背景"
        onClick={() => {
          set((p) => p + 1);
          change();
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          Array.from(e.currentTarget.children).forEach((el, i) => {
            const weight = Math.exp(-Math.pow((i + 0.5) / 9 - x, 2) * 70);
            (el as HTMLElement).style.setProperty(
              "--lift",
              -weight * 0.14 + "em",
            );
          });
        }}
        onPointerLeave={(e) => {
          for (const letter of Array.from(e.currentTarget.children))
            (letter as HTMLElement).style.removeProperty("--lift");
        }}
      >
        {Array.from("Gh0stn0te", (c, i) => (
          <span key={pulse + "-" + i} style={{ animationDelay: i * 45 + "ms" }}>
            {c}
          </span>
        ))}
      </button>
      <svg
        key={pulse}
        className="flourish"
        aria-hidden="true"
        viewBox="0 0 420 104"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path pathLength="1" d="M8 96Q128 76 365 90Q245 88 176 100" />
        <path
          pathLength="1"
          d="M377 4Q381 32 409 27Q382 32 387 59Q380 33 355 37Q382 31 377 4Z"
        />
        <path pathLength="1" d="M405 49l3 15m-9-6 16-4" />
      </svg>
    </h1>
  );
}
function Film({
  track,
  select,
}: {
  track: number;
  select: (n: number) => void;
}) {
  const [title, url, poster] = tapes[track];
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const intro = gsap.timeline({
          defaults: {
            duration: 0.78,
            ease: "power3.out",
            clearProps: "opacity,transform,clipPath",
          },
        });
        intro
          .from(
            ".photo",
            { opacity: 0, y: -48, rotation: 15, ease: "back.out(1.4)" },
            0,
          )
          .from(".sleeve p", { opacity: 0, y: 14 }, 0.32)
          .from(
            "nav button",
            { opacity: 0, x: window.innerWidth < 761 ? 0 : 32, stagger: 0.075 },
            0.18,
          )
          .from(
            ".strip button",
            { clipPath: "inset(0 100% 0 0)", stagger: 0.046 },
            0.32,
          )
          .from(".transport", { opacity: 0, y: 14 }, 0.54);
      },
      stage.current!.parentElement!,
    );
    return () => motion.revert();
  }, []);
  const [sequence, sequenceSet] = useState(false);
  const [clean, focus] = useState(false);
  const start = useRef(0);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (e.key === "Escape") focus(false);
      if (e.key === "ArrowLeft" || e.key === "ArrowRight")
        select(
          (track + (e.key === "ArrowRight" ? 1 : tapes.length - 1)) %
            tapes.length,
        );
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [track, select]);

  const ref = useRef<HTMLVideoElement>(null);
  const [paused, set] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const v = ref.current!;
    stage.current?.style.setProperty(
      "--played",
      String(v.currentTime / v.duration || 0),
    );
    const update = () => {
      if (paused) {
        v.pause();
        return;
      }

      if (v.getAttribute("src") !== url) v.src = url;
      if (document.hidden) v.pause();
      else
        v.play().catch((err) => {
          if (err.name !== "AbortError") set(true);
        });
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      document.removeEventListener("visibilitychange", update);
    };
  }, [paused, url]);
  return (
    <>
      <video
        key={url}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          stage.current?.style.setProperty(
            "--played",
            String(v.currentTime / v.duration || 0),
          );
        }}
        poster={poster}
        aria-hidden="true"
        ref={ref}
        muted
        playsInline
        loop={!sequence}
        onEnded={() => {
          if (sequence) select((track + 1) % tapes.length);
        }}
      />
      <button
        className="cinema"
        aria-pressed={clean}
        onClick={() => focus(!clean)}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          stroke="currentColor"
          fill="none"
          strokeWidth="1.6"
        >
          <path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15" />
        </svg>
        {clean ? "返回主页" : "纯享画面"}
      </button>
      <div
        ref={stage}
        className="strip"
        aria-label="背景选片"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 35) select((track + (dx < 0 ? 1 : 7)) % 8);
        }}
      >
        {tapes.map(([name, , image], i) => (
          <button
            key={name}
            aria-label={name}
            title={name}
            aria-pressed={track === i}
            onClick={() => select(i)}
          >
            <img alt="" src={image} />
            <b aria-hidden="true">0{i + 1}</b>
          </button>
        ))}
        <div className="hopper" style={{ left: (track + 0.5) * 12.5 + "%" }}>
          <img
            key={track}
            src={"./tape/tokki" + (track + 28) + ".webp"}
            alt=""
          />
        </div>
      </div>
      <div className="transport">
        <button
          aria-label="上一段背景"
          onClick={() => select((track + tapes.length - 1) % tapes.length)}
        >
          ◀◀
        </button>
        <button
          className="reel-mode"
          aria-pressed={sequence}
          title="切换单段循环和连续放映"
          onClick={() => sequenceSet(!sequence)}
        >
          <span key={track} aria-live="polite">
            <small>0{track + 1}</small> {title}　{sequence ? "⇥" : "↻"}
          </span>
        </button>
        <button
          aria-label="下一段背景"
          onClick={() => select((track + 1) % tapes.length)}
        >
          ▶▶
        </button>
      </div>
      <button className="pause" onClick={() => set(!paused)}>
        {paused ? "▷ 播放背景" : "Ⅱ 暂停背景"}
      </button>
    </>
  );
}
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Site />
    </MotionConfig>
  );
}
function Site() {
  const [track, select] = useState(0);
  const [page, show] = useState<Page>();
  const [gate, ask] = useState<GateTarget>();
  const [open, unlock] = useState(false);
  const back = () => show(undefined);
  function visit(id: Page) {
    if (open) show(id);
    else ask(id);
  }
  return (
    <>
      <Atmosphere page={page} />
      <Player />
      {!page ? (
        <main
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const root = e.currentTarget;
            root.style.setProperty(
              "--mx",
              (e.clientX / window.innerWidth - 0.5) * 12 + "deg",
            );
            root.style.setProperty(
              "--my",
              (0.5 - e.clientY / window.innerHeight) * 10 + "deg",
            );
          }}
        >
          <Film track={track} select={select} />
          <Polaroid />
          <Countdown compact />
          <header>
            <button title="全站解锁" onClick={() => ask("zodiac")}>
              ♎︎　Libra {open ? "✓" : ""}
            </button>
          </header>
          <div className="sleeve">
            <div>
              <Signature change={() => select((track + 1) % tapes.length)} />
              <p>音乐　 ✳　 女团　 ✳　 电竞</p>
            </div>
            <nav>
              {(["about", "fans", "works", "emotions", "contact"] as const).map(
                (id, i) => (
                  <button
                    key={id}
                    onClick={() => visit(id)}
                    onPointerMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty(
                        "--drift",
                        (e.clientY - rect.top - rect.height / 2) * 0.55 + "px",
                      );
                    }}
                  >
                    <img
                      aria-hidden="true"
                      className="nav-print"
                      src={"./tape/roll" + [20, 13, 22, 9, 25][i] + ".webp"}
                      alt=""
                    />
                    <small>0{i + 1}</small>
                    {sections[id]}
                    <em>
                      {
                        [
                          "About me",
                          "Favorites",
                          "Works",
                          "Feelings",
                          "Contact",
                        ][i]
                      }
                    </em>
                    <span>↗</span>
                  </button>
                ),
              )}
            </nav>
          </div>
        </main>
      ) : page === "fans" ? (
        <Suspense fallback={<button onClick={back}>← 返回首页</button>}>
          <Fans onBack={back} contact={() => visit("contact")} />
        </Suspense>
      ) : page === "contact" ? (
        <article className="book contacts">
          <button onClick={back}>← 首页</button>
          <h2>Contact</h2>
          <p>扩列 · 点击相片翻到二维码</p>
          <div className="qr">
            {["微信", "qq", "b站", "抖音"].map((n) => (
              <details key={n} name="contacts">
                <summary>
                  <img
                    src={
                      "./tape/tokki" +
                      (28 + ["微信", "qq", "b站", "抖音"].indexOf(n)) +
                      ".webp"
                    }
                    alt=""
                  />
                  {n} ↻
                </summary>
                <img src={"./images/扩列/" + n + ".png"} alt={n + "二维码"} />
              </details>
            ))}
          </div>
        </article>
      ) : (
        <PlaceholderPage section={page} onBack={back} />
      )}
      {gate && (
        <Gate
          id={gate}
          close={() => ask(undefined)}
          enter={() => {
            if (gate === "zodiac") unlock(true);
            else show(gate);
            ask(undefined);
          }}
        />
      )}
    </>
  );
}
