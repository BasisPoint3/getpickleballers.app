# getpickleballers.app

The website for **Pickleballers**. The home, features, pricing and self-host
pages sell the web app at `play.getpickleballers.app` (the `pickleballers-webapp`
repo: read its `docs/messaging.md` and `docs/marketing.md` before changing
them). The rest belongs to the iPhone and Apple Watch app in the
`pickleball-app` repo checked out beside this one. The plan for this site and
for the daily guide loop is [`docs/PLAN.md`](docs/PLAN.md); read it first.
The app-side half, and the decisions D-114 to D-116, are in
`../pickleball-app/docs/WEBSITE.md`.

## What's here

| Path | What |
| :-- | :-- |
| `public/index.html`, `features.html`, `pricing.html`, `self-host.html`, `public/welcome/` | The website for the web app: plain HTML, CSS and JavaScript. The top bar and footer are repeated on every page, so change all five. `welcome/privacy.html` is the web app's privacy page; `/privacy/` is the iPhone app's. A changed picture needs a new name |
| `heroui/` | The HeroUI pieces those pages use. `npm run heroui` makes `public/welcome/heroui.css`; never edit that file by hand |
| `public/welcome/track.js`, `src/pages/analytics.json.ts` | Counts visits and "Start your league" taps with PostHog, without cookies. The token is the `POSTHOG_PROJECT_TOKEN` variable in this repo's Actions settings; without it nothing is counted |
| `src/pages/` | The guides index, privacy, support, waitlist |
| `src/content/guides/*.md` | One Markdown file per guide. Frontmatter is typed in `src/content.config.ts`; a missing field fails the build |
| `src/layouts/`, `src/components/`, `src/styles/global.css` | The look: the app's tokens (Ink, Chalk, Ball, Court Blue, Coral) from `pickleball-app/docs/DESIGN.md` |
| `src/consts.ts` | The site's name, the support address, the waitlist form and App Store links. Empty strings mean "not yet" |
| `public/join.html`, `public/live.html`, `public/js/`, `public/css/` | **The app's own pages.** They came from `pickleball-app`'s git history (the commit before D-99) and are maintained here now: the app shares `/join.html#<token>` and `/live.html#<token>` (D-140). Their spec is `pickleball-app/docs/LIVE_LINK.md` (the live page, with the rules D-160 to D-162 from the 2026-10-24 end-to-end pass) and D-58 (the join page); change them only with that doc. Both pages wear the app's kit, v2 (`pickleball-app/docs/DESIGN_SYSTEM.md`, D-173: the grouped ground, white boards, SF Pro Rounded with Nunito as the fallback, the team fills, the ball render in `public/icons/ball.png`), not the site's own look: the live page in `public/css/live.css`, and the join page in `public/css/join.css`, laid out as the app's Join sheet (D-253: the ball, the headline, the one yellow pill, then the steps for someone without the app on a card). `TESTFLIGHT_URL` in `public/js/join.js` is empty until there is a public TestFlight link; set, it adds a *Get the App* button to step 1. `public/css/style.css` is the old prototype's stylesheet and no page uses it now. `PRODUCTION` in `public/js/live.js` is the hosted Supabase project's URL and publishable key (public by design); `APP_STORE_URL` is empty until there is a store page |
| `public/CNAME`, `public/robots.txt` | GitHub Pages' custom domain and the crawl rules |
| `docs/PLAN.md` | The plan: the site, the daily guide loop, the template, the phases, the setup steps |
| `seo/seed-queries.md` | The guide loop's phase-one list |
| `.github/workflows/deploy.yml` | Builds on every push and PR; publishes `main` to GitHub Pages |

## Rules

- **Never commit or push unless Jared asks.** The one planned exception is the
  daily guide loop on `web-guide-*` branches (D-116), once he has confirmed it.
- **Guides are true.** Rules of pickleball come from USA Pickleball's rulebook
  and `pickleball-app/docs/SCORING_RULES.md` (what the app enforces). The app's
  features come from `pickleball-app/docs/BUILD_STATUS.md`; never describe one
  that isn't built.
- **The voice** is `pickleball-app/docs/DESIGN.md`'s: short sentences, plain
  words, no exclamation marks, light pickleball language, no hype.
- **One CTA per guide**, after the bottom line, through `<AppCta />`.
- **No hardcoded group or company name.** The site is Pickleballers, nothing else.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/, which the workflow publishes
```
