# Status

Where the work stands. Last updated 2026-10-13.

Read this when asked to continue the work, and update it when a task
lands: move finished items out, add what is next.

## Now

Shipped most recently:

- **Hebrew site at /he** (owner's ask, 2026-10-12/13; branch
  `feat/i18n-hebrew`, PR open, not merged). English stays at `/`, pixel
  for pixel (Playwright baselines at 390 and 1440, see `tests/visual/`).
  - next-intl with `app/[locale]`; every English string is in
    `messages/en/*.json`, the Hebrew in `messages/he/*.json` (same keys,
    checked by `npm run check:messages`). Posts and roles have Hebrew
    MDX in `content/posts/he` and `content/roles/he`.
  - Everything is in Hebrew except the privacy policy, terms and DPA:
    `/he/privacy-policy`, `/he/terms-of-service` and `/he/dpa` redirect to
    English. A Hebrew 404 is the English one (see CLAUDE.md).
  - Heebo only on /he, self-hosted in `public/fonts/heebo` and preloaded
    on Hebrew pages only; until it arrives, Hebrew letters are drawn in
    Arial scaled to Heebo's width per weight (`globals.css`), so nothing
    re-wraps when it does (a throttled phone's layout shift on use-case
    pages went from 0.13-0.15 to 0). The language switcher is in the
    footer only;
    hreflang, `og:locale`, sitemap alternates and a Hebrew share card.
  - The copy was rewritten page by page to the owner's rules (native
    Israeli voice, plural address, no dashes, no formal words, same line
    count as English, no lone last words) and checked at 390 and 1440.
  - Hebrew-only explainer posts for early searches (owner's go-ahead,
    2026-10-13), after Datadog's knowledge center: "מה זה סוכן קולי"
    (`what-is-a-voice-agent`), "סוכן קולי מול IVR" (`voice-agent-vs-ivr`)
    and "מזכירה וירטואלית לעסק" (`virtual-receptionist`). Each links to
    its use-case and product pages and uses only facts already on the
    site. Their English addresses redirect to `/blog`.
  - Waiting: the owner's read of the Hebrew; Sigalit Kisluk's approval of
    her Hebrew quotes before the Kisluk story is unhidden; the Matenix
    quotes are drafts in both languages; the Hebrew spelling of real
    names (אליאסף נחמני, סיגלית קיסלוק, ים קיסלוק, אלכסיי יוסופוב).

- **Website widget: "How it works" as layers, after livekit.com** (owner's
  ask, 2026-10-11; `components/deploy/WidgetLayers.tsx`). It replaces the
  four flat "Channel, workflow, agent" cards (`ChannelFlow`, now deleted).
  - The card pins for three screen heights while four steps light in turn:
    your website, the widget, the workflow, the agent. The owner wants the
    story to start from what the visitor already knows.
  - Beside the steps, an exploded stack of four layers spreads around the
    step's layer. Each layer is a plain line drawing (owner's call: an
    abstract diagram, not app screens) with a blue mark of the layer
    inside it. On the last step the agent answers back to the website.
  - LiveKit's numbers are read from its code (see CLAUDE.md). The colours
    are Hyper's: the page's navy card and blues.
  - Open: the step wording is Claude's; the owner may edit it.

