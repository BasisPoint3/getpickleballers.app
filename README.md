# getpickleballers.app

The website for Pickleballers. The app itself is at
[play.getpickleballers.app](https://play.getpickleballers.app), from the
`pickleballers-webapp` repo. This repo has the home, features, pricing and
self-hosting pages, the blog, and the iPhone app's invite (`/join.html#<token>`)
and live score (`/live.html#<token>`) pages.
Built with [Astro](https://astro.build), published to GitHub Pages by the
workflow in `.github/workflows/deploy.yml`.

```bash
npm install
npm run dev
```

## Write a blog post

1. Copy a file in `src/content/blog/`. The file name becomes the address:
   `how-to-run-a-tournament.md` is `/blog/how-to-run-a-tournament/`. Never
   rename one that's live, or links to it break.
2. Fill in the top: a `title`, a `description` of up to 160 characters (Google
   shows both), the `query` someone would type to find it, and `publishDate`.
   Add `draft: true` to see it with `npm run dev` without publishing it.
3. Answer the question in the first two sentences. Then write what you know from
   running a league, and link to one or two other posts.
4. Open a pull request. Merging it publishes the post and adds it to the sitemap.

Write a post when we know something useful, not to cover a keyword. Google
treats lots of thin pages as spam. Every post is read by a person first, and
nothing in it is made up.

## The older plan

The plan for a daily guide loop, from when this was the iPhone app's site, is
[`docs/PLAN.md`](docs/PLAN.md).
