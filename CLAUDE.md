# getpickleballers.app

The website for **Pickleballers**. The home, features, pricing and self-host
pages sell the web app at `play.getpickleballers.app` (the `pickleballers-webapp`
repo: read its `docs/messaging.md` and `docs/marketing.md` before changing
them). The rest belongs to the iPhone and Apple Watch app in the
`pickleball-app` repo checked out beside this one. The plan from when this
was only the iPhone app's site is [`docs/PLAN.md`](docs/PLAN.md).
The app-side half, and the decisions D-114 to D-116, are in
`../pickleball-app/docs/WEBSITE.md`.

## What's here

| Path | What |
| :-- | :-- |
| `public/index.html`, `features.html`, `pricing.html`, `self-host.html`, `public/welcome/` | The website for the web app: plain HTML, CSS and JavaScript. The top bar and footer are repeated on every page, so change all five. `welcome/privacy.html` is the web app's privacy page; `/privacy/` is the iPhone app's. A changed picture needs a new name. `img/share.png` is what people see when they text a link: every page names it in its `og:image` tags |
| `heroui/` | The HeroUI pieces those pages use. `npm run heroui` makes `public/welcome/heroui.css`; never edit that file by hand |
| `public/welcome/member.js` | Shows "Open app" instead of "Sign in" to people signed in to the app. It reads a cookie the app sets for this purpose (`lib/auth/website-hint.ts` there) |
| `public/welcome/track.js`, `src/pages/analytics.json.ts` | Counts visits and "Start your league" taps with PostHog, without cookies. The token is the `POSTHOG_PROJECT_TOKEN` variable in this repo's Actions settings; without it nothing is counted |
| `markdown/` | Writes a Markdown copy of every page for AI tools when the site is built (`/pricing.md`, `/articles/<name>.md`), plus the list in `/llms.txt`. They're made from the finished pages, so never write one by hand. A new page outside `articles/` has to be added to `SECTIONS` there, or the build stops |
| `src/pages/` | The articles, the page for wrong addresses, privacy, support, waitlist |
| `src/content/articles/*.md` | The articles: one Markdown file each, and the file name is the address. How to write one is in `README.md`. It used to be `/guides/`, and the old links redirect (`astro.config.mjs`). The look is `src/layouts/Site.astro` and `src/styles/articles.css`; the top bar and footer are read from `public/pricing.html`. Frontmatter is typed in `src/content.config.ts`; a missing field fails the build |
| `src/layouts/`, `src/components/`, `src/styles/global.css` | The look: the app's tokens (Ink, Chalk, Ball, Court Blue, Coral) from `pickleball-app/docs/DESIGN.md` |
| `src/consts.ts` | The site's name, the support address, the waitlist form and App Store links. Empty strings mean "not yet" |
| `public/join.html`, `public/live.html`, `public/js/`, `public/css/` | **The app's own pages.** They came from `pickleball-app`'s git history (the commit before D-99) and are maintained here now: the app shares `/join.html#<token>` and `/live.html#<token>` (D-140). Their spec is `pickleball-app/docs/LIVE_LINK.md` (the live page, with the rules D-160 to D-162 from the 2026-10-24 end-to-end pass) and D-58 (the join page); change them only with that doc. Both pages wear the app's kit, v2 (`pickleball-app/docs/DESIGN_SYSTEM.md`, D-173: the grouped ground, white boards, SF Pro Rounded with Nunito as the fallback, the team fills, the ball render in `public/icons/ball.png`), not the site's own look: the live page in `public/css/live.css`, and the join page in `public/css/join.css`, laid out as the app's Join sheet (D-253: the ball, the headline, the one yellow pill, then the steps for someone without the app on a card). `TESTFLIGHT_URL` in `public/js/join.js` is empty until there is a public TestFlight link; set, it adds a *Get the App* button to step 1. `public/css/style.css` is the old prototype's stylesheet and no page uses it now. `PRODUCTION` in `public/js/live.js` is the hosted Supabase project's URL and publishable key (public by design); `APP_STORE_URL` is empty until there is a store page |
| `public/CNAME`, `public/robots.txt` | GitHub Pages' custom domain and the crawl rules |
| `docs/PLAN.md` | The plan: the site, the daily guide loop, the template, the phases, the setup steps |
| `print/make.mjs` | Makes the PDFs in `public/print/` (rotation charts and score sheet) from the tables in the articles. Run it after changing a chart |
| `seo/seed-queries.md` | The guide loop's phase-one list |
| `.github/workflows/deploy.yml` | Builds on every push and PR; publishes `main` to GitHub Pages |

## Rules

- **Never commit or push unless Jared asks.** The one planned exception is the
  daily guide loop on `web-guide-*` branches (D-116), once he has confirmed it.
- **Articles are true.** Rules of pickleball come from USA Pickleball's rulebook.
  Stories about Jared's league come only from `docs/why.md` in the
  `pickleballers-webapp` repo. Never describe a feature the web app doesn't have.
- **The voice** is that repo's `docs/messaging.md`: short, plain, a little cocky,
  never mean.
- **One ask per article:** Start your league. The layout adds it at the end.
- **No hardcoded group or company name.** The site is Pickleballers, nothing else.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/, which the workflow publishes
```
