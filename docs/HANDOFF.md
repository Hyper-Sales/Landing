# Handoff: Hyper marketing site

Written 2026-12-09. If this account runs out of usage, open Claude Code in
`C:\Users\Yam\Desktop\Landing-main` on the other account and paste the block below.
(The older handoff from 2026-11-13 is `.claude/HANDOFF.md`; this file replaces it.)

## Paste this into the new session

```
You're continuing work on Hyper's marketing site in C:\Users\Yam\Desktop\Landing-main.
I'm Yam, CEO of Hyper. I write in Hebrew or English. Answer short: I don't read long replies.

First read CLAUDE.md, docs/STATUS.md (the top of "Now") and docs/HANDOFF.md.

Rules:
- This folder is a zip download, not a git repo. No git init, no commits, no pushes.
- Never touch production (hyper.sc, the app's live data, live keys).
- Ask me before any download (say the file, source and size).
- Don't change the SEO: H1 text, metadata, breadcrumbs.
- Prices and public claims come only from me.
- Start the dev server with the Browser pane: preview_start "hyper-site" (from .claude/launch.json, port 3000).
  If one is already running, just open http://localhost:3000.
- Check pages at 1440, 390 and 320 px, in English and /he. Run npm run check before calling anything done
  (type errors in components/pricing/ may come from other pricing work, so say so instead of fixing them blindly).
- Short questions, with answers for me to pick from.

Next: finish the open items in docs/HANDOFF.md, in order. Start by checking that the 12 solution
pages show their example calls correctly, then tell me in a few lines what's left.
```

## What was done (2026-12-04 to 12-09, nothing committed)

**Homepage hero.** A blue backdrop (glow, blue grid, a few lit squares) and a blue
light that travels around the prompt box. One switch goes back to the old look:
`HERO_LOOK` in `components/Hero/HeroBackdrop.tsx` ("blue" or "classic").
`PromptBox.tsx` has a `frame` prop, and the spin is `.prompt-frame-arcs` in `globals.css`.

**Solution photo heroes.** A dark full-screen photo of the field, after
wonderful.ai and elevenlabs.io (`components/solutions/SolutionHero.tsx`; data is `hero` in
`lib/solution-content.ts`; photos are in `public/images/solutions/`, from Unsplash, re-encoded with no
metadata). It's live on all 6 industries. The header turns white over
`data-header-tone="dark"` sections. The 6 use cases should open on a live demo
instead of a photo, after elevenlabs.io's use-case pages. That isn't started.

**Example calls in the app's call window, on all 12 solution pages.**

