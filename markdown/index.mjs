// Writes a Markdown copy of every page when the site is built, for AI tools that
// read those more easily than web pages: /pricing.md, /articles/<name>.md and so
// on, listed in /llms.txt. They come from the finished pages, so there's nothing
// to keep up to date by hand.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toMarkdown } from './convert.mjs';

const SITE = 'https://getpickleballers.app';

/** Every page except the redirects, "page not found", the iPhone app's private links and its waitlist, in the order /llms.txt lists them. */
const SECTIONS = {
  Pickleballers: ['index.html', 'features.html', 'pricing.html', 'self-host.html', 'welcome/privacy.html'],
  Articles: ['articles/index.html', 'articles/*'],
  'iPhone app (in testing)': ['support/index.html', 'privacy/index.html'],
};
const SKIP = [/^404\.html$/, /^join\.html$/, /^live\.html$/, /^waitlist\//, /^guides\//];

const address = (file) => `${SITE}/${file.replace(/(^|\/)index\.html$/, '$1').replace(/^(features|pricing|self-host)\.html$/, '$1')}`;
const markdownFile = (file) => (file === 'index.html' ? 'index.md' : file.replace(/(\/index)?\.html$/, '.md'));

export default function markdown() {
  return {
    name: 'markdown-pages',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const all = fs
          .readdirSync(dist, { recursive: true })
          .map((file) => file.split(path.sep).join('/'))
          .filter((file) => file.endsWith('.html') && !SKIP.some((skip) => skip.test(file)))
          .sort();
        const listed = new Set();
        const sections = Object.entries(SECTIONS).map(([title, wanted]) => {
          const matches = (want, file) => want === file || (want.endsWith('/*') && file.startsWith(want.slice(0, -1)));
          const files = [...new Set(wanted.flatMap((want) => all.filter((file) => matches(want, file))))];
          files.forEach((file) => listed.add(file));
          return [title, files];
        });
        // So a new page can't be left out without anyone noticing.
        const missing = all.filter((file) => !listed.has(file));
        if (missing.length > 0) throw new Error(`Add ${missing.join(', ')} to SECTIONS or SKIP in markdown/index.mjs`);

        let index = `# Pickleballers\n\n> A web app for casual pickleball leagues of about 4 to 12 friends or coworkers. Log a game in seconds, see who's winning, and settle who gets to brag. It isn't for finding players or running tournaments.\n\nThe app is at https://play.getpickleballers.app. Every page below is also a normal web page: drop the \`.md\`.\n`;
        for (const [title, files] of sections) {
          index += `\n## ${title}\n\n`;
          for (const file of files) {
            const html = fs.readFileSync(path.join(dist, file), 'utf8');
            const out = markdownFile(file);
            const page = toMarkdown(html, address(file));
            fs.writeFileSync(path.join(dist, out), page.markdown);
            // Tells whoever reads the page that there's a Markdown copy.
            fs.writeFileSync(path.join(dist, file), html.replace('</head>', () => `<link rel="alternate" type="text/markdown" href="/${out}"></head>`));
            index += `- [${page.title}](${SITE}/${out}): ${page.description}\n`;
          }
        }
        fs.writeFileSync(path.join(dist, 'llms.txt'), index);
        logger.info(`${listed.size} pages copied to Markdown`);
      },
    },
  };
}
