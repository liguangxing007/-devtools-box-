import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// 部署到 Vercel 的子域名。以后绑自定义域名时改这一行即可。
const SITE = 'https://devtools-box.vercel.app';

export default defineConfig({
  site: SITE,
  integrations: [tailwind()],
});
