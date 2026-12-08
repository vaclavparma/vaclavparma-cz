// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://vaclavparma.cz',
  trailingSlash: 'never',
  build: {
    format: 'preserve',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [sitemap()],
});
