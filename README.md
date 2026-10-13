# Hyper site

The website for [hyper.sc](https://hyper.sc): the landing pages, pricing,
contact and legal pages, plus the blog, careers, press and the affiliate
and partner programs. One Next.js app.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `npm run check` runs
the typecheck, lint and format check; `npm run build` makes a production
build.

The build validates environment variables (`lib/env.ts`), so it needs a
filled-in `.env.local`.

## Routes

| Route                                            | What                              |
| ------------------------------------------------ | --------------------------------- |
| `/`                                              | Landing page                      |
| `/pricing`, `/contact-us`                        | Pricing and contact               |
| `/privacy-policy`, `/terms-of-service`           | Legal                             |
| `/blog`, `/blog/<slug>`, `/blog/category/<slug>` | Blog index, posts, category pages |
| `/careers`, `/careers/<slug>`                    | Open roles                        |
| `/press`                                         | Brand assets and press contact    |
| `/affiliates`, `/affiliates/apply`               | Affiliate program and application |
| `/partners`, `/partners/apply`                   | Partner program and application   |

The blog, careers, press and program pages share a layout in
`app/(editorial)/`.

## Writing a post

Add an `.mdx` file to `content/posts/`. The filename becomes the slug,
and the post is served at `/blog/<slug>`.

```mdx
---
title: "Introducing Workflows"
description: "One sentence — used on the card, in search results and on social."
date: 2026-09-02
category: announcements
authors:
  - name: Yam Kisluk
    affiliation: Hyper
featured: true
---

Prose here.

<Callout type="note">Something worth pulling out.</Callout>
```

Posts are bylined **Yam Kisluk (Hyper)**. Keep that unless someone
explicitly asks for a different author.

Set `draft: true` to keep a post out of production while still seeing it
in `npm run dev`. Link to another post with `/blog/<slug>`.

### Categories

`tutorials`, `announcements`, `general`, defined in `lib/constants.ts`.
Each gets its own page at `/blog/category/<slug>` and appears as a filter
pill on the index.

### Covers

`cover: /covers/name.jpg` renders that image on the card and as the post
hero (put the file in `public/covers/`). With no cover, a branded
gradient is generated deterministically from the slug, so the grid still
looks intentional. Real artwork is better; the generated one is a floor,
not a target.

## In-post components

Usable in any post without an import:

| Component                                             | For                                                                                          |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `<Figure caption="…" id="fig:x" wide>`                | Wraps any visual. Captions auto-number; `wide` breaks past the text column.                  |
| `<BarChart data={[…]} unit="%" />`                    | Horizontal bars, one row `highlight`ed.                                                      |
| `<LineChart series={[…]} logX />`                     | Multi-series line/scatter with legend.                                                       |
| `<FlowDiagram nodes={…} edges={…} description="…" />` | Pipeline diagrams on a column/row grid.                                                      |
| `<StatCallout stats={[…]} />`                         | Big numbers on a radial glow.                                                                |
| `<Callout type="note\|tip\|warning\|caution">`        | Inline aside.                                                                                |
| `<CompareTable columns={…} rows={…} />`               | Benchmark table with a sticky header.                                                        |
| `<Transcript turns={[…]} />`                          | Call transcript with speaker turns, timings, margin notes and a `flag` for the failure turn. |
| `<ComparisonPanels panels={[…]} />`                   | Two or three labelled panels side by side, for before/after and failure walkthroughs.        |

Markdown tables, images and fenced code blocks are styled automatically;
code blocks get a copy button.

`FlowDiagram` requires `description`; it becomes the SVG's `aria-label`.

## Careers

Open roles are `.mdx` files in `content/roles/`, listed at `/careers` and
served at `/careers/<slug>`. Frontmatter:

```yaml
title: Software Engineer – Front-End
department: Research and Development (R&D) # groups roles on the index
type: Full-time
location: Tel Aviv · Hybrid
order: 1 # lower sorts first
summary: One line, used on the card and in metadata.
draft: false
```

The body starts at "About the Team". **"About the Company" is rendered
automatically** from `COMPANY_BLURB` in `lib/constants.ts`, so it cannot
drift between roles. Edit it once there.

Applying is a plain `mailto:` to `NEXT_PUBLIC_CAREERS_MAIL` (default
`careers@hyper.sc`) with the subject and a short body prefilled. No form,
no ATS.

Delete a role file to close the position; the index, sitemap and count
update themselves. With no roles left, the page says so and still shows
the email.

## Press & Media

`/press` lists downloadable brand assets. Everything is configured in
`lib/press.ts`; the files live in `public/press/`.

- **Logos / Banners**: `LOGOS` and `BANNERS` arrays. Each card pairs a
  tight-cropped mark with its square-canvas variant. File sizes on the
  buttons are read from disk at build time.
- **Trusted & backed by**: add entries to `BACKERS`. The section stays
  hidden while the list is empty; only add logos you are cleared to show.
- **Media**: add founder or team photos to `MEDIA`. Hidden while empty.
- Press email defaults to `contact@hyper.sc`; override with
  `NEXT_PUBLIC_PRESS_MAIL`.

## Affiliates & Partners

Each program has an information page and a separate apply page. The
information page has no form; its buttons lead to the apply page.

| Program    | Info page     | Apply page          | Form asks for                                                                                     |
| ---------- | ------------- | ------------------- | ------------------------------------------------------------------------------------------------- |
| Affiliates | `/affiliates` | `/affiliates/apply` | name, email, phone, company (optional), website or profile, where they'll share Hyper             |
| Partners   | `/partners`   | `/partners/apply`   | name, work email, phone, company, website, type of company, a note about their clients (optional) |

Submitted applications are emailed to `NEXT_PUBLIC_PARTNERS_MAIL`
(default `partners@hyper.sc`, or `APPLICATIONS_TO` if set) through Resend,
with reply-to set to the applicant. **Set `RESEND_API_KEY` in
production.** Without it, development logs each application to the
terminal, while production shows the applicant an error with the email
address instead. It never reports success for an application that was
not delivered.

- Choices in the forms live in `lib/applications/options.ts`. The form,
  the server validation and the email all read the same lists.
- Validation is in `lib/applications/schemas.ts`, run on the server by
  the actions in `lib/applications/actions.ts`.
- Spam protection is a hidden field bots fill in, plus a minimum time to
  fill the form. Bots see a normal "received" message so they have
  nothing to adapt to, and nothing is sent.
- Neither program states a commission rate. Rates are discussed on the call.

## Structure

```
app/                  landing routes, api/, sitemap, robots, 404
app/(editorial)/      blog, careers, press, affiliates, partners + their shared layout
components/           landing sections, Header/, Footer, ui/, plus editorial components and mdx/
content/posts/        blog posts
content/roles/        open positions
lib/constants.ts      nav and footer links, blog categories, editorial config
lib/env.ts            validated environment variables
lib/posts.ts          content source for posts, the only module reading post files
lib/roles.ts          content source for roles
lib/press.ts          press assets, backers and media
lib/applications/     affiliate and partner forms: options, validation, actions, email
app/globals.css       landing tokens, editorial tokens, prose styles, reveal animation
```
