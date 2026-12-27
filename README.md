# ilorez.dev

Next.js (App Router), TypeScript, Tailwind. No database and no CMS: the content is files in this repo.

    npm install
    npm run dev        # also shows scheduled posts, marked as such
    npm run build && npm start
    npm test           # debugger engine

## Two versions, one set of content

| Path | What |
| --- | --- |
| `data/` | bio, projects, experience, clubs, skills |
| `content/blog/` | posts |
| `/` (`app/page.tsx`) | simple version, the default: profile, lead projects, latest posts |
| `/debug` (`app/debug`, `components/debug`) | debugger mode: a story you step through |
| `/projects`, `/blog`, `/resume`, `/contact` (`app/(pages)`) | pages both versions link to |

`components/debug/program.ts` turns the content into source code, `engine.ts` steps through it.
`/debug#webserv` opens paused inside a project.

`ModeSwitch` links the two versions.

The order in `data/projects.ts` is the order everywhere. Projects with `featured: true` lead the front page:
`card` is the 2 or 3 line summary, `problem`, `did`, `outcome` and `process` fill the project page.

`confirm` fields are open questions. They show in dev and in Vercel previews, and are left out when
`VERCEL_ENV=production`. They are still readable in this public repo.

## Write or schedule a post

    npm run new-post -- "My title" 2027-01-10T09:00

This creates `content/blog/my-title.mdx`. Commit and push it any time: the post stays hidden from the site,
RSS and sitemap until `publishAt`, then appears within about 5 minutes of the next visit, with no new deploy.
Times without an offset such as `+01:00` are read as UTC.

Front matter: `title`, `publishAt` (required), `excerpt`, `category`, `tags`, `cover`, `gallery`, `links`,
`math: true` for `$formulas$`. Images go in `public/blog/<slug>/`.

This repo is public, so a scheduled post can be read on GitHub before its date.

## Contact form

Set the variables from `.env.example`. They have the same names as on the old site.
