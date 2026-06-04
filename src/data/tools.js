// 工具注册表 —— 新增工具时只改这里 + 加一个对应页面即可。
// slug 必须和 src/pages/ 下的文件名一致（不含 .astro）。
// cat 必须是下面 categories 里的 id 之一。

export const categories = [
  { id: 'css', zh: 'CSS 工具', en: 'CSS' },
  { id: 'color', zh: '颜色工具', en: 'Color' },
  { id: 'data', zh: '数据 / 编码', en: 'Data & Encoding' },
  { id: 'gen', zh: '生成器', en: 'Generators' },
];

export const tools = [
  {
    slug: 'css-gradient-generator',
    title: 'CSS Gradient Generator',
    zh: 'CSS 渐变生成器',
    desc: 'Build linear & radial CSS gradients visually and copy the code.',
    emoji: '🌈',
    cat: 'css',
    keywords: 'css gradient generator, linear gradient, radial gradient css',
  },
  {
    slug: 'box-shadow-generator',
    title: 'Box Shadow Generator',
    zh: 'Box Shadow 生成器',
    desc: 'Craft layered CSS box-shadows with live preview and instant copy.',
    emoji: '🌑',
    cat: 'css',
    keywords: 'box shadow generator, css box-shadow, drop shadow css',
  },
  {
    slug: 'glassmorphism-generator',
    title: 'Glassmorphism Generator',
    zh: '毛玻璃效果生成器',
    desc: 'Generate frosted glass (glassmorphism) CSS with blur and transparency.',
    emoji: '🧊',
    cat: 'css',
    keywords: 'glassmorphism generator, frosted glass css, backdrop-filter blur',
  },
  {
    slug: 'border-radius-generator',
    title: 'Border Radius Generator',
    zh: '圆角生成器',
    desc: 'Create simple or fancy organic border-radius shapes and copy the CSS.',
    emoji: '⬛',
    cat: 'css',
    keywords: 'border radius generator, css border-radius, blob shape generator',
  },
  {
    slug: 'cubic-bezier-generator',
    title: 'Cubic Bezier Generator',
    zh: '缓动曲线生成器',
    desc: 'Design CSS easing curves by dragging handles, preview the animation, copy the code.',
    emoji: '📈',
    cat: 'css',
    keywords: 'cubic bezier generator, css easing, animation timing function, ease curve',
  },
  {
    slug: 'css-clamp-generator',
    title: 'CSS Clamp Generator',
    zh: 'CSS clamp 流式字号',
    desc: 'Generate fluid, responsive font sizes with CSS clamp() between two viewport widths.',
    emoji: '🔡',
    cat: 'css',
    keywords: 'css clamp generator, fluid typography, responsive font size css, clamp calculator',
  },
  {
    slug: 'px-to-rem-converter',
    title: 'PX to REM Converter',
    zh: 'PX ↔ REM 转换',
    desc: 'Convert px to rem and back based on your root font size, with a quick reference table.',
    emoji: '📐',
    cat: 'css',
    keywords: 'px to rem, rem to px, px rem converter, css unit converter',
  },
  {
    slug: 'color-palette-generator',
    title: 'Color Palette Generator',
    zh: '配色方案生成器',
    desc: 'Generate harmonious color palettes and export hex codes in one click.',
    emoji: '🎨',
    cat: 'color',
    keywords: 'color palette generator, color scheme, hex color generator',
  },
  {
    slug: 'color-converter',
    title: 'Color Converter (HEX/RGB/HSL)',
    zh: '颜色格式转换',
    desc: 'Convert colors between HEX, RGB and HSL with a live picker and copy buttons.',
    emoji: '🌈',
    cat: 'color',
    keywords: 'hex to rgb, rgb to hex, hsl converter, color code converter',
  },
  {
    slug: 'json-formatter',
    title: 'JSON Formatter & Validator',
    zh: 'JSON 格式化',
    desc: 'Beautify, minify and validate JSON instantly. Pretty-print with one click.',
    emoji: '📋',
    cat: 'data',
    keywords: 'json formatter, json validator, json beautifier, format json online',
  },
  {
    slug: 'regex-tester',
    title: 'Regex Tester',
    zh: '正则测试',
    desc: 'Test regular expressions live with highlighted matches and groups.',
    emoji: '🔍',
    cat: 'data',
    keywords: 'regex tester, regular expression tester, regex online, test regex',
  },
  {
    slug: 'base64-encoder',
    title: 'Base64 Encode / Decode',
    zh: 'Base64 编解码',
    desc: 'Encode text to Base64 or decode it back, instantly and in your browser.',
    emoji: '🔁',
    cat: 'data',
    keywords: 'base64 encode, base64 decode, base64 converter online',
  },
  {
    slug: 'url-encoder',
    title: 'URL Encoder / Decoder',
    zh: 'URL 编解码',
    desc: 'Encode or decode URLs and query parameters instantly in your browser.',
    emoji: '🔗',
    cat: 'data',
    keywords: 'url encoder, url decoder, percent encoding, encode url online',
  },
  {
    slug: 'jwt-decoder',
    title: 'JWT Decoder',
    zh: 'JWT 解码',
    desc: 'Decode a JSON Web Token to inspect its header and payload. No data leaves your browser.',
    emoji: '🪪',
    cat: 'data',
    keywords: 'jwt decoder, decode jwt, json web token decoder, jwt parser',
  },
  {
    slug: 'hash-generator',
    title: 'Hash Generator (SHA)',
    zh: 'Hash 生成器',
    desc: 'Generate SHA-1, SHA-256, SHA-384 and SHA-512 hashes from any text.',
    emoji: '🔐',
    cat: 'data',
    keywords: 'sha256 generator, hash generator, sha512 online, sha1 hash',
  },
  {
    slug: 'lorem-ipsum-generator',
    title: 'Lorem Ipsum Generator',
    zh: 'Lorem Ipsum 生成器',
    desc: 'Generate placeholder text by paragraphs, sentences or words and copy it.',
    emoji: '📝',
    cat: 'gen',
    keywords: 'lorem ipsum generator, placeholder text, dummy text generator',
  },
  {
    slug: 'uuid-generator',
    title: 'UUID Generator',
    zh: 'UUID 生成器',
    desc: 'Generate random v4 UUIDs in bulk and copy them with one click.',
    emoji: '🆔',
    cat: 'gen',
    keywords: 'uuid generator, guid generator, generate uuid v4 online',
  },
];

// 按分类分组，供首页分区渲染
export function toolsByCategory() {
  return categories.map((c) => ({
    ...c,
    items: tools.filter((t) => t.cat === c.id),
  }));
}

export const SITE_NAME = 'DevTools Box';
export const SITE_TAGLINE = 'Free, fast, no-signup tools for front-end developers.';
