@AGENTS.md

# Hyper site

The marketing site for hyper.sc: the landing pages plus the blog,
careers, press and affiliate/partner pages. One Next.js app, one build.

## Commands

```bash
npm run dev      # dev server (turbopack, port 3000)
npm run build    # production build, also typechecks
npm run check    # typecheck + lint + format check
```

The build validates env vars through `lib/env.ts`; copy `.env.example`
to `.env.local` and fill it in first.

## Working in this repo

Only this repository (`Paradox-Y/landing-sandbox`) may be changed. Its
code was brought in from other repos; never edit, push to or open pull
requests on those.

Work on a branch and open a pull request against `main`. Merge only
after the owner explicitly approves it ("ship it"). Run `npm run check`
before pushing.

Where the work stands and what comes next is in `docs/STATUS.md`. Read
it when asked to continue, and update it when a task lands.

## Layout

- Every page lives under `app/[locale]/` (next-intl): English at `/`,
  Hebrew at `/he`. `app/[locale]/site-document.tsx` is the `<html>` (lang,
  `dir="rtl"` for he, fonts, providers, header); `app/layout.tsx` only
  passes children through. The root `app/not-found.tsx` renders the
  English 404 and must never read or set the request locale: Next renders
  it with every page, so doing so makes every page dynamic.
- Words live in `messages/<locale>/<Namespace>.json` (`messages/en.ts` and
  `he.ts` are generated index files); long data keeps its layout in
  `lib/` and its words in messages, joined by `lib/merge-copy.ts`. Posts
  and roles have one MDX file per locale (`content/posts/he/…`).
- Landing pages (`/`, `/pricing`, `/contact-us`, legal pages) live
  directly under `app/[locale]/` and render their own `Footer`.
- Solutions: `/solutions` is the one overview (`#use-cases` is the agent
  showcase, `#industries` the industry cards), plus a page for each entry
  at `/use-cases/<slug>` and `/industries/<slug>`. `/use-cases` and
  `/industries` redirect to those sections (`next.config.ts`). The
  catalog (titles, taglines, summaries, example prompts) is
  `lib/solutions.ts`, read by the header menu, the footer, the hero's
  example chips and the sitemap.
  Each page's content is in `lib/solution-content.ts`, rendered by
  `components/solutions/`.
- Customer stories: `/customers` lists `lib/customers.ts`; each story is
  its own page under `app/[locale]/customers/<slug>`.
