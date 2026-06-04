# DevTools Box 🧰

面向前端开发者的免费在线工具站。Astro + Tailwind 构建,**纯静态、纯前端**(每个工具都在浏览器里跑,零后端、零 API 成本),SEO 友好。

> 商业逻辑:靠工具的搜索流量(每个工具一个独立 SEO 页面)做自然流量,后期接广告 / 联盟 / 引流到你的付费产品(模板等)。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产物在 dist/，纯静态
npm run preview  # 本地预览构建产物
```

## 部署(推荐 Vercel,免费)

1. 把这个文件夹推到 GitHub。
2. Vercel → New Project → 选这个仓库 → 它会自动识别 Astro,直接 Deploy。
3. 绑定你自己的域名后,**两处改成真实域名**:
   - `astro.config.mjs` 里的 `SITE`
   - `public/robots.txt` 里的 `Sitemap:` 地址
4. 部署后去 **Google Search Console** 提交 `https://你的域名/sitemap.xml`,开始收录。

> Netlify / Cloudflare Pages 同理,都是零配置识别 Astro。

## 加一个新工具(3 步)

1. 在 `src/data/tools.js` 的数组里加一项(slug、标题、描述、emoji、keywords)。
2. 在 `src/pages/` 下新建 `<slug>.astro`,直接复制一个现有工具页改。
3. 完成 —— 首页卡片、顶部导航、sitemap 会自动收录(都读 `tools.js`)。

## 当前工具(v1)

- 🌈 CSS Gradient Generator
- 🌑 Box Shadow Generator
- 🧊 Glassmorphism Generator
- ⬛ Border Radius Generator
- 🎨 Color Palette Generator
- 📋 JSON Formatter & Validator
- 🔍 Regex Tester
- 📈 Cubic Bezier Generator
- 🔁 Base64 Encode / Decode
- 📐 PX ↔ REM Converter
- 🔗 URL Encoder / Decoder
- 🌈 Color Converter (HEX/RGB/HSL)
- 🪪 JWT Decoder
- 📝 Lorem Ipsum Generator
- 🆔 UUID Generator
- 🔐 Hash Generator (SHA)
- 🔡 CSS Clamp Generator

## 下一批可加(都是高搜索量、纯前端)

favicon 生成、OG 图生成、Markdown 预览、cron 表达式解释器、
Tailwind ↔ CSS 互转、图片转 Base64、时间戳转换。

## 变现路线(按顺序)

1. 工具铺到 15–20 个 → 持续提交 sitemap,等 SEO 起量(2–4 个月)。
2. 流量起来后挂 Google AdSense。
3. 在工具页侧边/底部放联盟链接(托管、IDE、设计工具)。
4. 用工具流量给你自己的**落地页模板**导流(站内放入口)。
