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
  // Formulas in articles look like the rest of the page. See .words pre in articles.css.
  markdown: { syntaxHighlight: false },
  integrations: [
    sitemap({
      // Plain pages in public/, which the sitemap can't find by itself.
      customPages: ['', 'features', 'pricing', 'self-host', 'welcome/privacy.html'].map((page) => `https://getpickleballers.app/${page}`),
      // These are noindex. The two app pages carry a token after the #.
      filter: (page) => !['/join.html', '/live.html', '/waitlist/'].some((hidden) => page.endsWith(hidden)),
    }),
    markdown(),
  ],
});
