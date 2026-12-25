// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import markdown from './markdown/index.mjs';

// getpickleballers.app: a static site on GitHub Pages. The join and live
// pages in public/ are copies of the app's own pages and need no build.
export default defineConfig({
  site: 'https://getpickleballers.app',
  // The articles used to be guides. Old links still work.
  redirects: {
    '/guides': '/articles/',
    '/guides/how-to-keep-score-in-pickleball': '/articles/how-to-keep-score-in-pickleball/',
  },
  integrations: [
    sitemap({
      // Plain pages in public/, which the sitemap can't find by itself.
      customPages: ['', 'features', 'pricing', 'self-host', 'welcome/privacy.html'].map((page) => `https://getpickleballers.app/${page}`),
      // The two app pages are noindex and carry a token after the #.
      filter: (page) => !page.endsWith('/join.html') && !page.endsWith('/live.html'),
    }),
    markdown(),
  ],
});
