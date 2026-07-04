import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://infinity22propertyaccountants.deepmindworks.com',
  integrations: [sitemap()],
  prefetch: true,
  compressHTML: true,
  trailingSlash: 'always'
});
