import "./tailwind.css";
import "../src/styles/base.css";
import "../src/styles/nocturne.css";
import "../src/styles/contact-sheet.css";
import "../src/styles/book.css";
import "../src/styles/darkroom.css";

export const metadata = {
  title: "Gh0stn0te 的个人主页",
  description: "Gh0stn0te 的音乐、喜欢的组合和个人收藏。",
  icons: { icon: "/tape/cd.webp" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
