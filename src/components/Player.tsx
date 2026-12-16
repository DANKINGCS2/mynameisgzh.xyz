import { Artifact } from "./Artifact";
import { useRef, useState } from "react";
import songs from "../tracks.json";
import "../styles/player.css";

function clock(seconds: number) {
  return (
    Math.floor(seconds / 60) +
    ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0")
  );
}
function openList() {
  const panel = document.querySelector<HTMLDialogElement>("#mixtape")!;
  panel.showModal();
  panel
    .querySelector('[aria-current="true"]')
    ?.scrollIntoView({ block: "nearest" });
}
export function PlaylistLink() {
  return (
    <button className="ye-link" onClick={openList}>
      ♫　Kanye 精选 · {songs.length} 首　↗
    </button>
  );
}
export function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [query, search] = useState("");
  const [failed, fail] = useState(false);
  const [opened, open] = useState(false);
  const [mode, modeSet] = useState(0);
  function advance() {
    play(
      mode === 1
        ? index
        : mode === 2
          ? index + 1 + Math.floor(Math.random() * (songs.length - 1))
          : index + 1,
    );
  }
  const song = songs[index];
  const start = useRef({ x: 0, time: 0 });
  function seek(time: number) {
    const a = audio.current!;
    if (!a.src) a.src = "./audio/" + song.file + ".mp3";
    a.currentTime = Math.max(0, Math.min(time, song.duration));
    setElapsed(a.currentTime);
  }
  function play(n: number) {
    const a = audio.current!;
    const next = (n + songs.length) % songs.length;
    fail(false);
    if (next !== index || !a.src || a.error) {
      a.src = "./audio/" + songs[next].file + ".mp3";
      setIndex(next);
      setElapsed(0);
    }
    a.play().catch((error) => {
      if (error.name !== "AbortError") fail(true);
    });
  }
  function toggle() {
    if (audio.current!.paused) play(index);
    else audio.current!.pause();
  }
  const label = playing ? "暂停音乐" : "播放音乐";
  const results = songs
    .map((track, i) => ({ track, i }))
    .filter(({ track }) =>
      (track.title + " " + track.album)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    );
  return (
    <>
      <audio
        ref={audio}
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={advance}
        onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
        onError={() => fail(true)}
      />
      <div className="sound">
        <button aria-label={label} onClick={toggle}>
          <img
            className={playing ? "disc spin" : "disc"}
            src="./tape/cd.webp"
            alt=""
          />
          <span className={playing ? "bars active" : "bars"}>
            {[1, 2, 3, 4, 5].map((i) => (
              <i key={i} />
            ))}
          </span>
          <span>{failed ? "重试" : playing ? song.title : "播放音乐"}</span>
        </button>
        <button aria-label="打开精选歌单" onClick={openList}>
          ☰
        </button>
      </div>
      <dialog
        id="mixtape"
        aria-label="Kanye 精选"
        onToggle={(e) => open(e.currentTarget.open)}
        onClose={() => {
          search("");
          open(false);
        }}
      >
        <div className="mix-head">
          <strong>Kanye West　/　精选集</strong>
          <button
            className="mode-switch"
            onClick={() => modeSet((mode + 1) % 3)}
          >
            {["顺序", "单曲", "随机"][mode]}
          </button>
          <small>
            {index + 1} / {songs.length}
          </small>
          <button
            aria-label="关闭歌单"
            onClick={() =>
              document.querySelector<HTMLDialogElement>("#mixtape")?.close()
            }
          >
            ×
          </button>
        </div>
        <div className="mix-deck">
          <div className="mix-art">
            <div
              className="jewel"
              title="左右拖动唱片调整进度"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                start.current = {
                  x: e.clientX,
                  time: audio.current!.currentTime,
                };
              }}
              onPointerMove={(e) => {
                if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                const delta =
                  (e.clientX - start.current.x) / e.currentTarget.clientWidth;
                seek(start.current.time + delta * song.duration);
              }}
            >
              <div className="turntable">
                {opened && (
                  <Artifact
                    src={
                      song.cover
                        ? "./audio/" + song.cover + ".webp"
                        : "./tape/cd.webp"
                    }
                    playing={playing}
                    fallback={<img src="./tape/cd.webp" alt="" />}
                  />
                )}
              </div>
              <img
                key={song.file}
                src={
                  song.cover
                    ? "./audio/" + song.cover + ".webp"
                    : "./tape/cd.webp"
                }
                alt=""
              />
            </div>
            <div>
              <strong>{song.title}</strong>
              <small>{failed ? "播放失败，请重试或切歌" : song.album}</small>
            </div>
          </div>
          <div className="mix-seek">
            {clock(elapsed)}
            <input
              type="range"
              min={0}
              max={song.duration}
              value={elapsed}
              aria-label="播放进度"
              onChange={(e) => seek(e.target.valueAsNumber)}
            />
            {clock(song.duration)}
          </div>
          <div className="mix-controls">
            <button aria-label="上一首" onClick={() => play(index - 1)}>
              ◀◀
            </button>
            <button aria-label={label} onClick={toggle}>
              {playing ? "Ⅱ" : "▶"}
            </button>
            <button
              aria-label="下一首"
              onClick={() => (mode === 2 ? advance() : play(index + 1))}
            >
              ▶▶
            </button>
          </div>
        </div>
        <div className="mix-queue">
          <input
            type="search"
            placeholder="搜索歌名或专辑"
            aria-label="搜索歌单"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <div className="mix-list">
            {results.map(({ track, i }) => (
              <button
                key={track.file}
                aria-current={i === index}
                onClick={() => (i === index ? toggle() : play(i))}
              >
                <small>
                  {i === index && playing
                    ? "♫"
                    : String(i + 1).padStart(2, "0")}
                </small>
                {track.cover && (
                  <img
                    loading="lazy"
                    width="34"
                    height="34"
                    src={"./audio/" + track.cover + ".webp"}
                    alt=""
                  />
                )}
                <span>{track.title}</span>
                <small>{clock(track.duration)}</small>
              </button>
            ))}
            {!results.length && <p>没有匹配的歌曲</p>}
          </div>
        </div>
      </dialog>
    </>
  );
}
