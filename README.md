# getpickleballers.app

The website for Pickleballers. The app itself is at
[play.getpickleballers.app](https://play.getpickleballers.app), from the
`pickleballers-webapp` repo. This repo has the home, features, pricing and
self-hosting pages, the guides, and the iPhone app's invite (`/join.html#<token>`)
and live score (`/live.html#<token>`) pages.
Built with [Astro](https://astro.build), published to GitHub Pages by the
workflow in `.github/workflows/deploy.yml`.

```bash
npm install
npm run dev
```

The plan, and the daily guide loop that writes to `src/content/guides/`, is
[`docs/PLAN.md`](docs/PLAN.md).