- **Phone calls: one page, and a hero of phones** (owner's design,
  2026-10-10, after voiceflow.com's "One agent, every channel"):
  - The Product menu's Deploy column and `/solutions` have one "Phone
    calls" link and card, instead of Inbound calls and Outbound calls.
  - Under the hero, `components/deploy/PhoneDeck.tsx` replaced the
    ChannelFlow strip. Six phones show a made-up "Example Bank" and Avi
    (`lib/phone-deck.ts`): an inbound call, a WhatsApp follow-up, a
    reminder call, an SMS, an after-hours call and a callback. Voiceflow's
    deck numbers are read from its code (see CLAUDE.md).
  - The front inbound call is on Maya's phone, so it plainly comes in
    (owner's ask): she types the bank's number on the keypad, taps call, it
    rings about 3 s, and Avi answers. The after-hours call shows the other
    side: the bank's phone, locked, rings in the Dynamic Island and Avi
    answers (the old hyper.sc hero's 1 s / 2.5 s timing).
  - The conversation then types in, with each tool as a chip ("Verify
    identity" → "✓ Identity verified").
  - Owner's picks: phones in the 2026 Pro Max's shape on iOS 27 with the
    Glacier frame; Hyper-blue glass screens, not black.
  - WhatsApp opens with its "For further messaging with us, please
    approve" message and the customer's quoted Approve, as on the owner's
    own WhatsApp.
  - Drawn in code: no Apple images or app icons. SMS is a new claim the
    owner confirmed.
  - Open: the wording of the six scripts and captions is Claude's; the
    owner may edit it.

- **Homepage on phones** (owner's ask, 2026-10-10): checked at 375 and
  320 px (no sideways scrolling, no errors, the menu and the demo's phone
  field work). The section titles were 48–68 px on phones, bigger than
  the 42 px headline; they are 36 px now, from `sm` up unchanged. "Every
  role. Every strategy. Every hour." breaks only between its phrases, and
  the Built in Minutes diagram fits its card. Owner's calls: the header
  stays as it is on phones (it floats over the page and doesn't hide on
  scroll); the "Live demo" pill wrapping to two lines at 320 px and the
  Login button turning pale over blue sections are left as they are.
- **Website widget hero, after attio.com/platform/web-agent** (owner's
  ask; shipped 2026-10-10, #59; the owner loved it, so don't change it
  unless asked).
  `components/deploy/WidgetHero.tsx`, built from Attio's own code and
  numbers, in Hyper's colours:
  - The "Website widget" pill sits above the headline.
  - Lines shoot out along a grid to the insurance site's pages
    (`example.com/claims`…), light each page as they arrive, then race back.
  - After that, a page pulses into the widget every 2.5 s, and hovering a
    page sends one.
  - Attio's opening too (owner's ask, 2026-10-10; it replaced showing the
    headline at once): the pill waits mid-hero while the lines run, at
    3.95 s flies up to its place in 700 ms as the scene rises one grid
    cell, and the headline, text and buttons fade in from 4.65 s, 100 ms
    apart. Numbers read from Attio's code and measured frame by frame on
    its page. The fade is CSS from the first paint, so the copy shows even
    without the script; reduced motion shows the finished hero at once.
  - Each page and its line stay clear of the text at every width. Pages
    that don't fit are left out: ten on wide screens, three or four on
    phones.
  - No shadcn component does this (Magic UI's Animated Beam is the
    closest), so there is no new dependency.
  - The drawn insurance page (`WidgetBrowser`) moved to the first section
    below the hero, and the sections now alternate white and grey.
  - "How it works" below is now the layers (see the entry above).
- **Homepage live minutes** (owner's ask, shipped 2026-10-10), in place of
  the savings calculator and the newsletter (both gone): "No AI hype here.
  Just live minutes.", after zapier.com/ai and attio.com, in Hyper blue
  (`components/home/LiveMinutes.tsx`, `Odometer.tsx`). A big odometer of
  minutes on live calls, a growth curve that draws in, three facts the site
  already states, and "Don't take our word for it" with the live demo and
  sign-up. The owner likes it as it is: don't change it unless asked. The
  counter shows only real figures (`lib/live-stats.ts`); until the owner
  sends them, production leaves it out (see Waiting on the owner).
  Fixed 2026-10-11 (owner's ask): both animations used to play as soon as
  the heading showed, so they were over before anyone scrolled down to
  them. Now each waits until it is on screen itself. The count rolls up
  from 0 over 1.8 s (owner's pick) and then keeps climbing, and the curve
  draws. Without the script, the server still renders the real count and
  the finished curve.
- **Workflows hero, after attio.com/platform/workflows** (owner's ask;
  shipped 2026-10-10, #57; Hyper's colours, no new ones). The pitch on the left; on the
  right `components/workflow/WorkflowRun.tsx`, one call running through
  the store's workflow in the app's node colours: each step runs, then
  completes, the line to the next draws, and the call ends on Order status
  or Complaint, taking the other one next time. It pauses off screen;
  reduced motion shows a finished run. The copy of the builder
  (`LiveWorkflowCanvas`) is off the page, too much (owner's call); the
  component stays for later. Sections alternate: white hero, grey Nodes,
  white Tools, grey Questions.
- **Industry pages, redesigned** (owner's design; shipped 2026-10-10, #56;
  after ElevenLabs, Attio and Voiceflow but in Hyper's own colours from the
  live hyper.sc, no new colours). The hero is "Start from this prompt": the
  industry's prompt types itself into the homepage's prompt box, with its
  tools connected (`components/solutions/IndustryHero.tsx`). Then the
  example call on Hyper blue `#0D3897`, what it handles (white), how it
  works (grey `#F9FAFB`), Why Hyper (dark), questions (white) and more
  industries (grey), where the page ends: the owner removed the closing
  "Build your agent in under an hour" panel (2026-10-10). Band styles are `BAND_BLUE` and
  `BAND_GREY` in `components/section-styles.ts`. Use-case pages are
  unchanged.
- **Kisluk Engineering story hidden** (owner's call, shipped 2026-10-10,
  #55): `hidden` in `lib/customers.ts`; flip it to bring the story back.
- **Search basics** (owner's ask; shipped 2026-10-09, #54; see CLAUDE.md,
  "Search"). Short titles in the words people type, a canonical address
  and share card on every page, structured data naming Hyper with Hyper
  Sales, Hyper-Sales, hyper.sc and הייפר, FAQ and breadcrumb data, an
  honest sitemap and robots file, and the header logos 940 KB → 4 KB.
  The site address is `https://www.hyper.sc`.
- **The agents' own clips on `/product/agents`, moving like Fruitful's
  guides** (owner's clips and ask; shipped 2026-10-09, #52). The five cards are Avi,
  Mika, Jasmin, Yoni and Robert (Jasmin and Robert took Noga's and
  Nadav's places; their faces are those photos). Each has three files in
  `public/videos/agents/`, cut by Claude from the owner's 34–38 s clips:
  `<name>.mp4` (the whole clip with sound, 720×960, for the pop-up),
  `<name>-preview.mp4` (about 8 silent seconds of talking, 540×720, the
  hover loop) and `<name>.webp` (a smiling still, the card's poster). The
  motion is read from Fruitful's code: the row rises in card by card when
  it scrolls in (lg+, only if it starts below the fold); hover grows a
  card to 115% and tilts it to a random angle within ±8° (a new one each
  time) on Fruitful's bounce curve, sampled into a CSS `linear()`;
  leaving settles it at a new tilt within ±3°. The "More about …" pill
  sits 20 px right of the hand pointer, top level with its tip, and
  follows on a spring that swings with vertical speed. The cards no
  longer carry the name and language (Fruitful's don't); the pill and the
  pop-up do. Open: which language each clip speaks (the cards say
  English, Spanish, Arabic, French, German) and the words spoken, for
  captions.

- **Agent cards on `/product/agents`, after fruitful.com/guidance**
  (owner's call, 2026-10-07; `components/agents/AgentGallery.tsx`): a
  click opens a pop-up with the clip (sound on, captions as a chip), a
  bio, three style words, the setup, "Create an agent like …" (sign-up
  prefilled with the agent's use-case prompt) and ‹ Meet › to the
  neighbours. Below lg the cards swipe sideways. The bios and style
  words are Claude's drafts for the owner to approve (`lib/agents.ts`).

- **Bring your own model (BYOM)** (owner's wording, 2026-10-07): a box
  under the Pipeline card on `/product/agents` ("Need a model that isn't
  listed? Tell us which one and we'll add it for you. It can even run on
  dedicated hardware.") and DPA §4.2 rewritten to match: Hyper is
  model-agnostic and adds any model a customer asks for; a provider not
  in Schedule A is named first and becomes a Sub-processor for that
  customer only. The old clause (customers connecting their own provider)
  was wrong. DPA "Last updated" is October 7, 2026.

- **Use-case pages, shorter end** (owner's call, 2026-10-07): no "More
  than a voice that answers" (Why Hyper) and no closing "Build your agent
  in under an hour" block; "Start from this prompt" moved to just above
  "More use cases", where the page now ends. Industry pages are
  unchanged.

- **Safari pass (2026-10-07):** all 51 pages checked in Safari 17.6
  (driven by safaridriver) at 1440 and 375 px: no sideways scrolling,
  broken images or errors; menus, tabs, hovers, the phone menu, the demo
  aura (WebGL) and the contact door work. Fixed: the homepage prompt
  box's colour lines flickered (blurred glows; now mask fades, #47), the
  contact form's title sat under the fixed header on laptop-height
  screens, and the live demo no longer requests a call token before a
  phone number exists (a failed request and console error on every
  visit). Left as is: in Safari the contact and chat text boxes don't
  grow with their text (`field-sizing` is Chrome-only); they keep a
  fixed height.

- **Survey is a use case** (owner's call, 2026-10-07; it was listed under
  Industries). `/industries/survey` redirects to `/use-cases/survey`. Its
  page was rewritten as a use case (callbacks, follow-up by score), it is
  the sixth `/solutions` tab with its demo (red aura; green drew too pale) and the workflow
  Claude designed for it (`lib/workflows.ts`; the agent is Noa, calling
  for Juniper Home, a made-up home goods store), and the sixth homepage
  example chip (the chips were tightened from tablets up so all six fit
  on one line). The owner builds the workflow and its widget in the app
  from Claude's spec; until its widget ID arrives, the Lead qualification
  widget answers the Survey demo (owner's call).

- **Solutions review (2026-10-07):** a code and phone pass over
  `/solutions`, the use-case and industry pages and their components. All
  13 pages checked at 320 and 375 px: no sideways scrolling. Fixed: the
  tab demo's call view collapsed to nothing on phones (its stacked boxes
  are now a grid), the workflow card's tag squeezed the summary on
  phones, the Sales and Booking graphs shrank past readable (they now
  swipe sideways inside the card from the middle), small tap areas on the
  breadcrumbs and standalone links, and the full-size demo could overflow
  next to a scrollbar at about 1160 px. The `/solutions` channel cards now
  open their pages (Phone calls, Website widget, the API docs).

- **A live demo per use case** (shipped 2026-10-06; fine-tuning next): all
  five use cases (first Receptionist and Lead qualification) have the homepage live demo, with their own agent and aura
  color, across their `/solutions` tab (laid out like the homepage's, the
  workflow below; owner's call) and as a section on their
  page (`#live-demo`; the page's demo buttons jump there). Same components
  as the homepage, configured from `lib/demo-agents.ts`. A phone verified
  once works for every demo until refresh (`VerifiedPhoneProvider` in the
  root layout). On `/solutions` one demo serves every tab: a tab switch
  changes only the aura color and the agent's name in its sentence
  (owner's call), and ends a call with the previous agent. All five
  agents are live on the owner's widgets (Sales: Avi; Lead qualification:
  Mika), and every tab shows that agent's real workflow, drawn from the
  owner's builder screenshots (`lib/workflows.ts`; Sales and Booking,
  whose paths meet again, as placed graphs in
  `components/workflow/GraphWorkflow.tsx`). Colors were Claude's pick (Sales blue, Support pink,
  Booking orange, Lead qualification violet); the owner may change
  them. Receptionist is the owner's pick from LiveKit's aura demo
  (`#008ca8`, color shift 2). This machine's
  `.env.local` has no LiveKit keys, so real calls are tested by the owner.

- **Kisluk Engineering customer story** (`/customers/kisluk-engineering`):
  a family maker of agricultural machinery since 1936 that uses the
  website widget, in Hebrew, to explain the company, qualify buyers and
  transfer them to the team. Sigalit Kisluk (COO) approved her quotes
  (2026-10-06); change their wording only with her approval. The example
  conversation is in real Hebrew with an English translation
  (`ExampleCall` takes `lang` and per-line `translation`). On
  `/customers` Matenix comes first (owner's call) and every other card
  has its photo on the right; the first story is also the one on
  `/solutions`. The story pages share
  `components/customers/StoryParts.tsx`. The owner chose to keep the
  current photo and not to mention the family tie.
- **Contact Us: the animated logo on the blue side** (owner's spec). The
  door starts closed, opens while the pointer is over the blue side
  (2.4 s, no wait), and closes along the same path when it moves to the
  form. Switching sides mid-way turns it around. On touch screens a tap
  toggles it. The "Get in touch" text stays under the logo.
  - The door also opens once someone starts writing in the form, whatever
    the pointer does. It opens once, closes if they erase everything, and
    stays open after the message is sent. Only text fields count, not
    spaces or a message pre-filled from the link. This added an
    `open` prop to the components and `npm run logo:export`.
- **Animated logo components** (`components/AnimatedLogo/`, see CLAUDE.md):
  the door-opening animation the owner approved, in color and monochrome,
  as React components with props for timing, trigger, easing, loops,
  colors and scrubbing. The playground is at `/dev/animated-logo`
  (development only).
- **Blog covers:** the Workflows post's cover is the owner's screenshot
  of the app's builder (approved by the owner for this post; cropped to
  the canvas, no browser bar or sidebar, on the app's own background so
  it fits both the 16:10 cards and the 2:1 post hero). The Resources
  menu card now shows a post's cover when it has one. The other six
  posts still use generated gradients; ask the owner which cover each
  gets.
- **"We're hiring"** tag on Careers in the Resources menu (desktop and
  mobile), shown only while `content/roles/` has an open role.
- **Contact page:** its email link opened `hello@studio.com`; it now
  uses the real contact address.
- **Resources menu** (owner's call, after NLPearl's simpler menu): no
  Learn column. Blog is the first link under Company (Tutorials and
  Announcements are tabs on the blog; the footer still lists them), then
  the Partners column and the featured post card.
- **No Act column in the Product menu** (owner's call): Human handoff,
  Book meetings and Update your CRM were too small for pages of their
  own. Handoff is the Workflows page's Transfer node; booking, CRM
  updates and the rest are tools a Task node uses, shown in a short
  "Give each task its tools" section with the hero's integration logos
  (no tool-by-tool list). The menu is Build and Deploy only, and
  Workflows' tagline is "Steps, tools and handoff".
- **`/press`:** the light banner is gone, and a founders photo
  (`public/press/media/hyper-founders.jpg`, GPS and camera metadata
  stripped) sits above "Need something else?", captioned "from left:
  Alexey Yusufov (CTO) and Yam Kisluk (CEO)". The dark
  banner's PNG now has a transparent background (white wordmark, blue
  door), so its card previews it on the dark surface.
- **Example businesses vary by page** (owner's call: no single example
  everywhere). Each product page has its own made-up business and agent:
  Phone calls = a bank (Avi), Website widget = an insurance company
  (Jasmin), Workflows = an online store (Mika), Knowledge base = a hotel
  (Yoni). Use `example.com` addresses, never a real-looking domain.
- **`/product/website-widget`** (`app/product/website-widget/page.tsx`):
  the Attio-style hero (`WidgetHero`), then an insurance company's car
  insurance page in a drawn browser with the
  widget open (`components/deploy/WidgetBrowser.tsx`); a visitor talks to
  Jasmin in the browser and the plan she reads lights up. Then the real
  script-tag snippet (placeholder ID) and the custom-button option,
  a widget per page with its own workflow, "reads each page" (links to the
  Knowledge base page), "How it works" (`WidgetLayers`, see Now), a
  "you've already met one" callout (the homepage live demo is a widget)
  and an FAQ. All of the Product menu's Build and Deploy links now have
  pages. The owner removed the "Make it look like your website" section
  and its widget style examples.
- **`/product/phone-calls`** (`app/product/phone-calls/page.tsx`): the
  Deploy column's one Phone calls link (since 2026-10-10; it used to be
  Inbound calls and Outbound calls), with `#inbound` and `#outbound`
  sections the hero's pills open. The hero ends on the phone deck (see
  Now). Claims the owner confirmed: numbers are bought on the app's
  Telephony page; outbound calls start from the Call button (scheduled),
  customer-asked callbacks, or automations via the API; WhatsApp works on
  the same number; Hyper sends SMS from the number (2026-10-10);
  Enterprise (say "Enterprise", no plan name) adds multiple lines and
  number transfers from other providers.
- **`/product/knowledge-base`** (`app/product/knowledge-base/page.tsx`):
  a made-up hotel's knowledge base drawn in code
  (`components/knowledge/KnowledgeBaseCanvas.tsx`; folders inspired by
  the owner's macOS reference, not copied): a caller asks, the file that
  holds the answer and its folder light up, Yoni answers. Then the four
  sources the owner confirmed (products and services, PDF files, other
  documents, the website: scraped whole or page by page), "How it
  answers" (`components/knowledge/CagRagSection.tsx`: the owner's smart
  knowledge base uses CAG for instant answers and RAG for specific
  details) and an FAQ, no
  `ClosingCta`. In the app, products and services live on the Products
  page. All three Product pages are now live from the menu.
- **`/product/workflows`** (`app/product/workflows/page.tsx`): a light
  copy of the app's builder drawn in code
  (`components/workflow/LiveWorkflowCanvas.tsx`, shaped like the owner's
  builder, for an online store) where a "live call" lights up one branch
  per call; it pauses off screen and in hidden tabs. The canvas has the
  app's node types: Say (orange quote, a quoted line), Task (blue
  clipboard, menu button), Transfer (amber), End (red). Then the four node
  types explained (the owner's words: Say makes the agent say exactly
  something; Task gives it a job and its tools — say "tools", never
  "actions") and an FAQ. The owner removed the templates section and the
  `ClosingCta` from this page. The `/solutions` showcase's drawn
  workflows moved to `lib/workflows.ts` and
  `components/workflow/DrawnWorkflow.tsx`.
- **`/product/agents`** after elevenlabs.io/voice-agents
  (`app/product/agents/page.tsx`, data in `lib/agents.ts`): five example
  agents (AI-generated personas in `public/images/agents/`, each with a
  real setup the owner confirmed), Realtime vs Pipeline with every model
  named, personality, 150+ languages, FAQ. Not interactive: the app has
  too many voices and languages to show. The Product menu's Build column
  is now Agents, Workflows, Knowledge base (`lib/products.ts`); a product
  without a page links to `/#features` until its page ships. Every model
  maker must be in `lib/subprocessors.ts`; xAI was added for Grok.
- **Hero fixes:** no hydration error for reduced-motion visitors, and the
  prompt box types for everyone, reduced motion included (owner's call).
- **Footer** after PolyAI's (`components/Footer.tsx`): link columns read
  from `lib/navigation.ts`, social icons and legal pages, and the
  support email as a `mailto:` link. The owner removed the footer's
  newsletter sign-up, and the homepage's went with the savings calculator (2026-10-10): there is no newsletter form on the site.
- **GPT-LIVE-1 launch bar** above the header, on the homepage only (owner's
  call, 2026-10-06; it used to be on every page)
  (`components/AnnouncementBar.tsx`), after ElevenLabs'. It links to
  pricing. GPT-LIVE-1 is a model available on Hyper, not one we built,
  so the copy says "on Hyper", never "our model".
- **`/solutions`** after elevenlabs.io/voice-agents, with the agent
  showcase (`components/AgentShowcase.tsx`): a tab per use case, the
  agent on the left and an example workflow, drawn in code, on the
  right, then the industries as cards. The Solutions menu
  follows ElevenLabs' too: use cases first with short taglines; its
  column headings open the matching section of `/solutions` (Use cases →
  the showcase, Industries → the industry cards). The owner
  does not want the showcase on the homepage, nor a platforms strip or
  `ClosingCta` on `/solutions`.
- **One Solutions overview.** `/solutions` replaced the `/use-cases` and
  `/industries` overview pages, which now redirect to its sections. Detail
  pages' breadcrumbs and "All …" links point there too.

## Next

**Hebrew search, next steps** (found while tuning /he after Datadog's
playbook, 2026-10-13; the owner wants both, 2026-10-13):

1. Homepage, both languages: on a throttled phone the opening splash
   delays the largest paint to ~13 s and shifts the layout by 0.8 as it
   closes (it animates its height). Animating it with a transform instead
   would bring the shift to 0. An English change, so the owner decides.
2. Every page, both languages, preloads 34 font files (703 KB: every
   weight of Denton, Untitled Sans and Serif, Inter, Roboto…), whether
   the page uses them or not; Hebrew pages use none of them. On a slow
   phone they share the connection with what the page needs. Preloading
   only the weights the first screen uses would make pages load faster.
   An English change, so the owner decides.

**Search, next steps:** once the Hebrew site is merged and deployed, add
the /he pages in Search Console; then the hotel page as the first industry page built
for its searches ("voice AI for hotels"), the pattern for the rest. Today
the live hyper.sc is the old site (5 pages, all titled "Hyper"): nothing
here ranks until this one is deployed.

**Industry pages** (next session, the owner's idea, 2026-10-07): make them
stronger with real data and new interactive components, in the spirit of
the blog's charts and diagrams but new ones. Plan it with the owner first.

Still open:

1. **`/solutions`**: more sections after elevenlabs.io/voice-agents, for
   example voices you can play and an FAQ.
2. **Footer:** the X handle and Facebook URL (see Waiting on the owner).
3. **GPT-LIVE-1 bar:** review the copy with the owner; it must change by
   November 1.

The owner likes the header's Solutions menu, the Customer stories pages
and the use-case pages as they are; leave them unless asked.

## How the owner works

- Plans first when a structure is unclear: they ask for a simple diagram
  before any change.
- Reviews in the browser, then approves with "ship it". Short answers
  are preferred.
- Design references used so far: Retell (header menus), Cyera (menu
  feature cards), Bland (Trust Center, solution pages), PolyAI (footer),
  ElevenLabs (launch bar, `/solutions`, Solutions menu, `/product/agents`).

## Waiting on the owner

- **Live minutes figures** for the homepage counter: total call minutes
  Hyper agents have handled, the date counted, and minutes per day lately
  (or an API that returns the total). They go in `LIVE_MINUTES` in
  `lib/live-stats.ts`; until then the counter is hidden in production.
- **Launch for search:** deploy this site to hyper.sc with
  `NEXT_PUBLIC_URL=https://www.hyper.sc`, then add hyper.sc and
  hyper-sales.com to Google Search Console and Bing Webmaster Tools and
  submit `https://www.hyper.sc/sitemap.xml`. Point LinkedIn, X, Product
  Hunt, G2, Crunchbase and directories at hyper.sc with the same name.
- **DPA §4.2 (BYOM):** a lawyer's review, and an email to customers about
  the change (§14.3: material changes are notified by email).
- **Agent clips:** the language each clip speaks, so the cards' languages
  match, and the words spoken, for captions (`<name>.vtt` next to the
  clip, then `captions` in `lib/agents.ts`). Also approve the bios and
  style words there, including Jasmin's and Robert's.
- **November 1, 2026:** Basic loses GPT-LIVE-1. Change the launch bar's
  text then, or retire it (`SHOW_ANNOUNCEMENT`).
- **Sub-processor notice (2026-10-05):** xAI was added and the OpenAI,
  Soniox and LiveKit purposes widened. DPA §8.2 needs an email to
  customers 30 days before; the owner sends it. Also confirm xAI's terms
  bar training on customer data, as the DPA says of every model provider.
- **Survey demo (remind the owner):** build the "Customer Survey" workflow
  in the app (spec from Claude, not in the repo), create its widget and
  send the widget code. Today the Survey demo borrows the Lead
  qualification widget (`survey` in `lib/demo-agents.ts`).
- **Live demos:** test a real call and verify-once with real keys (this
  machine's `.env.local` has none). The workflow node texts are cut off
  in the builder screenshots; the drawn ones complete them, so check the
  wording.
- **Agent showcase:** screenshots of the real workflows (put them in
  `public/images/workflows/` and set `image`), and later the builder's
  real workflow view in place of the drawn examples. Platform screenshots the owner shares are for
  planning only unless the owner says where one goes (so far: the
  Workflows post cover).
- **Social links** (`socialLinks` in `lib/constants.ts`): the Facebook
  page URL (the footer already has its icon), and the correct X handle.
  Today's link is `x.com/hyper.sc.ai`, but X handles cannot contain dots,
  so it most likely leads nowhere.
- **Matenix story** (`app/customers/matenix/page.tsx`,
  `lib/customers.ts`): the CEO's approved wording for every quote
  (replace `QUOTES` and `quote` word for word), Matenix's consent to the
  story, name and photo, and the spelling of the name (Eliasaf or
  Eliyasaf). Optional: real numbers and the official logo.
- **AWS:** what part of the product runs on it. If it processes customer
  data, add it to `lib/subprocessors.ts` (customers get an email 30 days
  before) and update the AWS card on `/trust`.
- **DPA lawyer review.** Vendor facts still to confirm: ElevenLabs,
  Cartesia, Inworld and Soniox do not train on customer data; Sentry
  keeps data 30 days; recordings are deleted at 90 days; vendor
  locations; whether Stripe, Anthropic and Vercel belong in Schedule A.
- **Production env vars:** `RESEND_API_KEY` (without it, affiliate and
  partner applications show an error), `NEXT_PUBLIC_CAREERS_MAIL`,
  `PRESS_MAIL`, `PARTNERS_MAIL`, `APPLICATIONS_FROM`.
- **Sign-up prefill:** the hero and every Solutions page send people to
  the app's `/signup?prompt=…&integrations=…`. The app's sign-up page
  must read those params. That code is in the app repo, not this one,
  so it is not ours to change.
- **Repo access** for D-zigi (CTO), who will review the whole repo.
- Optional: a security@ address for the Trust Center (today it uses the
  contact address).
- Check Twilio's, Meta's, Google's and AWS's brand guidelines before
  showing their logos anywhere new.

## Later

- Merged branches are still on GitHub. Deleting them is the owner's
  call.

## Setting up a new machine

- Clone `Paradox-Y/landing-sandbox`, run `npm install`, then copy the real
  `.env.local` into the folder (or copy `.env.example` and fill it in).
  The real values are kept off GitHub; without them the live demo and
  forms fail locally, but the pages render.
- `npm run dev`, then open http://localhost:3000.
- `gh` signs in with a fine-grained token limited to this repo:
  Contents read/write, Pull requests read/write, Metadata read-only.
  Never paste a token into a chat.