- Why: Yam had no one to record varied callers with, so the calls are written
  in the exact format of two real app calls he picked (the Israel Museum call and
  Noga's demo booking). Their exports are in `C:\Users\Yam\Desktop\call-sample\`
  (museum-call.json, widget-call.json, tools.json), outside the repo on purpose.
  Never copy them into the repo or into `public/`.
- `components/call-replay/app/` is a copy of the app's call window.
  - `CallLogComponent.tsx`: tool rows look like the app's newer ones, "Tool call | [logo] Find event",
    and open to show the tool's data.
  - `tools.ts`: maps a tool slug to its logo and name.
  - `TranscriptPlayer.tsx`: a site addition. There's no audio, so it has the app's player
    controls and draws when each side spoke. Play empties the transcript and refills it
    line by line at the times the lines were said.
- `lib/call-replays/script.ts`: the call format (beats: agent or client line, workflow step,
  tool call with args and result) and `buildCall()`.
- `lib/call-replays/calls/<slug>.ts`: one file per page, `{ en, he }` side by side.
  `insurance.ts` is the model. They're in lib/ rather than messages/ because the tool data is JSON.
- `lib/call-replays/index.ts`: `callReplay(slug, locale)`; `CALL_PAGES`.
- `components/solutions/CallReplayCard.tsx`: the gradient frame, labelled "Inbound/Outbound
  call · Example". Industry pages show it in "Hear how a call goes", and use-case pages in the hero
  (`SolutionPage.tsx`). `ExampleCallCard` is still used by the customer stories.
- Preview of all 12: `/dev/call-replay` (and `/he/dev/call-replay`), development only.
- To edit a call, change its file. To add one, write `calls/<slug>.ts` like insurance.ts and register it in
  `index.ts`. Everything is made up: people, "Example <Company>" (Hebrew "<X> לדוגמה"),
  ids, and emails on example-*.com. Summaries are in English in both languages, as the app writes them.
- Tool names. These are the app's own, verified: `GOOGLECALENDAR_FIND_EVENT`, `_EVENTS_LIST`,
  `_CREATE_EVENT`, `_PATCH_EVENT`, `_DELETE_EVENT`, `GMAIL_SEND_EMAIL`, `GMAIL_CREATE_EMAIL_DRAFT`, and the
  built-ins `send_message`, `schedule_call`, `get_knowledge_fragments`. These are guesses in Composio's
  style: HubSpot, Salesforce, Zoho, Sheets and Outlook (e.g. `SALESFORCE_CREATE_RECORD`, `HUBSPOT_GET_CONTACT`,
  `ZOHO_SEARCH_RECORDS`). Only Calendar and Gmail are connected in the app.
- Agents (en / he):
  - insurance: Dana / דנה
  - healthcare: Eitan / איתן
  - financial-services: Omer / עומר
  - retail: Shira / שירה
  - logistics: Lior / ליאור
  - travel-hospitality: Maya / מאיה
  - survey: Hila / הילה
  - sales-agent: Tamar / תמר
  - customer-support: Yael / יעל
  - receptionist: Neta / נטע
  - appointment-booking: Keren / קרן
  - lead-qualification: Adi / עדי
- The stand-in call (`mika-standin.ts`) and `public/_test-call.mp3` were deleted.
- `docs/STATUS.md` has the full entry at the top of "Now".

**Pricing.** `/pricing` is monthly only (2026-12-09): the Annually/Monthly
switch, the 20% annual discount, the annual band and the annual FAQ are gone;
no price changed. "How pricing works" now has two cards. Earlier pricing work belongs to another session:
the Starter plan ($100/mo, 100 minutes), a free week on each plan, and new plan icons.
Don't redo it.

## Open items, in order

1. Check the 12 call pages in the browser at 1440, 390 and 320 px, in en and /he: the play button,
   tool rows opening, no sideways scroll, no console errors. The last automated check
   (lines, dashes in Hebrew, step ids) may not have finished, so run it again.
   - In dev, a page can serve stale HTML and show a hydration warning on the bar heights.
     Restarting the dev server clears it.
2. Yam reviews each call's wording in English and Hebrew.
   - Note: the appointment-booking call books in Google Calendar and only confirms by WhatsApp, with no
     "reminder the day before", while that page's text still mentions Cal.com and a reminder.
3. Pricing: confirm the monthly-only change is complete, and that `npm run check` passes.
4. The 6 use-case heroes: open on a live demo, after elevenlabs.io's use-case pages.
5. Things only Yam can give (STATUS.md, "Waiting on the owner"):
   - live minutes figures for the homepage counter;
   - the Survey widget code;
   - each agent clip's language and the words spoken (captions);
   - the Matenix CEO's approved quotes and the spelling of his name;
   - Mika's coupon rules;
   - which compliance badges are really planned;
   - the Facebook URL and the correct X handle;
   - real live-demo keys;
   - the email env vars (RESEND_API_KEY and the *_MAIL ones).

## Getting data from the app (only if needed)

Use Claude in Chrome (Yam's own Chrome is signed in). Open
`app.hyper.sc/v1/call-center` in a new tab and open a call. The call's id is in
`performance.getEntriesByType('resource')`, in any URL with `call_id=eq.<id>`. Then, in the page,
`fetch(url, {credentials:'include'})` each of these:

- `/v1/api/calls/<id>`
- `/v1/api/calls/logs?call_id=eq.<id>`
- `/v1/api/workflows/sessions?call_id=eq.<id>`
- `/v1/api/workflows/sessions/step-runs?call_id=eq.<id>`
- (`/v1/api/tools` lists the tool slugs)

`JSON.stringify` the results and use `navigator.clipboard.writeText`, then save them with PowerShell
`Get-Clipboard -Raw` into `Desktop\call-sample\`, and clear the clipboard after.
Never into the repo. Never save HAR, cURL or headers (they carry the login).
Close the tab when done.

## Older open items (from 2026-11-13, still valid)

- The legal pages (`/terms-of-service`, `/privacy-policy`) still state the old plans. Ask Yam before changing them.
- The app must support what `/pricing` promises (rollover, plans at sign-up). That's for Alex (CTO).
- The feather pen (`master-cursor/`): Alex picks one of the three cursor versions. Don't delete any until Yam says.
- The thinking animation is parked until Alex picks between Thinking Orbs and ldrs.
- Ideas Yam liked: a guided builder demo on industry pages (after stackai.com), and a better-looking
  live demo box.
- Yam's other rules are in `.claude/HANDOFF.md` ("My rules"): only Paradox-Y repos, references first,
  ready-made components first, KISS.
- Gotchas:
  - Google Sans has only weights 400, 500 and 700.
  - The en and he messages need the same keys and arguments.
  - No CSS blur near anything that moves.
  - `/dev/` pages exist only in development.

## In progress when the account ran out (2026-12-09): mobile QA

**Done later on 2026-12-09:** all findings fixed and all 102 pages checked; see the top of "Now" in `docs/STATUS.md`.

Yam asked: go over the whole site and make sure it works and looks right on
iPhone and Android, with no bugs or glitches.

Done so far:

- All 103 pages (sitemap + /customers/kisluk-engineering, en and he) return 200. If many pages suddenly return 500 with "Unexpected non-whitespace
  character after JSON", the dev cache got corrupted by parallel requests:
  stop the server, delete `.next/dev`, start it again, and load pages one at
  a time.
- Sweep method: open http://localhost:3000/robots.txt in the browser pane and
  load each page in an iframe at 320, 390 and 412 px; check
  `documentElement.scrollWidth`, elements sticking out, tap targets under
  24 px, inputs under 16 px (iPhone zooms on focus) and broken images. The
  tool times out after 45 s, so start the run without awaiting and read the
  results in turns.
- Results for the first ~31 pages: no sideways scroll anywhere checked.
  Found: form fields at 15 px (fixed: `components/forms/fields.tsx` INPUT is
  now `text-base sm:text-[15px]`); FAQ `<summary>` rows on /affiliates (and
  likely /partners) are 23 px tall; small text links ("Read more" on /blog,
  the category link on posts, "About the affiliate program") are 17 to 23 px
  tall. Not fixed yet: give them more vertical padding (py-2 or a min-h of
  44 px on touch).
- A code review in 5 areas (Workflow "mobile-compat-review") was running;
  its findings were not read yet. Re-run it if lost.

Next: finish the sweep for the remaining pages, read and verify the review
findings, fix the real ones (high and medium first), recheck the fixed pages
at 320/390/412 in en and he, run `npm run check`, update docs/STATUS.md.

### Sweep results, 55 of 103 pages (at 320/390/412 px)

Checked: /, /he, /pricing, /solutions, customers (kisluk, matenix, list),
/affiliates(+apply), all blog pages, all careers pages, /contact-us, /dpa,
in English, and in Hebrew up to the careers pages.

- No sideways scroll and no broken images on any of them.
- iPhone zoom: only the apply forms (fixed in `components/forms/fields.tsx`).
- Small tap targets (17 to 23 px tall), all small text links. Fix them by
  giving each link more vertical padding (for example `py-2 -my-2`, so the
  layout doesn't move):
  - FAQ `<summary>` rows and "See the partner program" on /affiliates
    (likely /partners too);
  - "Read more" on /blog;
  - the category link above each post ("Tutorials", "General"; in Hebrew
    "כללי" is 23×19);
  - "All positions" on each role page;
  - the email and phone links on /contact-us (and a 16×16 icon button
    there);
  - "About the affiliate program" on the apply page.
- Not checked yet: /he/contact-us onward in Hebrew (customers, industries,
  partners, press, product pages, trust, use cases), and in English:
  industries, partners, press, privacy, product pages, terms, trust,
  use cases.

The code review findings (5 areas, most severe first) are in `docs/MOBILE-REVIEW.md`. Start with the high ones, such as "/#live-demo" links jumping back to the top after 2 s (components/HomePage.tsx).
