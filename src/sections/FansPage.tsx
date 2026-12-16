import BlurText from "../components/ui/BlurText-TS-TW";
import { useReveal } from "../components/Atmosphere";
import { GroupStage, Portfolio } from "../components/Showcase";
import "../styles/showcase.css";
import { gsap } from "gsap";
import "../styles/folio.css";
import { useEffect, useState, useRef, useLayoutEffect } from "react";
import { Archive, Entrance } from "../components/Archive";
import { Countdown } from "../components/Countdown";
import {
  groupCards,
  newJeansMembers,
  NMIXX_MEMBERS,
  RESCENE_MEMBERS,
  SUPERSTAR_GROUPS,
  SUPERSTAR_LINKS,
  LANDMINES,
  LANDMINE_CLOSING,
} from "../music";
const groups = [newJeansMembers, NMIXX_MEMBERS, RESCENE_MEMBERS];
const names = ["NewJeans", "NMIXX", "RESCENE"];
const rolls = [[13, 1, 3, 6, 9, 17, 19, 20, 22, 25], [33], [32]];
function Photobook() {
  const [band, setBand] = useState(0);
  const [member, pick] = useState(-1);
  const [frame, set] = useState(0);
  const start = useRef(0);
  const person = groups[band][member];
  const photos = person
    ? band
      ? [person.img]
      : Array.from(
          { length: 5 },
          (_, i) => "./tape/" + person.name + "-" + i + ".webp",
        )
    : rolls[band]
        .map((n) => "./tape/roll" + n + ".webp")
        .concat(band ? [groupCards[band].img] : []);
  const [auto, run] = useState(false);
  useEffect(() => {
    if (!auto || band) return;
    const timer = setInterval(() => set((n) => (n + 1) % photos.length), 3500);
    return () => clearInterval(timer);
  }, [auto, band, photos.length]);
  function turn(d: number) {
    set((frame + photos.length + d) % photos.length);
  }
  function choose(n: number) {
    pick(n);
    set(0);
  }
  return (
    <>
      <div className="tabs bands">
        {names.map((n, i) => (
          <button
            key={n}
            aria-pressed={band === i}
            onClick={() => {
              run(false);
              setBand(i);
              choose(-1);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      {band ? (
        <GroupStage key={band} band={band - 1} />
      ) : (
        <div className="spread">
          <div className="proof">
            <button
              className="negative"
              disabled={photos.length === 1}
              aria-label="下一张"
              onClick={() => turn(1)}
              onTouchStart={(e) => (start.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - start.current;
                if (Math.abs(dx) > 35) turn(dx < 0 ? 1 : -1);
              }}
            >
              <img
                key={photos[frame]}
                src={photos[frame]}
                alt={person?.name || names[band]}
              />
            </button>
            <div className="paging">
              <button disabled={photos.length === 1} onClick={() => turn(-1)}>
                ←
              </button>
              {person?.name || names[band]}　{frame + 1} / {photos.length}
              <button disabled={photos.length === 1} onClick={() => turn(1)}>
                →
              </button>
            </div>
          </div>
          <div className="notes">
            <img
              className="bunnies"
              alt=""
              src="./folio/8_sticker_1800x1600.png"
            />
            {person && !band ? (
              <img
                className="tag"
                src={"./tape/" + person.name + "-tag.webp"}
                alt={person.name}
              />
            ) : (
              <h3>{person?.name || names[band]}</h3>
            )}
            <p key={member}>{person?.text || groupCards[band].caption}</p>
            <div className="tabs pick">
              <button aria-pressed={!person} onClick={() => choose(-1)}>
                合照
              </button>
              {groups[band].map((m, i) => (
                <button
                  key={m.name}
                  aria-pressed={member === i}
                  onClick={() => choose(i)}
                >
                  {m.name}
                </button>
              ))}
            </div>
            <button
              className="auto-roll"
              aria-pressed={auto}
              onClick={() => run(!auto)}
            >
              {auto ? "Ⅱ　暂停轮播" : "▷　自动翻页"}
            </button>
            <div className="contact-roll">
              {photos.map((src, i) => (
                <button
                  key={src}
                  aria-label={"第" + (i + 1) + "张照片"}
                  aria-pressed={frame === i}
                  onClick={() => set(i)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
const categories = [
  {
    title: "偏爱",
    people: SUPERSTAR_LINKS.map((l) =>
      groups.flat().find((m) => m.name === l.member)!,
    ),
  },
  ...SUPERSTAR_GROUPS,
];
function Stars() {
  const [cat, switchTo] = useState(0),
    [index, set] = useState(0);

  const list = categories[cat].people;
  const person = list[index];
  return (
    <>
      <div className="tabs">
        {categories.map((g, i) => (
          <button
            aria-pressed={i === cat}
            key={g.title}
            onClick={() => {
              switchTo(i);
              set(0);
            }}
          >
            {g.title}
          </button>
        ))}
      </div>
      <div className="chooser">
        <div
          key={cat}
          className={"tabs pick roster" + (cat === 1 ? " sleeves" : "")}
        >
          {list.map((p, i) => (
            <button
              aria-pressed={i === index}
              key={p.name}
              onClick={() => set(i)}
            >
              {cat === 1 && <img src={p.img} alt="" />}
              {p.name}
            </button>
          ))}
        </div>
      </div>
      <Portfolio key={person.name} person={person} cat={cat} />
    </>
  );
}
export default function FansPage({
  onBack,
  contact,
}: {
  onBack: () => void;
  contact: () => void;
}) {
  const [tab, set] = useState(0);
  useReveal(tab);
  const book = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const root = book.current!;
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const selector = [
        ".contact-roll button",
        ".shelf button",
        ".roster button",
        ".letter p, .letter details, .letter .go",
      ][tab];
      gsap.from(root.querySelectorAll(selector), {
        opacity: 0,
        y: tab === 1 ? 0 : 18,
        x: tab === 1 ? 36 : 0,
        rotation: tab === 0 ? -12 : 0,
        stagger: 0.046,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    });
    return () => motion.revert();
  }, [tab]);
  return (
    <>
      <Entrance />
      <article ref={book} className={"book folio chapter-" + tab}>
        <button onClick={onBack}>← 首页</button>
        <div className="mast">
          <h2 key={tab}>
            <BlurText
              text={["Photobook", "Screening", "Collection", "Dear you,"][tab]}
              animateBy="letters"
              delay={34}
              trigger="load"
            />
          </h2>
          <Countdown />
        </div>
        <div className="tabs chapters">
          {["团体相册", "放映室", "人物收藏", "关于我的喜好"].map((t, i) => (
            <button key={t} aria-pressed={tab === i} onClick={() => set(i)}>
              <span aria-hidden="true">0{i + 1}</span>
              {t}
            </button>
          ))}
        </div>
        <div key={tab} className="page">
          {tab === 0 ? (
            <Photobook />
          ) : tab === 1 ? (
            <Archive />
          ) : tab === 2 ? (
            <Stars />
          ) : (
            <section className="letter">
              <div className="letter-photo">
                <img src="./tape/roll20.webp" alt="NewJeans" />
                <img alt="" src="./folio/01_gh0stn0te_sticker.png" />
              </div>
              <div className="letter-copy">
                <p>
                  我是 Gh0stn0te，今年 15 岁，
                  <br />
                  绝对绝对正常的清纯小男孩♂一枚呢，
                  <br />
                  25 年初入坑 Kpop，24 年起就开始看电竞，
                  <br />
                  内娱一直不怎么关注捏，
                  <br />
                  很热爱音乐，期待与你相遇🥰
                </p>
                <details>
                  <summary>我的雷点</summary>
                  {LANDMINES.map((o) => (
                    <p key={o.name}>
                      <b>{o.name}</b>　{o.reason}
                    </p>
                  ))}
                  <p>{LANDMINE_CLOSING}</p>
                </details>
                <button className="go" onClick={contact}>
                  去扩列 ↗
                </button>
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
