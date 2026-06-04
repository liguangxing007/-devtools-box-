import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// TODO: 部署后改成你的真实域名，sitemap 和 canonical 会用到
const SITE = 'https://devtools-box.example.com';

export default defineConfig({
  site: SITE,
  integrations: [tailwind()],
});
