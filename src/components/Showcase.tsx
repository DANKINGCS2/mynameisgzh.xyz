import { PlaylistLink } from "../components/Player";
import { useState, useRef, useEffect } from "react";
import { collection, type Asset } from "../collection";
import {
  groupCards,
  NMIXX_MEMBERS,
  RESCENE_MEMBERS,
  newJeansMembers,
} from "../music";

const bands = ["NMIXX", "RESCENE"];
const members = [NMIXX_MEMBERS, RESCENE_MEMBERS];
type Person = (typeof newJeansMembers)[number];
function photo(img: string, title: string): Asset {
  return { img, title, kind: "photo" };
}
const portraits: Record<string, number> = {
  Bae: 0,
  Haewon: 3,
  Jiwoo: 6,
  Kyujin: 9,
  Lily: 12,
  Sullyoon: 15,
  Liv: 18,
  May: 20,
  Minami: 22,
  Woni: 24,
  Zena: 26,
};
function portraitsOf(name: string) {
  return [0, 1].map((n) =>
    photo(
      "./collection/extra" + (portraits[name] + n) + ".webp",
      name + " · " + (n + 1),
    ),
  );
}
function sets(i: number) {
  const name = bands[i];
  return [
    photo("./tape/roll" + (i ? 32 : 33) + ".webp", name),
    photo(groupCards[i + 1].img, name),
    ...collection[name.toLowerCase()],
  ];
}
function Credit({ item }: { item: Asset }) {
  if (!item.url && item.kind === "photo") return null;
  const video = item.kind === "video_thumbnail";
  return (
    <div className="credit">
      <span>{item.title.replace(/\.(jpg|png)$/i, "")}</span>
      {item.url && (
        <a target="_blank" rel="noreferrer" href={item.url}>
          {video ? "观看视频" : item.kind === "cover" ? "听唱片" : "看原图"} ↗
        </a>
      )}
    </div>
  );
}
function Rail({
  items,
  index,
  pick,
}: {
  items: Asset[];
  index: number;
  pick: (n: number) => void;
}) {
  return (
    <div className="rail">
      {items.map((a, i) => (
        <button
          key={a.img}
          aria-pressed={index === i}
          title={a.title}
          onClick={() => pick(i)}
        >
          <img src={a.img} alt={a.title} />
        </button>
      ))}
    </div>
  );
}
export function GroupStage({ band }: { band: number }) {
  const [member, choose] = useState(-1),
    [index, set] = useState(0),
    [mix, slide] = useState(0);
  const person = members[band][member];
  const items = person
    ? [...portraitsOf(person.name), ...sets(band)]
    : sets(band);
  const current = items[index];
  const base = person ? photo(person.img, person.name) : items[(index + 1) % 3];
  const [back, flip] = useState(false);
  const face = back ? base : current;
  function pick(i: number) {
    set(i);
    flip(false);
    slide(0);
  }
  return (
    <section className={"showcase " + (band ? "rose" : "mix")}>
      <div className="stage">
        {!band && (
          <div className="mix-scale" aria-hidden="true">
            {Array.from({ length: 48 }, (_, i) => (
              <b
                key={i}
                style={{
                  height:
                    5 + Math.abs(Math.sin(i * 0.54) * Math.cos(i * 0.12)) * 24,
                  animationDelay: -i * 0.18 + "s",
                }}
              />
            ))}
          </div>
        )}
        {band ? (
          <>
            <button
              className="postcard"
              onClick={() => flip(!back)}
              aria-label="翻面"
            >
              <img key={face.img} src={face.img} alt={face.title} />
              <em>{back ? base.title : "RESCENE"}　↻</em>
            </button>
            <button
              className="draw-card"
              onClick={() =>
                pick(
                  (index + 1 + Math.floor(Math.random() * (items.length - 1))) %
                    items.length,
                )
              }
            >
              随机抽卡　✧
            </button>
            <div className="fan">
              {items.map((a, i) => (
                <button
                  key={a.img}
                  aria-pressed={!back && index === i}
                  style={{
                    transform:
                      "rotate(" +
                      (i - (items.length - 1) / 2) * 4 +
                      "deg) translateY(" +
                      (!back && index === i ? -18 : 0) +
                      "px)",
                  }}
                  onClick={() => pick(i)}
                >
                  <img src={a.img} alt={a.title} />
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div
              className="blend"
              style={{ "--split": mix + "%" } as React.CSSProperties}
            >
              <img src={base.img} alt={base.title} />
              <img key={current.img} src={current.img} alt={current.title} />
              <div className="needle">↔</div>
              <input
                type="range"
                aria-label="混合画面"
                value={mix}
                onChange={(e) => slide(+e.target.value)}
              />
            </div>
            <div className="switches">
              <button onClick={() => slide(100)}>
                {person?.name || "对照图"}
              </button>
              <button onClick={() => slide(50)}>混合</button>
              <button onClick={() => slide(0)}>完整作品</button>
            </div>
            <Rail items={items} index={index} pick={pick} />
          </>
        )}
      </div>
      <div className="liner">
        <h3 key={member}>{person?.name || bands[band]}</h3>
        <p>{person?.text || groupCards[band + 1].caption}</p>
        <div className="tabs pick">
          {["全团", ...members[band].map((m) => m.name)].map((n, i) => (
            <button
              key={n}
              aria-pressed={member === i - 1}
              onClick={() => {
                choose(i - 1);
                set(0);
                slide(0);
                flip(false);
              }}
            >
              {n}
            </button>
          ))}
        </div>
        <small>
          {band ? "抽取卡片 · 点相片翻面" : "左右拖动画面 · 任选一张底片"}
        </small>
        <Credit
          item={(band && back) || (!band && mix === 100) ? base : current}
        />
      </div>
    </section>
  );
}
export function Portfolio({ person, cat }: { person: Person; cat: number }) {
  const [i, set] = useState(0);
  const band = members.findIndex((a) => a.includes(person));
  const extra = newJeansMembers.includes(person)
    ? Array.from({ length: 5 }, (_, n) =>
        photo("./tape/" + person.name + "-" + n + ".webp", person.name),
      )
    : band >= 0
      ? portraitsOf(person.name)
      : collection[person.name.toLowerCase()] || [];
  const items = [photo(person.img, person.name), ...extra];
  const item = items[i];
  const names: Record<string, string> = {
    "Kanye West": "ye",
    "A$AP Rocky": "rocky",
    Drake: "drake",
    "Don Toliver": "don",
  };
  const style =
    names[person.name] ||
    (cat === 3 ? "arena" : cat === 2 ? "manga" : "favorite");
  const [effect, toggle] = useState(false);
  const actions: Record<string, string[]> = {
    ye: ["冲印黑白", "恢复原色"],
    rocky: ["展开双页", "合上画册"],
    drake: ["点亮夜空", "熄灯"],
    don: ["转动唱片", "停转"],
    manga: ["切换网点印刷", "恢复彩色"],
    arena: ["开启回放轮播", "停止轮播"],
    favorite: ["查看卡背", "翻到正面"],
  };
  useEffect(() => {
    if (style !== "arena" || !effect) return;
    const timer = setInterval(() => set((n) => (n + 1) % items.length), 3200);
    return () => clearInterval(timer);
  }, [effect, style, items.length]);
  const [zoom, enlarge] = useState(false);
  const touch = useRef(0);
  const step = (d: number) => set((i + d + items.length) % items.length);
  return (
    <div
      className={"portfolio " + style + (effect ? " remix" : "")}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--tilt");
        e.currentTarget.style.removeProperty("--pitch");
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--tilt",
          ((e.clientX - box.left) / box.width - 0.35) * 15 + "deg",
        );
        e.currentTarget.style.setProperty(
          "--pitch",
          (0.5 - (e.clientY - box.top) / box.height) * 12 + "deg",
        );
        e.currentTarget.style.setProperty(
          "--light",
          ((e.clientX - box.left) / box.width) * 100 + "%",
        );
      }}
    >
      <div className="viewer">
        <button
          className="art"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 35) step(dx < 0 ? 1 : -1);
          }}
          onClick={() =>
            style === "favorite" && effect ? toggle(false) : step(1)
          }
          aria-label="下一份素材"
        >
          {style === "favorite" && effect && (
            <span className="card-back">
              {person.name}
              <small>Gh0stn0te　✧　{String(i + 1).padStart(2, "0")}</small>
            </span>
          )}
          <img key={item.img} src={item.img} alt={item.title} />
          {style === "rocky" && effect && (
            <img src={items[(i + 1) % items.length].img} alt="下一页" />
          )}
        </button>
        <div className="paging">
          <button aria-label="上一份素材" onClick={() => step(-1)}>
            ←
          </button>
          <button onClick={() => enlarge(true)}>
            放大　{i + 1} / {items.length}
          </button>
          <button onClick={() => step(1)}>→</button>
        </div>
        <Rail items={items} index={i} pick={set} />
        {zoom && (
          <dialog
            ref={(d) => {
              if (d && !d.open) d.showModal();
            }}
            className="loupe"
            onCancel={() => enlarge(false)}
          >
            <button onClick={() => enlarge(false)}>关闭 ×</button>
            <img src={item.img} alt={item.title} />
            <div className="paging">
              <button onClick={() => step(-1)}>←</button>
              {i + 1} / {items.length}
              <button onClick={() => step(1)}>→</button>
            </div>
          </dialog>
        )}
      </div>
      <div className="liner">
        <div className="edition-id">
          {
            ["Photo card", "Record shelf", "Illustration", "Player profile"][
              cat
            ]
          }
          　 /　{String(i + 1).padStart(2, "0")}
        </div>
        <h3>
          {style === "don" ? (
            <img
              className="donlogo"
              alt={person.name}
              src="./collection/extra30.webp"
            />
          ) : (
            person.name
          )}
        </h3>
        {style === "ye" && <PlaylistLink />}
        {actions[style] && (
          <button
            className="effect"
            aria-pressed={effect}
            onClick={() => toggle(!effect)}
          >
            {actions[style][Number(effect)]}
          </button>
        )}
        <p>{person.text}</p>
        <Credit item={item} />
      </div>
    </div>
  );
}

import "../styles/editions.css";
