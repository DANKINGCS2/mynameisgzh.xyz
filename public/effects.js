/* =====================================================================
   我的世界 · 动态特效脚本 (effects.js)
   非破坏性增强层，原生 JS 实现，不依赖原 React 应用内部结构。
   模块：①加载屏 ②星空极光背景 ③自定义拖尾光标 ④漂浮爱心
         ⑤滚动揭示 ⑥顶部进度条 ⑦交互磁吸
   ===================================================================== */
(() => {
  "use strict";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;
  // 重特效暂停开关：intro 视频播放期间设为 true，让出主线程给视频解码
  let heavyPaused = false;
  window.__fxSetHeavyPaused = (v) => { heavyPaused = v; };

  /* ---------------- ① 加载屏 ---------------- */
  function buildLoader() {
    if (document.getElementById("fx-loader")) return;
    const el = document.createElement("div");
    el.id = "fx-loader";
    el.innerHTML = `
      <div class="fx-loader-title">我 的 世 界</div>
      <div class="fx-loader-bar"><span></span></div>
      <div class="fx-loader-tip">> booting heart kernel...</div>`;
    document.body.appendChild(el);
    const hide = () => {
      el.classList.add("fx-hidden");
      setTimeout(() => el.remove(), 900);
    };
    // 真实加载完成或最长 1.6s 后隐藏
    if (document.readyState === "complete") setTimeout(hide, 900);
    else window.addEventListener("load", () => setTimeout(hide, 700));
    setTimeout(hide, 1600);
  }

  /* ---------------- ② 星空 + 极光背景（轻量：贴图绘制，无 shadowBlur） ---------------- */
  function buildBackground() {
    if (prefersReduced) return;
    const canvas = document.createElement("canvas");
    canvas.id = "fx-bg-canvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    let w, h, stars = [], dpr = Math.min(window.devicePixelRatio || 1, 2);

    // 预渲染 3 种颜色的星点贴图（带柔光），绘制时只用 drawImage，零 shadowBlur
    function makeSprite(rgb) {
      const s = 16 * dpr;
      const c = document.createElement("canvas");
      c.width = c.height = s;
      const g = c.getContext("2d");
      const grad = g.createRadialGradient(s/2, s/2, 0, s/2, s/2, s/2);
      grad.addColorStop(0, `rgba(${rgb},1)`);
      grad.addColorStop(0.3, `rgba(${rgb},0.7)`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.fillRect(0, 0, s, s);
      return c;
    }
    const sprites = [
      makeSprite("255,255,255"),
      makeSprite("94,231,255"),
      makeSprite("255,180,220"),
    ];

    function resize() {
      w = canvas.width = innerWidth * dpr;
      h = canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      const count = Math.min(90, Math.floor(innerWidth * innerHeight / 16000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.6 + 0.6) * dpr,
        a: Math.random() * 0.8 + 0.2,
        tw: Math.random() * 0.02 + 0.005,
        dir: Math.random() > 0.5 ? 1 : -1,
        vx: (Math.random() - 0.5) * 0.04 * dpr,
        vy: (Math.random() - 0.5) * 0.04 * dpr,
        si: Math.floor(Math.random() * 3),
      }));
    }
    resize();
    addEventListener("resize", resize);

    let t = 0, lastAurora = 0;
    function draw(ts) {
      // intro 视频播放期间暂停重绘，把主线程让给视频解码
      if (heavyPaused) { requestAnimationFrame(draw); return; }

      ctx.clearRect(0, 0, w, h);

      // 极光带：降频到 ~12fps，进一步省 CPU
      if (!lastAurora || ts - lastAurora > 80) {
        lastAurora = ts; t += 0.05;
      }
      for (let i = 0; i < 2; i++) {
        const grad = ctx.createRadialGradient(
          w * (0.3 + 0.4 * Math.sin(t + i * 2)), h * (0.3 + 0.3 * Math.cos(t * 0.8 + i)),
          0, w * 0.5, h * 0.5, w * 0.6
        );
        const cols = ["rgba(94,231,255,0.06)", "rgba(155,140,255,0.05)"];
        grad.addColorStop(0, cols[i]);
        grad.addColorStop(1, "rgba(0,14,28,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // 星点：drawImage 贴图（极廉价）
      for (const s of stars) {
        s.a += s.tw * s.dir;
        if (s.a > 1 || s.a < 0.15) s.dir *= -1;
        s.x += s.vx; s.y += s.vy;
        if (s.x < 0) s.x = w; if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h; if (s.y > h) s.y = 0;
        ctx.globalAlpha = s.a;
        const sp = sprites[s.si];
        const sz = s.r * 8;
        ctx.drawImage(sp, s.x - sz/2, s.y - sz/2, sz, sz);
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ---------------- ③ 自定义拖尾光标 ---------------- */
  function buildCursor() {
    if (isTouch || prefersReduced) return;
    const ring = document.createElement("div");
    ring.id = "fx-cursor";
    const dot = document.createElement("div");
    dot.id = "fx-cursor-dot";
    document.body.append(ring, dot);

    let mx = innerWidth / 2, my = innerHeight / 2;
    let rx = mx, ry = my;
    document.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });
    // 环形拖尾用 lerp 缓动
    (function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();
    // 悬停可交互元素时放大
    const hoverSel = "a, button, img, [role='button'], .fans-card, [class*='card'], input, [class*='member']";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(hoverSel)) ring.classList.add("is-active");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(hoverSel)) ring.classList.remove("is-active");
    });
    // 点击涟漪
    document.addEventListener("click", (e) => {
      const rip = document.createElement("div");
      rip.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;
        width:8px;height:8px;border-radius:50%;border:2px solid rgba(255,77,166,.8);
        pointer-events:none;z-index:9998;transform:translate(-50%,-50%);
        animation:fx-ripple .6s ease-out forwards;mix-blend-mode:screen;`;
      document.body.appendChild(rip);
      setTimeout(() => rip.remove(), 600);
    });
    // 涟漪关键帧注入
    const st = document.createElement("style");
    st.textContent = `@keyframes fx-ripple{to{width:90px;height:90px;opacity:0;border-width:1px;}}`;
    document.head.appendChild(st);
  }

  /* ---------------- ④ 漂浮爱心 ---------------- */
  function buildHearts() {
    if (prefersReduced) return;
    const layer = document.createElement("div");
    layer.id = "fx-hearts";
    document.body.appendChild(layer);
    const glyphs = ["♥", "♡", "✦", "★"];
    const colors = ["#ff4da6", "#cae9f5", "#5ee7ff", "#9b8cff"];

    function spawn() {
      if (heavyPaused) return;            // 视频播放期间不生成爱心
      const s = document.createElement("span");
      s.className = "fx-heart";
      const g = glyphs[Math.floor(Math.random() * glyphs.length)];
      s.textContent = g;
      const size = 10 + Math.random() * 22;
      s.style.left = Math.random() * 100 + "vw";
      s.style.fontSize = size + "px";
      s.style.color = colors[Math.floor(Math.random() * colors.length)];
      const dur = 7 + Math.random() * 8;
      s.style.animationDuration = dur + "s";
      layer.appendChild(s);
      setTimeout(() => s.remove(), dur * 1000 + 200);
    }
    // 初始批量
    for (let i = 0; i < 6; i++) setTimeout(spawn, i * 700);
    setInterval(spawn, 1400);

    // 点击时迸发爱心
    document.addEventListener("click", (e) => {
      for (let i = 0; i < 5; i++) {
        const s = document.createElement("span");
        s.className = "fx-heart";
        s.textContent = "♥";
        s.style.left = e.clientX + "px";
        s.style.bottom = (innerHeight - e.clientY) + "px";
        s.style.fontSize = (12 + Math.random() * 16) + "px";
        s.style.color = colors[Math.floor(Math.random() * colors.length)];
        s.style.position = "fixed";
        const dur = 2 + Math.random() * 2;
        s.style.animationDuration = dur + "s";
        layer.appendChild(s);
        setTimeout(() => s.remove(), dur * 1000 + 200);
      }
    });
  }

  /* ---------------- ⑤ 滚动揭示 ---------------- */
  function buildReveal() {
    // 给主要区块打标记（React 异步渲染，需观察 DOM）
    // 注意：排除 .member-item 及其后代 —— 成员卡由 GSAP 在展开时做入场动画，
    // 若再叠加 fx-reveal 的 filter:blur 会导致展开后残留模糊。
    const sel = "#root section, #root .fans-card, #root [class*='card'], #root img, #root h1, #root h2";
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (en.isIntersecting) {
          en.target.classList.add("fx-in");
          io.unobserve(en.target);
        }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    const tagAndObserve = () => {
      document.querySelectorAll(sel).forEach((el) => {
        if (el.closest(".member-item")) return;          // 跳过成员卡内部
        if (el.classList.contains("fx-reveal")) return;
        el.classList.add("fx-reveal");
        io.observe(el);
      });
    };
    tagAndObserve();
    // React 持续渲染新节点，用 MutationObserver 补打标记
    const mo = new MutationObserver(() => tagAndObserve());
    const root = document.getElementById("root");
    if (root) mo.observe(root, { childList: true, subtree: true });
    // 10s 后停止观察变更以省性能
    setTimeout(() => mo.disconnect(), 10000);
  }

  /* ---------------- ⑤b 成员展开后平滑滚动入视野 ---------------- */
  function buildPanelScroll() {
    document.addEventListener("click", (e) => {
      const card = e.target.closest("#root .fans-card");
      if (!card) return;
      const img = card.querySelector("img");
      if (!img || !img.src.includes("newjeans")) return;
      // 展开动画约 600ms，待其结束后再滚动
      setTimeout(() => {
        const panel = card.nextElementSibling;
        if (panel && panel.offsetHeight > 60) {
          const r = panel.getBoundingClientRect();
          // 仅在面板超出视口下方时滚动
          if (r.bottom > innerHeight || r.top < 0) {
            panel.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "nearest" });
          }
        }
      }, 650);
    });
  }

  /* ---------------- ⑥ 顶部进度条 ---------------- */
  function buildProgress() {
    const bar = document.createElement("div");
    bar.id = "fx-progress";
    document.body.appendChild(bar);
    const update = () => {
      const st = document.documentElement.scrollTop || document.body.scrollTop;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (max > 0 ? (st / max) * 100 : 0) + "%";
    };
    addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---------------- ⑦ 交互磁吸（轻量） ---------------- */
  function buildMagnetic() {
    if (isTouch || prefersReduced) return;
    document.addEventListener("mousemove", (e) => {
      const el = e.target.closest("#root a, #root button, #root img");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / r.width;
      const dy = (e.clientY - cy) / r.height;
      el.style.transform = `translate(${dx * 8}px, ${dy * 8}px)`;
    }, { passive: true });
    document.addEventListener("mouseout", (e) => {
      const el = e.target.closest("#root a, #root button, #root img");
      if (el) el.style.transform = "";
    });
  }

  /* ---------------- ⑦c NMIXX / RESCENE 成员展开面板（注入层） ---------------- */
  // 数据：图文配对，结构对齐 React 的 newjeans 成员卡
  const NMIXX_MEMBERS = [
    { name: "Lily",    img: "images/nmixx/lily.jpg",    text: "来自澳洲的开朗袋鼠，随时随地舞蹈的诡马，也是我的宝宝👶" },
    { name: "Sullyoon",img: "images/nmixx/sullyoon.jpg",text: "天资惊人，美若天仙，也许她出生就知道自己很美吧，喜欢捏." },
    { name: "Kyujin",  img: "images/nmixx/kyujin.jpg",  text: "超级美俊的忙内，已经非常 pretty 了啊." },
    { name: "Haewon",  img: "images/nmixx/haewon.jpg",  text: "有担当的队长，全能无敌的存在." },
    { name: "Jiwoo",   img: "images/nmixx/jiwoo.jpg",   text: "一只可爱的小狗罢了，我一点都不爱，吗？" },
    { name: "Bae",     img: "images/nmixx/bae.jpg",     text: "姐姐你真的是直女吗，别钓我的宝宝了..." },
  ];
  const RESCENE_MEMBERS = [
    { name: "Woni",    img: "images/rescene/woni.png",    text: "很朴实心底很善良的女孩，可维纳斯还垂怜了她..." },
    { name: "Minami",  img: "images/rescene/minami.png",  text: "最勤劳最刻苦的典范，如今的成功是你应得的." },
    { name: "Zena",    img: "images/rescene/zena.png",    text: "真的公主啊," },
    { name: "Liv",     img: "images/rescene/liv.png",     text: "也是基本功很好的姐姐，音源不错的功劳最大," },
    { name: "May",     img: "images/rescene/May.png",     text: "你总给成员带来阳光，东京巨蛋一定能去成的。" },
  ];

  function buildMemberCard(m) {
    const card = document.createElement("div");
    card.className = "member-item";
    card.style.cssText = "text-align:center;border:1px solid rgba(202,233,245,0.2);border-radius:12px;padding:1.5rem 1rem;background-color:rgba(202,233,245,0.03)";
    const img = document.createElement("img");
    img.src = m.img;
    img.alt = m.name;
    img.loading = "lazy";
    img.style.cssText = "width:100%;max-width:180px;height:180px;object-fit:cover;border-radius:8px;margin-bottom:1rem";
    const h3 = document.createElement("h3");
    h3.className = "font-icelantic";
    h3.textContent = m.name;
    h3.style.cssText = "font-size:1.3rem;color:#FFF;text-transform:uppercase;letter-spacing:0.1rem;margin:0 0 0.5rem";
    const p = document.createElement("p");
    p.className = "font-space-mono";
    p.textContent = m.text;
    p.style.cssText = "font-size:0.8rem;color:rgba(255,255,255,0.65);line-height:1.6;margin:0";
    card.append(img, h3, p);
    return card;
  }

  function buildPanel(titleText, members) {
    const panel = document.createElement("div");
    panel.className = "fx-mem-panel";
    const title = document.createElement("div");
    title.className = "fx-mem-title";
    title.textContent = "✦ " + titleText + " ✦";
    const grid = document.createElement("div");
    grid.className = "fx-mem-grid";
    members.forEach(m => grid.appendChild(buildMemberCard(m)));
    panel.append(title, grid);
    return panel;
  }

  function togglePanel(panel) {
    const open = panel.classList.contains("is-open");
    if (open) {
      // 收起：先固定当前高度，再归零
      panel.style.height = panel.scrollHeight + "px";
      requestAnimationFrame(() => { panel.style.height = "0px"; });
      panel.classList.remove("is-open");
    } else {
      panel.style.height = panel.scrollHeight + "px";
      panel.classList.add("is-open");
      const done = (e) => {
        if (e.propertyName !== "height") return;
        panel.style.height = "auto";
        panel.removeEventListener("transitionend", done);
      };
      panel.addEventListener("transitionend", done);
      // 展开后若超出视口则平滑滚入
      setTimeout(() => {
        const r = panel.getBoundingClientRect();
        if (r.bottom > innerHeight || r.top < 0) {
          panel.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "nearest" });
        }
      }, 560);
    }
  }

  function setHint(card, isOpen) {
    const ps = card.querySelectorAll("p.font-space-mono");
    const hint = ps[ps.length - 1]; // 最后一个 p 为提示行
    if (!hint) return;
    const desired = isOpen ? "▼ 点击收起成员" : "▶ 点击展开成员";
    // 仅在文案变化时写入，否则会触发 childList 变更 → MutationObserver 死循环
    if (hint.textContent !== desired) hint.textContent = desired;
  }

  function enhanceFansCards() {
    const cards = document.querySelectorAll("#root .fans-card");
    if (!cards.length) return;
    const grid = cards[0].parentElement;
    // 第三张组合卡 group3 即 RESCENE；nmixx 各自挂成员面板（newjeans 由 React 自带）
    const defs = [
      { match: "nmixx",  title: "NMIXX Members",   members: NMIXX_MEMBERS },
      { match: "group3", title: "RESCENE Members", members: RESCENE_MEMBERS },
    ];
    cards.forEach((card) => {
      const img = card.querySelector("img");
      const src = img ? img.getAttribute("src") : "";
      const def = src && defs.find(d => src.indexOf(d.match) !== -1);
      if (!def) return;
      let panel = card.nextElementSibling;
      if (!panel || !panel.classList.contains("fx-mem-panel")) {
        panel = buildPanel(def.title, def.members);
        card.insertAdjacentElement("afterend", panel);
        card.addEventListener("click", () => {
          togglePanel(panel);
          setHint(card, panel.classList.contains("is-open"));
        });
      }
      // React 重渲染会重置提示 <p>，每次同步（仅在文案变化时写入，避免死循环）
      setHint(card, panel.classList.contains("is-open"));
    });
    // GROUP 板块下方注入 Superstar 板块
    ensureSuperstar(grid);
  }

  /* ---------------- ⑦d Superstar 板块（喜欢的个人） ---------------- */
  // 上方 group 出现过的成员：只列名字，点击回到她的介绍并闪烁照片
  const SUPERSTAR_LINKS = [
    { label: "minji",    member: "Minji" },
    { label: "haerin",   member: "Haerin" },
    { label: "lily",     member: "Lily" },
    { label: "sullyoon", member: "Sullyoon" },
    { label: "woni",     member: "Woni" },
  ];
  const SUPERSTAR_GROUPS = [
    { title: "China", people: [
      { name: "Asen",    img: "images/superstar/Asen.jpg",    text: "来自我老家的中文说唱top，唯一有机会改变中国音乐圈的人之一" },
      { name: "GALI",    img: "images/superstar/GALI.jpg",    text: "帅哥说唱代表，中文说唱圈唯一又有颜值又有技术又有审美的人" },
      { name: "蛋堡",     img: "images/superstar/蛋堡.jpg",     text: "古早人物了，中文说唱圈OG，作品经久不衰" },
      { name: "方大同",   img: "images/superstar/方大同.jpg",   text: "他的伟大无需多言，R.I.P" },
      { name: "周杰伦",   img: "images/superstar/周杰伦.jpg",   text: "其实我不太想把他加入我目前喜爱的明星或者歌手行列，但我永远不会忘记以前用 QQ音乐时，打开歌单播放第一首歌永远是周杰伦，现在用网易云了，再也听不见你的声音了，可你对我的影响依然深远" },
      { name: "马嘉祺",   img: "images/superstar/马嘉祺.jpg",   text: "内娱影响力第一人，自行车坐垫热销榜第一名，我声明：我是马嘉祺爸爸粉，永远都想当马哥的爸爸，希望马哥能喊我声爹" },
    ]},
    { title: "kr/jp", people: [
      { name: "藤井风",        img: "images/superstar/藤井风.jpg",   text: "日本流行天王，你是我放学后写作业时最喜欢听的歌手，让我能沉浸思考，谢谢你" },
      { name: "Vaundy",        img: "images/superstar/Vaundy.png",   text: "不知该不该叫你一声新生代，但你确实已经走起了，恐怖的天赋啊" },
      { name: "吴世勋(TYLOO)",  img: "images/superstar/吴世勋.png",   text: "亚洲第一帅，唯一比我帅的三个男人之一" },
      { name: "Jay Park",      img: "images/superstar/Jay Park.jpg", text: "韩国hiphop帅哥中最强的，虽然你现在拉完了，但带的团歌曲质量让我回想到了你的巅峰，继续带团吧" },
    ]},
    { title: "Western", people: [
      { name: "kanye west",       img: "images/superstar/kanyewest.png",          text: "爸爸，我是侃孝子你聋吗？" },
      { name: "ASAP Rocky",       img: "images/superstar/ASAP Rocky.jpg",         text: "地下先驱者，谁不知那首fation killer，现在就安心养老吧，对蕾哈娜好点" },
      { name: "Drake",            img: "images/superstar/Drake.jpg",              text: "冰男孩闹麻了，芝加哥最豪之人，不求回到takecare时期，回到morelife就行" },
      { name: "Don Toliver",      img: "images/superstar/Don Toliver.png",        text: "欧美乐坛以后的顶梁柱，现在还不够格，但多出几张专就够了，我求了" },
      { name: "Yeat",             img: "images/superstar/Yeat.jpg",               text: "地下紧身视觉系穿搭玩少粉丝别不服，Yeat>carti" },
      { name: "21 savage",        img: "images/superstar/21 savage.jpg",          text: "雅，文艺，黑人rapper中的研究生" },
      { name: "The weekend",      img: "images/superstar/The Weekend.jpg",        text: "欧美目前的天王" },
      { name: "Lauv",             img: "images/superstar/Lauv.jpg",               text: "六公主的音乐就是用来放松的啊" },
      { name: "Post malone",      img: "images/superstar/Post Malone.png",        text: "天王×2" },
      { name: "SZA",              img: "images/superstar/SZA.jpg",                text: "R&B 天后" },
      { name: "Charli xcx",       img: "images/superstar/Charli XCX.jpg",         text: "欧美 Hyperpop 女王，将小众曲风发扬光大，引领潮流" },
      { name: "Sabrina Carpenter",img: "images/superstar/Sabrina Carpenter.jpg",  text: "匠妹欧美第一甜！！！" },
      { name: "Nettspend",        img: "images/superstar/nettspend.png",          text: "udg最美ts，你应该能秒一亿个极品贵公子" },
      { name: "Ken carson",       img: "images/superstar/Ken carson.jpg",         text: "有点同质化，但我还真就吃这套，你能创新就创新，创新不了就做一辈子匪帮夜店歌吧，新专在我看来其实还行" },
      { name: "fakemink",         img: "images/superstar/fakemink.jpg",           text: "也是同质化，但那个声音毕竟是你的特色招牌，新专也还行吧" },
      { name: "Nine Vicious",     img: "images/superstar/Nine Vicious.png",       text: "九宝牛逼，加油，你也能冲出地下" },
      { name: "Che",              img: "images/superstar/Che.png",                text: "你也能秒杀 Carti" },
      { name: "Osamason",         img: "images/superstar/Osamason.png",           text: "是你将我带入失真rage，我的引路人，respect" },
      { name: "slayr",            img: "images/superstar/slayr.png",              text: "新生代之光，专辑已循环上千遍" },
      { name: "莱昂纳多",          img: "images/superstar/莱昂纳多.png",            text: "欧美第二帅，比我帅的三个人之一" },
      { name: "汤姆克鲁斯",        img: "images/superstar/汤姆克鲁斯.png",          text: "欧美第一帅，比我帅的三个人之一" },
    ]},
    { title: "二次元", people: [
      { name: "雪之下雪乃",  img: "images/superstar/雪之下雪乃.png",  text: "我的入坑番角色，刚入宅时遇见了你，永远的白月光" },
      { name: "四宫辉夜",    img: "images/superstar/四宫辉夜.png",    text: "虽然你已经是人妻了，但你的性格是我最喜欢的一款，祝你幸福" },
      { name: "八奈见杏菜",  img: "images/superstar/八奈见杏菜.png",  text: "老八啊老八啊，别被老马偷家了，长点心吧，老八党有要输的趋势啊" },
    ]},
    { title: "Game", people: [
      { name: "zmjjkk",    img: "images/superstar/zmjjkk.png",    text: "我是老E美了，你可以说我是冠军粉，但经历了25年到26年初的持续失利，我一直不离不弃，康神一直都是我的精神图腾，我只能说，没有人会真的讨厌这个富有少年朝气和激情的少年，继续加油啊，上海冠军赛冲一冲" },
      { name: "niko",      img: "images/superstar/niko.png",      text: "其实我喜欢CS中的很多选手，但只有 falcon 赢得时候才能感受到快乐，输的时候才会难受，目前也圆梦Major了，话说我之前想做一个 niko 已经多久没拿冠军了的计时网站，现在看来做的意义不大了，以后养老，能多打几年就打几年吧，希望他打一辈子cs" },
      { name: "showmaker", img: "images/superstar/showmaker.png", text: "我是看奎桑提圣经入坑的，那时候 AI秀妹刚兴起，就了解到了他的励志故事，当然现在在 DK 当区，估计已经没心气了吧，但 ENC被保送了，有世界赛了，那我就得支持 DK了" },
    ]},
  ];
  // 雷点板块：名称 + 理由，不配图
  const LANDMINES = [
    { name: "Taylor Swift",          reason: "恶臭的bus" },
    { name: "Gunna孝子",              reason: "Gunna做人没得说" },
    { name: "Lisa单推",               reason: "疯马秀大气女人，没榜上富豪的失败者，四人solo中最水之人，猜猜你和公交车谁更脏" },
    { name: "玩少死忠",               reason: "不否认你爹歌还行，但你爹就是纯乐器，你必须承认你爹的头顶不穿Yeat和Che的鞋底" },
    { name: "b站/抖音说唱享受者",      reason: "卦者灵风，老番茄，赛文凯这种，你能听下去也是神人" },
    { name: "时代少年团及衍生",        reason: "除了和我一样马嘉祺爸爸粉" },
    { name: "虞书欣",                 reason: "好做作，好大气，好恶心" },
    { name: "白男",                   reason: "鹿姚99" },
    { name: "ILLIT",                  reason: "终身死敌" },
    { name: "鲸礼双担",               reason: "你是纯sb" },
    { name: "方时赫梦女",             reason: "你还是人类吗" },
  ];
  const LANDMINE_CLOSING = "我喜欢的人，不代表我赞同他的所有举动和精神面貌或者是三观，部分人比如kanye，他确实争议较大，也有不对的举动，但希望能体谅，毕竟他确实确诊了心理障碍，而且我爱的是old kanye.如有雷点相碰的，那还是不扩列了，如果你不是雷我爱的人，只是观感不好或者一般，我相信我们也会有交流的空间，如有兴趣相仿的，那我们是挚友啊！！！";
  // 成员 → 所在组合卡（用于跳转展开）
  const MEMBER_GROUP = {
    Minji: "newjeans", Hanni: "newjeans", Haerin: "newjeans", Danielle: "newjeans", Hyein: "newjeans",
    Lily: "nmixx", Sullyoon: "nmixx", Kyujin: "nmixx", Haewon: "nmixx", Jiwoo: "nmixx", Bae: "nmixx",
    Woni: "group3", Minami: "group3", Zena: "group3", Liv: "group3", May: "group3",
  };

  function findGroupCard(groupId) {
    const cards = document.querySelectorAll("#root .fans-card");
    for (const c of cards) {
      const img = c.querySelector("img");
      const s = img ? img.getAttribute("src") : "";
      if (s && s.indexOf(groupId) !== -1) return c;
    }
    return null;
  }
  function findMemberItem(name) {
    const want = name.toLowerCase();
    for (const it of document.querySelectorAll("#root .member-item")) {
      const h = it.querySelector("h3");
      if (h && h.textContent.trim().toLowerCase() === want) return it;
    }
    return null;
  }
  function isPanelOpen(card) {
    const panel = card.nextElementSibling;
    return !!(panel && panel.offsetHeight > 60);
  }
  function goToMember(name) {
    const gid = MEMBER_GROUP[name];
    if (!gid) return;
    const card = findGroupCard(gid);
    if (!card) return;
    // 面板未展开则先展开（newjeans 走 React，nmixx/group3 走注入逻辑）
    if (!isPanelOpen(card)) card.click();
    // 展开动画约 600ms，之后定位成员并闪烁（带重试，等待 DOM 就绪）
    const tryFlash = (attempts) => {
      const target = findMemberItem(name);
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
        target.classList.remove("fx-flash");
        void target.offsetWidth; // 强制 reflow 以重启动画
        target.classList.add("fx-flash");
        setTimeout(() => target.classList.remove("fx-flash"), 2400);
      } else if (attempts > 0) {
        setTimeout(() => tryFlash(attempts - 1), 120);
      }
    };
    setTimeout(() => tryFlash(8), 650);
  }

  function buildSuperstar() {
    const sec = document.createElement("section");
    sec.className = "fx-superstar";
    const head = document.createElement("div");
    head.className = "fx-superstar-head";
    const starA = document.createElement("span"); starA.className = "fx-star"; starA.textContent = "★";
    const title = document.createElement("h2"); title.className = "fx-superstar-title"; title.textContent = "superstar";
    const starB = document.createElement("span"); starB.className = "fx-star"; starB.textContent = "★";
    head.append(starA, title, starB);
    const sub = document.createElement("p");
    sub.className = "fx-superstar-sub";
    sub.textContent = "我喜欢的个人 · 点击名字回到她的介绍";
    const linkRow = document.createElement("div");
    linkRow.className = "fx-name-row";
    SUPERSTAR_LINKS.forEach(o => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "fx-chip fx-chip--link";
      b.textContent = o.label;
      b.addEventListener("click", (e) => { e.stopPropagation(); goToMember(o.member); });
      linkRow.appendChild(b);
    });
    sec.append(head, sub, linkRow);
    SUPERSTAR_GROUPS.forEach(g => {
      const block = document.createElement("div");
      block.className = "fx-sub-block";
      const h = document.createElement("h3");
      h.className = "fx-sub-title";
      h.textContent = g.title;
      const grid = document.createElement("div");
      grid.className = "fx-star-grid";
      g.people.forEach(p => grid.appendChild(buildStarCard(p)));
      block.append(h, grid);
      sec.appendChild(block);
    });
    return sec;
  }
  // 单个角色卡：照片 + 名字 + 可展开简介（点击照片展开）
  function buildStarCard(p) {
    const card = document.createElement("div");
    card.className = "fx-star-card";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fx-star-photo-btn";
    const img = document.createElement("img");
    img.className = "fx-star-photo";
    img.src = p.img;
    img.alt = p.name;
    img.loading = "lazy";
    img.decoding = "async";
    const name = document.createElement("span");
    name.className = "fx-star-name";
    name.textContent = p.name;
    const hint = document.createElement("span");
    hint.className = "fx-star-hint";
    hint.textContent = "▶ 简介";
    btn.append(img, name, hint);
    const intro = document.createElement("div");
    intro.className = "fx-star-intro";
    const txt = document.createElement("p");
    txt.textContent = p.text;
    intro.appendChild(txt);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = card.classList.toggle("is-open");
      hint.textContent = open ? "▼ 收起" : "▶ 简介";
      if (open) {
        intro.style.height = intro.scrollHeight + "px";
        const done = (ev) => {
          if (ev.propertyName !== "height") return;
          intro.style.height = "auto";
          intro.removeEventListener("transitionend", done);
        };
        intro.addEventListener("transitionend", done);
      } else {
        intro.style.height = intro.scrollHeight + "px";
        requestAnimationFrame(() => { intro.style.height = "0px"; });
      }
    });
    card.append(btn, intro);
    return card;
  }
  // 雷点板块：炸弹图标 + 标题 + 名称&理由（不配图）+ 结语 + 闪闪发光行
  function buildLandmine() {
    const sec = document.createElement("section");
    sec.className = "fx-landmine";
    const head = document.createElement("div");
    head.className = "fx-landmine-head";
    const bomb = document.createElement("span");
    bomb.className = "fx-bomb";
    bomb.textContent = "💣";
    const title = document.createElement("h2");
    title.className = "fx-landmine-title";
    title.textContent = "雷点";
    head.append(bomb, title);
    const grid = document.createElement("div");
    grid.className = "fx-mine-grid";
    LANDMINES.forEach(o => {
      const item = document.createElement("div");
      item.className = "fx-mine-item";
      const n = document.createElement("div");
      n.className = "fx-mine-name";
      n.textContent = o.name;
      const r = document.createElement("div");
      r.className = "fx-mine-reason";
      r.textContent = o.reason;
      item.append(n, r);
      grid.appendChild(item);
    });
    const closing = document.createElement("p");
    closing.className = "fx-landmine-closing";
    closing.textContent = LANDMINE_CLOSING;
    const sparkle = document.createElement("div");
    sparkle.className = "fx-sparkle-line";
    sparkle.innerHTML = "<span class='fx-spark'>✦</span> 期待与你相遇。 <span class='fx-spark'>✦</span>";
    sec.append(head, grid, closing, sparkle);
    return sec;
  }
  // 扩列传送门：门图标 + 标题 + 小字（点击门 → 退回首页并点扩列图标 → 原生密码界面，密码 friend）
  function buildPortal() {
    const sec = document.createElement("section");
    sec.className = "fx-portal";
    const door = document.createElement("button");
    door.type = "button";
    door.className = "fx-door-btn";
    door.setAttribute("aria-label", "扩列传送门");
    door.textContent = "🚪";
    const title = document.createElement("h2");
    title.className = "fx-portal-title";
    title.textContent = "扩列传送门";
    const sub = document.createElement("p");
    sub.className = "fx-portal-sub";
    sub.textContent = "请找站主获取扩列密码。";
    door.addEventListener("click", (e) => { e.stopPropagation(); goToContact(); });
    sec.append(door, title, sub);
    return sec;
  }
  // 点击传送门：退回首页 → 点击第 5 个(扩列)图标 → 进入原生密码界面
  function goToContact() {
    const back = Array.from(document.querySelectorAll("#root button"))
      .find(b => /back/i.test(b.textContent || ""));
    if (back) back.click();
    let tries = 0;
    const tick = () => {
      const btn = Array.from(document.querySelectorAll("#root button"))
        .find(b => (b.textContent || "").includes("扩列"));
      if (btn) { btn.click(); }
      else if (tries++ < 25) { setTimeout(tick, 80); }
    };
    setTimeout(tick, 160);
  }
  // 扩列板块二维码数据
  const QR_ITEMS = [
    { name: "微信", img: "images/扩列/微信.png" },
    { name: "QQ",   img: "images/扩列/qq.png" },
    { name: "B站",  img: "images/扩列/b站.png" },
    { name: "抖音", img: "images/扩列/抖音.png" },
  ];
  function buildQrSection() {
    const wrap = document.createElement("div");
    wrap.className = "fx-qr-wrap";
    const tip = document.createElement("p");
    tip.className = "fx-qr-tip";
    tip.textContent = "扫码加我，期待与你相遇～";
    const grid = document.createElement("div");
    grid.className = "fx-qr-grid";
    QR_ITEMS.forEach(o => {
      const card = document.createElement("div");
      card.className = "fx-qr-card";
      const img = document.createElement("img");
      img.className = "fx-qr-img";
      img.src = o.img;
      img.alt = o.name + "二维码";
      img.loading = "lazy";
      img.decoding = "async";
      const name = document.createElement("div");
      name.className = "fx-qr-name";
      name.textContent = o.name;
      card.append(img, name);
      grid.appendChild(card);
    });
    wrap.append(tip, grid);
    return wrap;
  }
  // 把二维码精美排版注入扩列板块（原生 contact 占位页）
  function enhanceContactPage() {
    const h1s = document.querySelectorAll("#root h1");
    for (const h1 of h1s) {
      if (h1.textContent.trim() !== "扩列") continue;
      const ov = h1.parentElement;
      if (!ov || ov.dataset.fxContact) continue;
      ov.dataset.fxContact = "1";
      // 隐藏"建设中"提示
      ov.querySelectorAll("p").forEach(p => {
        if ((p.textContent || "").includes("建设中")) p.style.display = "none";
      });
      if (!ov.querySelector(".fx-qr-wrap")) {
        const backBtn = ov.querySelector("button");
        const qr = buildQrSection();
        if (backBtn) backBtn.insertAdjacentElement("beforebegin", qr);
        else ov.appendChild(qr);
        ov.style.justifyContent = "flex-start";
        ov.style.paddingTop = "5rem";
        ov.style.overflowY = "auto";
      }
    }
  }
  function buildContactPage() {
    let raf = 0;
    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; enhanceContactPage(); });
    };
    enhanceContactPage();
    const mo = new MutationObserver(schedule);
    const root = document.getElementById("root");
    if (root) mo.observe(root, { childList: true, subtree: true });
  }
  function ensureSuperstar(grid) {
    if (!grid || !grid.parentElement) return;
    if (grid.parentElement.querySelector(".fx-superstar-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "fx-superstar-wrap";
    wrap.append(buildSuperstar(), buildLandmine(), buildPortal());
    grid.insertAdjacentElement("afterend", wrap);
  }

  /* ---------------- ⑦e 手机端背景视频切换 ---------------- */
  function buildMobileBg() {
    const isMobile = () => window.matchMedia("(max-width: 820px)").matches;
    // 首页背景视频 = 非 fans-intro 的那个 video
    function findHomeBgVideo() {
      for (const v of document.querySelectorAll("video")) {
        const sEl = v.querySelector("source");
        const s = (sEl ? sEl.getAttribute("src") : "") || v.currentSrc || v.getAttribute("src") || "";
        if (s && s.indexOf("fans-intro") === -1) return v;
      }
      return null;
    }
    function sync() {
      const v = findHomeBgVideo();
      if (!v) return;
      const want = isMobile() ? "手机端背景.mp4" : "vortex.mp4";
      const sEl = v.querySelector("source");
      const cur = (sEl ? sEl.getAttribute("src") : v.getAttribute("src")) || "";
      if (cur.split("/").pop() === want) return; // 已是目标，避免重复 load
      const url = "video/" + want;
      if (sEl) sEl.setAttribute("src", url); else v.setAttribute("src", url);
      v.load();
      v.play().catch(() => {});
    }
    let raf = 0;
    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; sync(); });
    };
    sync();
    const mo = new MutationObserver(schedule);
    const root = document.getElementById("root");
    if (root) mo.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
    window.addEventListener("resize", schedule);
  }

  function buildGroupMembers() {
    // 用 rAF 合并多次变更回调，避免在 React 渲染密集时反复扫描 DOM
    let raf = 0;
    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; enhanceFansCards(); });
    };
    enhanceFansCards();
    // React 异步渲染，持续观察 fans 卡片出现（页面来回切换时重新注入）
    const mo = new MutationObserver(schedule);
    const root = document.getElementById("root");
    if (root) mo.observe(root, { childList: true, subtree: true });
  }

  /* ---------------- ⑧ 视频守护：确保 intro 视频流畅播完 ---------------- */
  function buildVideoAssist() {
    let watched = null;            // 当前正在守护的 video 元素
    let lastT = -1, stallSince = 0, poll = null, endedHandler = null;

    function detach() {
      if (watched) {
        if (endedHandler) watched.removeEventListener("ended", endedHandler);
        watched = null;
      }
      if (poll) { clearInterval(poll); poll = null; }
      window.__fxSetHeavyPaused(false);   // 视频结束/移除，恢复背景特效
    }

    function attach(v) {
      detach();
      watched = v;
      window.__fxSetHeavyPaused(true);    // 暂停重特效，把主线程让给视频解码
      try { v.muted = true; v.preload = "auto"; v.playsInline = true; } catch (e) {}
      const tryPlay = () => { v.play().catch(() => {}); };
      tryPlay();
      endedHandler = () => { /* React 会关闭覆盖层 */ detach(); };
      v.addEventListener("ended", endedHandler);
      v.addEventListener("error", detach);

      lastT = -1; stallSince = 0;
      poll = setInterval(() => {
        if (!watched || !watched.isConnected) { detach(); return; }
        // 已暂停（非用户手动）则尝试恢复
        if (watched.paused) { tryPlay(); return; }
        // 卡顿自愈：currentTime 长时间不前进则 nudge
        const ct = watched.currentTime;
        if (ct === lastT) {
          stallSince += 1;
          if (stallSince >= 3) { stallSince = 0; tryPlay(); }
        } else { stallSince = 0; }
        lastT = ct;
        // 已到末尾但 ended 未触发：显式 nudge 一次
        if (watched.duration && ct >= watched.duration - 0.1) { tryPlay(); }
      }, 400);
    }

    // 只守护 fans-intro 视频（首页 vortex 是循环背景视频，不处理）
    function findIntroVideo() {
      const vs = document.querySelectorAll("video");
      for (const v of vs) {
        const src = v.currentSrc || v.src || (v.querySelector("source") || {}).src || "";
        if (src.includes("fans-intro")) return v;
      }
      return null;
    }

    // 持续探测 intro 视频出现（React 异步渲染）
    const mo = new MutationObserver(() => {
      const v = findIntroVideo();
      if (v && v !== watched) attach(v);
      if (!v && watched) detach();
    });
    const root = document.getElementById("root");
    if (root) mo.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
    // 初始探测
    setTimeout(() => { const v = findIntroVideo(); if (v) attach(v); }, 1500);
    // 页面切换/隐藏时也暂停视频以避免后台卡顿
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && watched && !watched.paused) watched.pause();
    });
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    buildLoader();
    buildBackground();
    buildCursor();
    buildHearts();
    buildProgress();
    buildReveal();
    buildPanelScroll();
    buildMagnetic();
    buildGroupMembers();
    buildMobileBg();
    buildContactPage();
    buildVideoAssist();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
