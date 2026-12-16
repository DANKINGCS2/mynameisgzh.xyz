import Gallery from "../components/Gallery";
import { useReveal } from "../components/Atmosphere";
import { PlaylistLink } from "../components/Player";
const titles = { about: "关于我", works: "作品", emotions: "情感" };
export default function PlaceholderPage({
  section,
  onBack,
}: {
  section: keyof typeof titles;
  onBack: () => void;
}) {
  useReveal(section);
  if (section === "works") return <Gallery onBack={onBack} />;
  return (
    <article className={"book stationery " + section}>
      <button onClick={onBack}>← 首页</button>
      <div className="profile-spread">
        <div className="jacket">
          <img
            alt=""
            src={"./tape/roll" + { about: 20, emotions: 9 }[section] + ".webp"}
          />
        </div>
        <div className="profile-copy">
          <h2>{{ about: "About me", emotions: "Feelings" }[section]}</h2>
          <small>{titles[section]}</small>
          {section === "about" ? (
            <>
              <img
                className="avatar"
                src="./covers/avatar.webp"
                alt="Gh0stn0te"
              />
              <h3>Gh0stn0te · Libra</h3>
              <p>
                我从 2024 年开始看电竞，2025 年初入坑 K-pop。最喜欢的组合是
                NewJeans。
              </p>
              <p>下雨的时候，我喜欢从《Street Lights》开始听。</p>
              <PlaylistLink />
            </>
          ) : (
            <p>还没有发布随笔。</p>
          )}
        </div>
      </div>
    </article>
  );
}