- `/product/agents`: the example agents are `lib/agents.ts`, shown by
  `components/agents/AgentGallery.tsx`. Each agent's media is in
  `public/videos/agents/`: `<name>.mp4` (the whole clip with sound, for
  the pop-up), `<name>-preview.mp4` (a few silent seconds, the hover
  loop), `<name>.webp` (the card's still) and, once written,
  `<name>.vtt` (captions). The card motion copies fruitful.com/guidance;
  keep its numbers (115% and ±8° on hover, ±3° at rest, the bounce
  curve) unless the owner asks.
- `/product/phone-calls` (the menu's one Phone calls link, inbound and
  outbound) ends its hero on `components/deploy/PhoneDeck.tsx`: six
  phones from `lib/phone-deck.ts`, a made-up "Example Bank" and its agent
  Avi. Calls are on the bank's phone and show their tools; chats
  (WhatsApp, which opens with WhatsApp's "please approve" message, and
  SMS) are on the customer's phone.
  - The deck copies voiceflow.com's numbers: a card is 27% of the width
    (220–300 px), the next ones .82 card-widths out at 86%, the outer
    ones .55 further at 74%, and a `.6s cubic-bezier(.22,1,.36,1)` slide.
    Each phone stays in front for its own `dwell`. On phones (deck under
    40rem) the card is 75% of the width (220–270 px) so its words stay
    readable; the side arrows show from `lg`, and below that they sit
    under the deck.
  - The phone (`components/deploy/phones/`) is drawn in code at the 2026
    Pro Max's size, 471 × 986 px for a 440 × 956 screen, and scaled by
    its card. Never use Apple's images, app icons, logo or the name
    "iPhone", and don't use the old `Iphone_HomeScreen.svg`: it is full
    of Apple's app icons. Glass is faked without blur filters, and
    WhatsApp's look is shown without its logo.
- `/product/website-widget`'s "How it works" is
  `components/deploy/WidgetLayers.tsx`, after livekit.com's. The card pins
  for three screen heights while four steps light in turn, and an exploded
  stack of layers spreads around the step's layer.
  - The steps go your website, the widget, the workflow, the agent: the
    owner wants the story to start from what the visitor knows.
  - Layers are plain line drawings, never copies of app screens (owner's
    call).
  - Keep LiveKit's numbers, read from its code:
    - Steps start at 25% of the scroll (`["start end", "end end"]`), and
      each takes 75% / 4.
    - Layers sit 50 × 30.5 px apart (30 × 18 below 1280 px), with the lit
      one 90 (60) px further out on each side, on `skewY(30deg)`.
    - Layers move in 350 ms ease-out, 50 ms later per layer away.
    - The card is 580 px tall, centred, at least 88 px from the top.
- `/pricing` follows getswan.com/pricing in Hyper's blues: the plan cards
  (`components/pricing/PricingPlans.tsx`), "How pricing works" with our
  own drawings (`PricingArt.tsx`) and the FAQ. Plans are billed monthly
  only: no Annually/Monthly switch, annual price or annual discount
  anywhere (owner's call, 2026-12-09). No plan has a free trial
  (owner's call, 2026-12-30): the plan numbers mirror the App's
  `public.subscription_plans`, where `trial_days` is null. The cards follow
  attio.com/pricing: white, a mark with one more ring per plan, a
  blue outline on the popular one (owner's picks). Under the cards, "Need
  a discount?" sends people to Mika's live demo: the owner's Easter egg,
  where she can send a coupon. Don't ship it before she can. The owner
  wants this page kept simple. Every number (prices, minutes,
  trial days, the rollover cap) is in `lib/pricing.ts` and reaches
  the sentences as message arguments, so change a number there and
  nowhere else. Prices are public promises: only the owner sets them.
  Seats are free on every plan, and the page never estimates a number of
  calls (owner's calls).
- `/trust` (Trust Center) and `/dpa` share the subprocessor list in
  `lib/subprocessors.ts`. That list is the DPA's Schedule A, and the DPA
  promises customers an email 30 days before a subprocessor is added.
- `/trust` also shows the compliance badges, above Documents
  (`lib/compliance.ts`, drawn in `components/trust/ComplianceBadges.tsx`,
  after harmony.io's grid). Only GDPR is `live`; the rest say "Coming
  soon" (owner's call). Mark a badge `live` only when the owner confirms
  it. The owner wants the seals as detailed as Harmony's (words around
  the ring, outlined letters and stars), in Hyper's blues. They are our
  own drawings: never use a standards body's official seal, and never
  write "certified" on one. Hovering a card shows what the standard is
  (`compliance.about` in the messages).
- Editorial pages live in the `app/[locale]/(editorial)` route group: `/blog`,
  `/blog/[slug]`, `/blog/category/[slug]`, `/careers`, `/careers/[slug]`,
  `/press`, `/affiliates(/apply)`, `/partners(/apply)`. Their layout adds
  the footer, the top padding under the fixed header, and the serif
  article font.
- The header (`components/Header`) is shared and comes from the root
  layout. Its menus and the footer's link columns both live in
  `lib/navigation.ts`, so a page added there can appear in both; social
  and legal links are in `lib/constants.ts`.

## Styling

`app/globals.css` holds both systems. Landing pages use the shadcn
tokens and hardcoded brand hex values. Editorial pages use real brand
tokens (`--brand-blue`, `--brand-deep`, `--brand-navy`, ...) exposed as
Tailwind colors (`text-brand-blue`, `bg-surface`, `text-prose-muted`);
use the tokens there, not raw hex.

The `.editorial` class on the editorial `<main>` overrides
`--foreground`, `--border` and `--ring` with the values those pages were
designed with. Keep page-wide rules for editorial pages scoped to
`.editorial` so they never leak onto landing pages.

Article prose is serif (`--font-source-serif`, loaded only in the
editorial layout) on a 660px measure; chrome, headings and figure labels
are sans (`--font-google-sans`).

## Content

Posts are MDX files in `content/posts/`; the filename is the slug and
the post is served at `/blog/<slug>`. Frontmatter:

```yaml
title: string # required
description: string # used for cards, OG and meta description
date: YYYY-MM-DD
category: tutorials | announcements | general
authors: # string, or a list of { name, affiliation }
  - name: Yam Kisluk # the standing byline — do not vary it
    affiliation: Hyper
cover: /covers/x.jpg # optional — a branded gradient is generated if absent
coverAlt: string
showCover: true # set false to drop the hero image on the post page
featured: false # pins the post to the index hero
draft: false # hidden in production, visible in dev
```

Link between posts with `/blog/<slug>`. A post may exist in one language
only (the Hebrew explainers): its address in the other language redirects
to that language's `/blog`, where the footer's language link lands.
`lib/posts.ts` is the only
module that touches the post files. Every page reads content through
it, so swapping MDX for a CMS means reimplementing that one file rather
than editing pages.

Prettier ignores `content/`: its MDX parser targets MDX 1 and can break
MDX 3 JSX props.

## Careers

Roles are `.mdx` in `content/roles/`, read through `lib/roles.ts` (same
single-source pattern as `lib/posts.ts`). The role page renders "About the
Company" itself from `COMPANY_BLURB` in `lib/constants.ts` — role files
start at "About the Team", so that paragraph cannot drift across listings.

Applying is a `mailto:` built by `applyMailto()`, with the address shown
as copyable text underneath for people without a configured mail client.
There is no form and no ATS; keep it that way unless asked.

## Public claims

Every page is a public claim about Hyper.

- Never claim a certification or compliance Hyper does not hold (SOC 2,
  ISO 27001, HIPAA, ...). A partner's certifications are attributed to
  the partner, with a link to its source, as on `/trust`.
- No invented customers, quotes, numbers or logos. Example calls and
  chats are labeled as examples.
- Customer quotes must end up in the wording the person approved. The
  Matenix quotes are drafts until its CEO approves them; replace them
  word for word once approved (see `docs/STATUS.md`).

## Press & Media

`/press` is driven entirely by `lib/press.ts`. `BACKERS` is empty on
purpose and its section is hidden until filled — never populate "Trusted
& backed by" with logos that have not been explicitly approved, since it
is a public claim about a relationship. `MEDIA` holds the founders photo,
shown above the contact box.

Phone photos carry the GPS location where they were taken. Re-encode them
with `sharp` (no `withMetadata()`) before they go in `public/`, and check
that `mdls` shows no latitude or longitude.

Brand SVGs from design arrive with a ~940 KB embedded CMYK ICC profile
that no fill references. Strip it (see the `public/press/logos/hyper-logo*.svg`
files) and check the result renders like the PNG before shipping.

## Affiliate and partner applications

`lib/applications/actions.ts` holds the two Server Actions; it is a
`"use server"` module, so it may export async functions only. Shared
constants live in `options.ts` and `spam.ts`.

Two rules that must hold:

- **Never report success for an undelivered application.** In production
  a missing `RESEND_API_KEY` or a Resend error returns an error state with
  the partners address. Only development falls back to logging.
- **Escape everything an applicant typed** before it goes into the email
  HTML (`escapeHtml` in `send.ts`).

Keep the forms short. Each program's info page has no form; its buttons
go to `/affiliates/apply` or `/partners/apply`, where the form sits beside
a short pitch (`ApplyLayout`). Extra questions belong on the call.

If you add a rule that compares two fields, use `.refine(..., { when })`,
not `superRefine`: Zod skips `superRefine` whenever another field is
missing, so its error only appears on a second submit.

## In-post components

Available in any `.mdx` without importing — see `components/mdx/index.tsx`:

`Figure` (auto-numbered caption, `wide` to break past the text column),
`BarChart`, `LineChart`, `FlowDiagram`, `StatCallout`, `Callout`,
`CompareTable` (`wrap` for tables of words, so every column reads on a
phone), `Transcript`, `ComparisonPanels`, plus styled
`pre`/`table`/`img`/`a`. Plain markdown tables don't render (no GFM).

`Transcript` is the house visual — most posts argue about what an agent
said, and a screenshot of a call log cannot be searched, translated or
read aloud.

Every `FlowDiagram` requires a `description` — it becomes the SVG's
`aria-label`, since the diagram carries meaning no caption repeats.

## Animated logo

`<AnimatedLogo>` (color, for dark backgrounds) and `<AnimatedLogoMonochrome>`
(outlined, for light ones) in `components/AnimatedLogo/` play the logo's
door opening: the H never moves, the door swings open and the light comes
out of the doorway until the frame is the logo. The owner approved the
motion frame by frame, so tweak it through props (`play`, `hold`,
`duration`, `delay`, `easing`, `loop`, `replayOnHover`, `open`,
`progress`, `colors`, and the `replay`/`pause`/`resume`/`seek` handle). Try
them at `/dev/animated-logo`, which only exists in development.

`open` drives the door from outside: true opens it from wherever it is,
false closes it along the same path backwards. Contact Us uses it on its
blue side: the door opens for people reaching out, as soon as they start
writing in the form (it closes if they erase it all) and for good once
the message is sent. Otherwise it opens while the pointer is over the blue
side and closes when it moves to the form; a tap toggles it on touch
screens.

The shapes come from `scripts/animated-logo/build.mjs` (`npm run
logo:build`), which computes them from the owner's SVGs in
`scripts/animated-logo/source/` and checks that each last frame matches its
logo. Change the motion there, never in the generated `frames-*.ts`.
`npm run logo:export -- <dir>` bundles each component into one standalone
.tsx file (only React) for the owner to send. Rules
the owner set for it:

- The light follows a lamp model: its right edge starts at the door's
  bottom-left corner, and it starts as a thin full-length sliver that
  widens. There is never a line under the door at the start.
- The knob stays round and shrinks as the door carries it away.
- The door's bottom-left corner is sharp while it moves. In the monochrome
  logo, the hinge's foot is sharp while closed and rounds a little while it
  moves.

## Feather pen

The Master agent (a feature of the app, which is a separate project: ask
the owner about it, it is not in this repo) writes with a feather pen.
`master-cursor/` holds all of it, for the app's team to copy: it imports
nothing from the site and has no dependencies. Its `README.md` is the
guide for the app's developers; keep it true when the code changes.

- `createMasterCursor()` (`src/cursor.ts`) is the pen at work: it glides,
  writes and clicks on a page, in plain TypeScript. `src/react` has
  `useMasterCursor` and `<Quill>`, the pen as a picture for the landing
  page. Try them at `/dev/quill`, which only exists in development.
- The look is the owner's: a white-silver feather, reflective silver nib
  and band, Hyper-blue ink. It is our own drawing, never a stock image.
  Shapes come from numbers in `src/geometry.ts`; `src/quill-svg.ts` only
  paints them. Up to 72 px `<Quill>` draws the thicker "cursor" version.
- The owner cares most about the feather's swing as the pen moves (the
  `SWING` numbers in `src/swing.ts`): it trails the nib's speed and
  settles with one swing.
- No blur filters: the shadow is stacked copies, since the pen moves.
- On the homepage the big pen is the guide down the first three sections
  (`components/home/PenGuide.tsx`, owner's design): it rests beside the
  hero's prompt box, draws an ink underline under "Built on platforms you
  trust" as you scroll, leaves off the far edge and comes back from the
  start edge to point its nib at the live demo's Start conversation button
  (`data-pen="start"`). Scroll position is the drawing's progress, and the
  feather swings on `src/swing.ts`. It sits behind the content until it
  points and never takes a click. Its feather always trails the writing:
  in English the drawing is a mirror copy (nib on the right, writing left
  to right); in Hebrew it is the drawing as is, on a mirrored path (owner's
  call). Below 1280 px a small pen rests under the prompt box and
  only the underline draws; reduced motion shows the resting picture.
- Three versions are kept so the CTO can choose (owner's call), and
  `/dev/quill` plays them one above the other. `src/` is version 2 (the
  full one). `v1/` is the first, simpler cursor: a React component on CSS
  transitions, no swing. `v3/` is version 1 plus the feather's lean and
  nothing else: no ink line, a ring on click (owner's ask). Versions 2 and
  3 share the lean's numbers in `src/swing.ts`. Don't delete any of them
  until the owner says which one won.
- The agent's thinking and working animations are there too (owner's ask,
  after a Dribbble set of dot loaders and the owner's own recording,
  `master-cursor/AnimationCopy.mp4`). `src/ink.ts` is four drops of ink
  with a movement for each activity (thinking, reading, searching,
  writing, running, speaking, waiting, done, idle); a change of activity
  carries the same drops to the next pattern, and a drop stretches as it
  speeds up. `src/status.ts` is the small status pill, with the pen as the
  agent's face, and version 2's `say(words, activity)` puts the drops on
  the pen's tag. They are Hyper's own drawings: never copy another
  product's indicator.

## Live demos

The homepage demo (`components/LiveDemo`, on LiveKit's Agents UI in
`components/agents-ui/`) also runs per use case: `LiveDemoPanel` takes a
widget ID, the aura's `color` and `colorShift`, the agent's name for its
sentence (`agentLabel`) and a
`layout` (`full`, or `inline` to fit the space it is in). The agent and its workflow are
whatever that widget runs in the Hyper app.

To give a use case its own demo, create the widget in the app and add it
to `DEMO_AGENTS` in `lib/demo-agents.ts`. It then appears on `/solutions`,
where one demo serves every tab (a tab switch changes only its agent,
color and name), and as a section on the use case's page. Mark a
workflow in `lib/workflows.ts` `real` once it is the agent's own; a
workflow whose paths meet again is a `graph` of placed nodes, drawn by
`GraphWorkflow`. Without a
`widgetId`, the homepage agent stands in.

A visitor verifies their phone by SMS once per visit: the verified number
is held in `VerifiedPhoneProvider` in the root layout and shared by every
demo, until the page is refreshed. Keep the demos on the existing
components and verification rather than building new ones.

## Search (SEO)

The owner wants Hyper found for its names (Hyper, Hyper Sales,
Hyper-Sales, hyper.sc, הייפר) and for "voice agent" searches, in English
and Hebrew.

- Every page's metadata goes through `pageMetadata()` in `lib/seo.ts`:
  title, description, canonical address, and a share card drawn by
  `app/og/route.tsx` (the blue logo, the rounded square). Next.js replaces
  a parent's `openGraph` instead of merging it, so never hand-write one.
- Titles are short and in the exact words people type ("AI Receptionist",
  "Voice AI for Hotels & Travel"); " | Hyper" is added (owner's call).
  Solution pages keep theirs in `seo` in `lib/solution-content.ts`.
- The root layout tells search engines who Hyper is (Organization and
  WebSite structured data, with the other names in `ALTERNATE_NAMES`).
  FAQ sections are `CustomAccordion`, which adds FAQ data; solution pages
  and posts add breadcrumbs.
- `NEXT_PUBLIC_URL` must be the address that serves the site:
  `https://www.hyper.sc` (hyper.sc and hyper-sales.com redirect there).

## Conventions

**Every page works from 320px wide** with no sideways scrolling and
comfortable tap targets. Check new pages at phone widths before shipping.

**`FinalCTADot` (the giant demo phone number) belongs to the homepage
only.** Other landing pages end with `ClosingCta`, except `/pricing` (it
ends on its questions) and the use-case and industry pages (owner's
calls). Use-case pages end on "Start from this
prompt" and the related use cases; industry pages end on the other
industries.

**No CSS blur filters near anything that repaints.** Safari redraws a
`blur()` layer slightly differently on every repaint, so a blurred glow
next to typing text or an animation flickers there (the homepage prompt
box did). Fade glows with a gradient or `mask-image` instead. Static
blurs on still cards are fine.

**Reveal animations must never gate content.** Editorial elements render
from the server as `data-reveal=""`, which matches no rule and so is
visible. `hooks/useReveal.ts` applies `data-reveal="hidden"` on the
client, and only to elements below the fold. Chart animations follow the
same rule: the default state is drawn, and only `[data-reveal="hidden"]`
collapses it. If you add an animated component, keep that direction.
The one exception is the website widget hero (`WidgetHero`, owner's
call): like Attio's, it holds its copy back until its opening has played
(4.65 s). Its fade is CSS that starts with the first paint, so the copy
appears even if the script never runs; keep it that way.

**Hebrew (`/he`).** Every page and layout calls
`setRequestLocale(toLocale((await params).locale))`, or it turns
dynamic. Privacy policy, terms and the DPA are English only (their /he
addresses redirect). Use logical classes (`ms`, `ps`, `start`, `end`,
`text-start`); drawings that must not mirror get `dir="ltr"` (HTML) or
`direction="ltr"` (SVG). Components that differ in Hebrew check
`useLocale() === "he"` and leave English markup untouched. Render
messages with `jsxText` where English used to mix text and JSX, so the
English text nodes stay the same. `i18n/join-prefixes.ts` keeps "ה-" on its
English word and adds a right-to-left mark after commas between English
names, so lists read in order. Hebrew copy follows the owner's rules:
native Israeli voice, plural address (אתם), AI/API/CRM/WhatsApp in
English, הייפר for Hyper in running text, Workflow(s) as תהליך עבודה /
תהליכי עבודה (owner's call), no dashes, no formal words (בלי, not ללא),
the same line count as English and no lone last word in headings,
buttons or cards (Hebrew text wraps with `text-wrap-style: pretty`; a
`\u00a0` keeps two words together). Heebo is self-hosted
(`public/fonts/heebo`, declared in `globals.css`, preloaded for he in
`site-document.tsx`); until it arrives, Hebrew letters are Arial scaled to
Heebo's width per weight, so text doesn't re-wrap. A new Heebo file needs
a new name (they're cached for a year) and new width measurements.

**MDX is compiled with `@mdx-js/mdx`'s `evaluate`** (`components/MdxContent.tsx`),
not `next-mdx-remote` — the latter re-evaluates through `new Function`
with a bundled jsx-runtime shim and silently drops component props on
React 19.
