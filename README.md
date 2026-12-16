# Gh0stn0te
My personal website
## Next.js 和静态版开发环境

推荐 Node 24，使用 npm ci 按锁文件安装依赖。

- npm run dev:next 启动 Next.js，npm run build:next 构建，npm start 预览。Vercel 使用 vercel.json 中的 Next.js 构建命令。
- npm run dev 启动 Vite，npm run build 生成可直接上传的 release，npm run preview 预览。压缩包需另行同步。
- npm run typecheck 检查类型。构建后运行 npm run test:e2e 使用本机 Chrome 测试 Next.js。测试静态版时在 PowerShell 中先设置 $env:STATIC_SITE="1"。
- Tailwind 4 保留既有全局样式，未启用 Preflight。两套构建均可直接导入 .glsl、.vert、.frag 字符串。
- 组件按需添加，示例为 npx shadcn add @react-bits/BlurText-TS-TW、npx shadcn add @aceternity/spotlight、npx shadcn add @magicui/shimmer-button。
- Spline 使用 @splinetool/react-spline 加载场景。Lenis、Motion、R3F 和 Spline 按页面需要引入。ScrollTrigger 从 gsap/ScrollTrigger 导入并在客户端注册。
- 上线前核实素材授权和托管额度。现有口令在浏览器校验，不能保护私密文件。
## 互动组件与素材

- 首页点击胶片标题切换单段循环和连播。播放器左右拖动唱片可定位，点击播放模式切换顺序、单曲或随机。
- 作品页按照片原比例展示，支持方向键和滑动翻页。口令钥匙与唱片使用 Three.js 和 React Three Fiber。
- 保留了组件源文件。属性标题使用 React Bits BlurText（https://reactbits.dev/r/BlurText-TS-TW.json），口令界面使用 Aceternity Spotlight（https://ui.aceternity.com/registry/spotlight.json）和 Magic UI Shimmer Button（https://magicui.design/r/shimmer-button.json）。
