# Mobile review findings (2026-12-09)

Code review for iPhone and Android, by area (1 header/footer/homepage, 2 product pages, 3 solutions/customers/pricing, 4 editorial, 5 other landing pages). Not fixed yet; verify each before fixing. Already fixed: form fields 16px (components/forms/fields.tsx).

## Area 1

Editorial area review (read only, no files edited). I checked every page under app/[locale]/(editorial), components/mdx, MdxContent, the components those pages use (programs, careers, press, PostCard/PostCover/FeaturedPost/PostIndex/CategoryFilter, forms/fields.tsx), lib/applications and the .editorial CSS. There are 8 findings, most severe first.

1. **iOS zooms in on every apply-form field. Severity: medium.**
   - Where: components/forms/fields.tsx:15
   - Affects: iPhone (any iOS), /affiliates/apply and /partners/apply, en and he.
   - Why: `INPUT` uses `text-[15px]`, and the input, select and textarea all share it. iOS Safari zooms the page when it focuses a field under 16px and stays zoomed. The site sets no `maximum-scale`, so the default viewport applies.
   - Fix: in `INPUT`, change `text-[15px]` to `text-base sm:text-[15px]`.

2. **Errors the server returns are off-screen on a phone, so Submit looks like it did nothing. Severity: medium.**
   - Where: components/programs/AffiliateForm.tsx:44 and PartnerForm.tsx:43 (the `<form action>`), errors rendered by fields.tsx:72.
   - Affects: phones of every width.
   - Why: the browser catches empty fields itself (`required`). The phone and website format checks (`refine` in lib/applications/schemas.ts:29 and :44) and the "invalid"/"sendFailed" alert only come back from the Server Action. On a phone the user is at the Submit button. The phone field's error and the FormAlert at the top of the form are a screen or more above, and nothing scrolls or moves focus to them.
   - Fix: give each form a ref, then add `useEffect(() => { if (state.status === "error") formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]')?.focus(); }, [state]);`. Also add `tabIndex={-1}` to the `FormAlert` div so it can take focus. Focusing a field scrolls it into view on iOS and Android.

3. **The code block's copy button is invisible on touch screens. In Hebrew it also covers the start of the code. Severity: medium.**
   - Where: components/mdx/CodeBlock.tsx:34
   - Affects: all phones, on the 10 posts with code blocks.
   - Why:
     - The button is `opacity-0 group-hover:opacity-100`, so a phone never shows it. It is still tappable, so a tap on the top corner of the code copies or flashes it without the user knowing it is there.
     - Code is forced to `direction: ltr` (globals.css:955), but the button is placed with `end-2.5`. In RTL that puts it top-left, over the first characters of line 1.
   - Fix: change the classes to `absolute right-2.5 top-2.5 ... opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 focus-visible:opacity-100`. Tailwind 4.3 has `pointer-fine`. Physical `right` is correct here because the code is always LTR; say so in a short comment.

4. **LineChart text is unreadably small on phones. Severity: medium.**
   - Where: components/mdx/LineChart.tsx:226-230
   - Affects: 320-430px. The chart is in 5 English and 5 Hebrew posts.
   - Why: the SVG has a fixed 660-unit viewBox and tick labels at `fontSize="11"`. At 320px the chart is about 262px wide, a scale of about 0.4, so ticks render at about 4.4px. At 430px they are about 6px.
   - Fix: do what FlowDiagram does. Add `overflow-x-auto` to the wrapper div and give the svg `min-w-[560px]`, so text renders at about 9px and the chart scrolls inside its figure.

5. **In Hebrew, LineChart's y-axis numbers are drawn into the plot. Severity: medium.**
   - Where: components/mdx/LineChart.tsx:228 (svg), :252 (`textAnchor="end"`)
   - Affects: Hebrew at all widths, 5 /he posts.
   - Why: the SVG inherits `direction: rtl` from `<html dir="rtl">`. With RTL, `text-anchor: end` puts the text's left edge at x=44, so "40%" and the other labels run rightward over the gridlines and the first points. CLAUDE.md says drawings that must not mirror get `direction="ltr"`, and this one doesn't have it.
   - Fix: add `direction="ltr"` to the `<svg>`. The Hebrew axis titles are middle-anchored single runs, and the browser still lays Hebrew letters out right to left inside them.

6. **In Hebrew, BarChart bars animate from the wrong side. Severity: low.**
   - Where: components/mdx/BarChart.tsx:85 and :90
   - Affects: Hebrew, 5 /he posts with BarChart.
   - Why: in RTL the fill div sits against the right edge of its track. Both `origin-left` and the inline `transformOrigin: "left"` scale it from its inner end, so each bar grows toward its start instead of out from it.
   - Fix: delete the inline `transformOrigin` and use `origin-left rtl:origin-right`.
   - Also, for containers of 28rem and up (not phones): change `@md:text-right` at :63 to `@md:text-end`. Otherwise, in Hebrew the label is pushed away from its bar.

7. **Several tap targets are under about 40px. Severity: low.**
   - Affects: all phones.
   - Where:
     - components/CategoryFilter.tsx:32: blog category pills, `py-1.5`, about 34px tall.
     - components/press/AssetCard.tsx:84: press download buttons, `py-1.5 text-[12.5px]`, about 30px.
     - components/forms/fields.tsx:255: CheckboxPills, `py-2`, about 36px.
     - Back links with 13px text and no padding, about 20px tall: components/programs/sections.tsx:284 and app/[locale]/(editorial)/careers/[slug]/page.tsx:97.
   - Fix:
     - Pills and download buttons: `py-2.5`, or add `min-h-10`.
     - Back links: add `-my-2 py-2`.

8. **Press file sizes appear only in a hover tooltip. Severity: low.**
   - Where: components/press/AssetCard.tsx:82 (`title={detail}`)
   - Affects: all phones.
   - Why: the size moved into `title` so the button row stays on one line, but touch devices never show `title`. Screen readers still get it through `aria-label`.
   - Fix (optional): under the button row, add `<p className="mt-2 text-[12px] text-prose-muted sm:hidden">` listing the sizes, so desktop keeps the one-line row.

**Checked and found fine in this area:**

- Video/audio, 100vh, blur near content that repaints, Date parsing, mouse-only handlers: none of these occur here.
- `.figure-wide` at phone widths and in RTL, CompareTable and plain tables (`overflow-auto`), and FlowDiagram (`min-w-[640px]` inside `overflow-x-auto`, which starts at the right in RTL).
- Transcript and ComparisonPanels at 320px.
- The honeypot `-start-[10000px]`: it overflows the unscrollable side in both directions.
- PostCover's `-webkit-mask-image` and its static blur, and the reveal hooks: content stays visible.
- Long URLs and emails: the posts' inline code is short and the emails are short.

**Outside my area, worth a global check:** body has `overflow-x: hidden` (app/globals.css:98) but html does not. iOS Safari can still pan sideways when something overflows, so it does not protect against overflow on iPhone.

## Area 2

AREA: shared chrome (header, mobile menu, footer, preloader) + homepage (hero, PenGuide, LiveDemo/agents-ui, LiveMinutes). Review only, no files edited.

How I checked: I read the code, then loaded the running dev server (localhost:3000) at 320x700 in English and Hebrew. Neither page scrolls sideways at 320 px (scrollWidth = 320, and no element sticks out unclipped except a harmless PrimaryButton shine on the side that can't scroll). The footer, hero, Logos, Features and LiveMinutes all lay out cleanly. Tailwind adds the -webkit- prefixes for mask-image and backdrop-filter (I checked the built CSS). The small pen rests correctly under the prompt box.

FINDINGS (most severe first)

1. HIGH: "Live demo" links from other pages jump back to the top of the homepage after 2 s. Affects all phones and desktop.
   File: components/HomePage.tsx:27-31. The mount effect runs `window.scrollTo(0, 0)` after INITIAL_LOAD_DURATION.
   Reproduced: on /pricing I tapped the footer's "/#live-demo" link. scrollY was 1257 (at the demo) for about 2 s, then 0.
   Every "/#live-demo" link from other pages is affected: header menu (lib/navigation.ts:160), footer (:219), ClosingCta, SolutionHero, IndustryHero, the product pages. On a phone the visitor sees the preloader and then the hero, never the demo.
   Fix: `if (!window.location.hash) window.scrollTo(0, 0); else document.getElementById(window.location.hash.slice(1))?.scrollIntoView();` inside the timeout.

2. MEDIUM: the "#live-demo" jump hides the section's heading under the fixed header. Affects all widths.
   File: components/LiveDemo/index.tsx:31. `<section id="live-demo" className="relative my-30 ...">` has no scroll margin.
   Verified at 320: after the jump the section top is 0 and "Try Our Live Demo" sits under the logo, Log in and Sign Up. This happens from the hero pill (PromptHero.tsx:74), LiveMinutes (:231) and the footer.
   Fix: add `scroll-mt-24` to that section, as the legal pages and AgentShowcase do.

3. MEDIUM: Hebrew phones, the hero's example chips fade on the wrong side. Below 640 px.
   File: components/Hero/PromptHero.tsx:109. The class `[mask-image:linear-gradient(to_right,black_80%,transparent)]` is physical.
   In RTL the row starts at the right, so the first chip ("סוכן מכירות") is faded out. The overflowing chips on the left are cut hard, so nothing shows there is more to scroll. Confirmed in a /he screenshot at 320.
   Fix: replace with `max-sm:[mask-image:linear-gradient(to_right,black_80%,transparent)] max-sm:rtl:[mask-image:linear-gradient(to_left,black_80%,transparent)]` and drop `sm:[mask-image:none]`.

4. MEDIUM: iOS zooms the page when someone taps the country flag in the live demo's phone field. iPhone, all widths.
   File: components/ui/command.tsx:76. CommandInput uses `text-sm` (14 px). The PhoneInput country picker (components/ui/phone-input.tsx:122-140) opens it in a Radix Popover, which focuses the search input on open, so iOS zooms right away.
   Fix: `text-base md:text-sm` on CommandPrimitive.Input, the same as components/ui/input.tsx.

5. MEDIUM: iOS zooms when someone taps the live demo's chat box during a call. iPhone.
   File: components/agents-ui/agent-control-bar.tsx:124-133. The textarea sets no font size and inherits `text-sm` from its wrapper (line 119).
   Fix: add `text-base md:text-sm` to the textarea's className.

6. MEDIUM: the last links in the mobile menu can be hidden under Safari's bottom bar. iPhone with the toolbar showing, all phone widths.
   File: components/Header/MobileMenu.tsx:301. The menu is `fixed inset-0 ... min-h-screen overflow-y-auto`. min-h-screen is 100vh, which on iOS is the tall viewport (toolbar hidden). The scroll box is then taller than what shows, so its bottom (the Social and Legal links) can't be scrolled above the toolbar.
   Measured at 320x700: the content is 815 px in a 700 px box, so it does scroll and the bottom area matters.
   Fix: drop `min-h-screen` (inset-0 already sizes it) and use `pb-[max(1.5rem,env(safe-area-inset-bottom))]` instead of the bottom half of py-6.

7. MEDIUM: page text runs visibly under the see-through header on phones. Below 768 px.
   File: components/Header/index.tsx:155-157. On phones the header never hides (`y: isMobile ? 0 : smoothY`) and has no background; only the buttons have a frosted fill.
   Screenshots at 320 show the hero subtitle, the "Try Our Live Demo" heading and the Hebrew headings showing between the logo, Log in, Sign Up and menu buttons as you scroll.
   Fix (pick one): give the bar a background once scrolled on phones, e.g. `max-md:bg-white/90` without a blur filter, toggled by a scrollY > 0 state; or let phones use the same hide-on-scroll `smoothY` as desktop.

8. LOW: the Log in button stays stuck in its blue hover fill after a tap. iOS and Android.
   File: components/AuthActionButtons.tsx:79-80. The hover state comes from onMouseEnter/onMouseLeave. A tap fires mouseenter, and mouseleave only fires after tapping elsewhere. Coming Back to the page (bfcache) shows the filled button.
   Fix: use motion's `whileHover`, or `onPointerEnter={(e) => e.pointerType === "mouse" && setisHovered(true)}`.

9. LOW: the global Enter key handler in the live demo fires from any field on the page.
   File: components/LiveDemo/welcome-view.tsx:212-224. A window keydown listener runs `buttonOnclick` on any Enter once a phone number is in.
   On the homepage, pressing Return in the hero prompt box submits the prompt and also triggers the mic permission request and an SMS or call start.
   Fix: attach the handler to the PhoneInput/OTP container (`onKeyDown` on the section), or check `event.target` is inside it.

10. LOW: in Hebrew, the preloader's dot touches the word. All widths.
    File: components/Preloader/Preloader.tsx:75. The dot uses `mr-[10px]`. In RTL the dot sits on the right, so the margin lands on its outer side.
    Fix: `me-[10px]`.

11. LOW: the SMS code's "Resend" control is a small tap target. Phones.
    File: hooks/useVerification.tsx:126-133. It is a bare `text-sm` button with no padding, about 20 px tall, right above the code boxes.
    Fix: add `inline-flex min-h-10 items-center px-2`.

Nothing else in my area looked broken on phones:

- No 100vh or w-screen overflow on the homepage (the Preloader uses h-dvh).
- Every main input other than the two above is at least 16 px on phones (hero textarea, phone input, code boxes).
- No CSS blur filter next to the typing prompt box.
- No autoplay video in this area.
- The footer, LiveMinutes and Logos are clean at 320 in English and Hebrew.

I could not check on a real iPhone:

- Whether LiveKit audio plays on iOS once the call starts after several awaited network calls. There is no StartAudio or canPlaybackAudio fallback in components/agents-ui.
- The in-call control bar layout, since I could not start a call without SMS verification.

Both are worth one test call on an iPhone.

## Area 3

I found no high-severity bugs in this area. I read the code and also measured the running dev server (localhost:3000) in a 320 px viewport. These pages showed no sideways overflow (document scrollWidth equals the viewport): /trust, /he/trust, /dpa, /terms-of-service, /he/contact-us, /customers, /customers/matenix and /he/customers/kisluk-engineering. My 320 px setting was cleared before I measured /product/workflows and /he/product/knowledge-base (the pane changed width), so those two were only checked at 514 px: no overflow there, but they are not verified at phone width. I edited no files. Another agent seems to be editing at the same time: components/forms/fields.tsx changed while I was reviewing (its inputs went from 15px to `text-base sm:text-[15px]`, and /affiliates/apply now measures 16px), so I dropped that finding.

Findings, most severe first:

1. **medium** – components/ui/command.tsx:76. **Affects:** iPhone (iOS Safari) at all phone widths.
   - **Why:** `CommandInput` is `text-sm` (14px). It is the country search inside `components/ui/phone-input.tsx:124`, which the live demo's SMS verification uses (`components/LiveDemo/welcome-view.tsx`). When someone opens the country picker and the search box takes focus, iOS zooms the page, and it stays zoomed after the popover closes.
   - **Fix:** in that class string, change `text-sm` to `text-base md:text-sm` (the same pattern `components/ui/input.tsx` already uses).

2. **low** – components/AuthActionButtons.tsx:79-80 (`LoginButton`, which the shared header shows on phones). **Affects:** iOS Safari and Android Chrome.
   - **Why:** the blue fill is driven by `onMouseEnter`/`onMouseLeave` state. A tap sends a fake mouseenter but no mouseleave, so `isHovered` stays true. If the visitor comes back with the Back button (the browser restores the page from its cache), the Log in button is still filled blue.
   - **Fix:** do what contact-us already does: `onPointerEnter={(e) => e.pointerType === "mouse" && setisHovered(true)}` and `onPointerLeave={(e) => e.pointerType === "mouse" && setisHovered(false)}`.

3. **low** – app/[locale]/privacy-policy/page.tsx:26 and app/[locale]/terms-of-service/page.tsx:26. **Affects:** phones at 320–375 px.
   - **Why:** the h1 is `text-8xl` (96px) at every width, inside `px-[10%]`. Measured at 320 px, the word "Service" spans x=3 to 317, and at 360 px "Privacy" is 308px wide in a 288px box. It just fits the screen today, but it goes past its own padding, and a slightly wider fallback font while Google Sans loads would clip it.
   - **Fix:** `text-5xl sm:text-7xl lg:text-8xl` on both h1s.

4. **low** – app/[locale]/contact-us/page.tsx:155-182 (email and phone links), app/[locale]/trust/page.tsx:238-246 (the "On this page" links, `py-1` with `space-y-0.5`), and app/[locale]/dpa/page.tsx:86-94 (the Documents links). **Affects:** touch screens at phone widths.
   - **Why:** primary links are about 20–28px tall and stacked tightly, under the roughly 40px tap target the project asks for.
   - **Fix:** contact links: add `py-2` (or `min-h-10`). Trust and DPA side links: `py-2` instead of `py-1`.

5. **low** – components/Preloader/Preloader.tsx:72 (homepage preloader). **Affects:** /he on every phone.
   - **Why:** the dot uses the physical `mr-[10px]`. In right-to-left Hebrew the dot sits to the right of the word, so the margin lands on its outer side and the dot touches the word.
   - **Fix:** `me-[10px]`.

**Checked and fine (not findings):**

- **Inputs:** contact form inputs and textarea are 16px on phones.
- **Hover-only details:** Tailwind v4 limits `hover:`/`group-hover:` to devices that can hover, so the FinalCTA cursor bubble and the compliance tooltip cause no sticky-hover or double-tap problems. The tooltip opens on focus, and each card has `tabIndex`.
- **Contact page blue side:** hidden below `lg`.
- **Decorative blurs:** ClosingCta's glow and PostCover's blur are static.
- **Arrows in Hebrew:** they are mirrored globally in globals.css.
- **SVG drawings:** the compliance badges' SVG has `direction="ltr"`.
- **Tables:** the sub-processor table becomes cards on phones.
- **Shine span:** PrimaryButton's shine span sits outside the screen on the side the page can't scroll to, in both languages (confirmed at /he/contact-us).
- **Grainient (WebGL card on the homepage):** draws once when `timeSpeed` is 0, pauses off screen, and caps pixel density at 2.
- **Other components:** the TimeToContactChart axis, the WorkflowRun pills and the LiveWorkflowCanvas scroller all fit.

## Area 4

## Review: solutions, customers and pricing on phones

I checked this against the running dev server (localhost:3000) as well as the code. I measured sideways overflow at 320, 375, 390 and 430 px, in English and Hebrew, on every page in my area. I edited no files.

**What's clean:** `/pricing`, `/solutions`, all 6 `/industries/*` pages, `/customers`, `/customers/matenix` and `/customers/kisluk-engineering`, in both English and Hebrew. None scroll sideways at 320 px. The only text input in my area is the industry prompt box, and it is 16 px, so iOS won't zoom on focus. There are no hover-only controls, no autoplay, no 100vh, and no non-ISO date parsing: the call replays build ISO strings with `toISOString`.

### 1. HIGH: every use-case page scrolls sideways on every phone

- **Where:** `components/solutions/SolutionPage.tsx:466`, the wrapper `<div className="mx-auto w-full max-w-2xl xl:max-w-none">` around `<CallReplayCard>` in the use-case hero (no photo hero).
- **What I measured:**
  - Page width is 350 to 401 px at a 320 px viewport.
  - Page width is about 418 px at 375 and 390, and about 420 px at 430.
  - Affected: all 6 `/use-cases/*` pages, in English and in `/he` (Hebrew overflows on the left, up to 414 px wide).
- **Why:** below `xl` the hero is a one-column grid with no column template, so the column is as wide as its item's minimum content. That wrapper has the default `min-width: auto`. The call window holds content that never wraps (the tool cards' `.code-block` uses `white-space: pre`, plus the nowrap clock and date). So the column grows to about 388 px. `CallReplayCard`'s figure already has `min-w-0`, but its parent is the grid item. Industry pages don't have this problem because the figure is the grid item there.
- **Fix:** add `min-w-0` to that wrapper: `className="mx-auto w-full max-w-2xl min-w-0 xl:max-w-none"`. I applied this live and checked it: the page went back to exactly 320 px and the card to 294 px. Adding `grid-cols-[minmax(0,1fr)]` to the section would also work.

### 2. MEDIUM: Hebrew arrows point the wrong way (flipped twice)

- **Where:**
  - `components/solutions/SolutionHero.tsx:134` (the "Build this agent" button on every photo hero, industries included)
  - `app/[locale]/pricing/page.tsx:125` (the "Need a discount?" button)
  - `app/[locale]/pricing/page.tsx:178` (the FAQ contact link)
- **Affects:** all `/he` visitors, phones included.
- **Why:** `globals.css:918` already mirrors `.lucide-arrow-right` in RTL with `transform: scaleX(-1)`. These icons also carry `rtl:-scale-x-100`, which Tailwind v4 compiles to the separate `scale: -1 1` property. The two flips cancel out. On `/he/pricing` I measured `scale: "-1 1"` plus `transform: matrix(-1,0,0,1,0,0)`, so the arrow points right. `rtl:group-hover:-translate-x-1` also reverses the hover nudge.
- **Fix:** drop both `rtl:` classes and keep `group-hover:translate-x-1`, as `SolutionPage` and `/solutions` do, since the global rule handles mirroring and the nudge. `components/PrimaryButton.tsx:37` uses the same pattern, but it is an inline `<svg>`, not a lucide icon, so it is unaffected and outside my area.

### 3. MEDIUM: the call window resizes while scrolling on iOS Safari and Android Chrome

- **Where:** `components/call-replay/app/CallReplay.module.scss:35`, `max-height: min(44rem, calc(100dvh - 6rem));`
- **Affects:** every solution page with a call replay, on phones. At 390×844 the cap is the `dvh` term: about 650 px with the toolbar showing, and about 700 px once it hides.
- **Why:** `dvh` changes as the browser toolbar shows and hides during scrolling. The window's height changes with it, so everything below it jumps mid-scroll.
- **Fix:** use `100svh` in place of `100dvh` (`min(44rem, calc(100svh - 6rem))`). The line at `CallModal.module.scss:15` is unused on the site (`.call-modal` is never applied).

### 4. LOW: the call player's buttons shrink to 23×32 px with 2 px between them at 320 px

- **Where:** `components/call-replay/app/AudioPlayer.module.scss:48-55`, used by `TranscriptPlayer`.
- **Measured at 320:** Play, Back 10s and Forward 10s are 23×32 px, and Speed is 28×32 px. The buttons keep the default `flex: 0 1 auto` and shrink because the nowrap time label takes 125 px. With `gap: 2px` they are easy to mis-tap.
- **Fix:** in the phone media query, add `.controls > button { flex-shrink: 0; }` and `gap: 4px`, and let `.time` shrink with `min-width: 0; overflow: hidden; text-overflow: ellipsis;`. Another option is to hide the hundredths on phones.

### 5. LOW: the opened call summary has no height cap on iOS 16.0 to 16.3

- **Where:** `components/call-replay/app/CallLogsContainer.module.scss:92`, `max-height: 5lh;`
- **Why:** the `lh` unit needs Safari 16.4 or later. On older iOS the rule is dropped, so a long summary opens at full length inside the window.
- **Fix:** put a fallback just before it, `max-height: 7.5em;` (5 lines at line-height 1.5), and keep `5lh` after it.

### Not reported

- The static `blur-3xl` glows on the customer cards and `ExampleCallCard`. They are on still cards, which the project allows. `ExampleCallCard` isn't rendered anyway, since every solution slug has a replay.
- The tool names that end in "…" in the call window, which is the app's intended ellipsis.
- A 1 px difference on `/he/solutions` that came from the test iframe's left scrollbar, not the page.

## Area 5

## Phone review of the product pages (/product/agents, phone-calls, website-widget, workflows, knowledge-base, in English and Hebrew)

I read the code and checked the pages on the running dev server with the screen set to 320 × 640. I changed no files.

**What is fine:**

- No page scrolls sideways at 320 px, in English or Hebrew.
- No `blur()` or `backdrop-filter` anywhere in these pages.
- Every `<video>` that plays by itself is `muted` and `playsInline`, and the hover clips use `preload="none"`.
- Hover effects only react to a mouse (`pointerType === "mouse"`), so a tap opens the agent pop-up.
- The pop-up fits the screen (`100dvh`).
- The phone carousel's swipe works with touch and in Hebrew.
- The hero uses `h-svh`.
- Hebrew arrows are flipped by the rule in `globals.css`.
- The workflow drawing keeps `dir="ltr"`, so it centres correctly in Hebrew.

**Findings, most severe first:**

1. **Medium.** `components/deploy/WidgetLayers.tsx:96-101` (/product/website-widget, "How it works"). Affects iPhone SE and mini, and small Androids (360 × 640 class); Hebrew is affected too.
   - **What happens:** the card that stays pinned is taller than a small phone's screen. It measures 604 px at 320 px wide and 588 px at 375 px, and it pins at `top-[84px]`, so its bottom is at 672–688 px. iPhone SE Safari shows about 548–620 px.
   - **Why it matters:** for the whole pinned stretch, the bottom 50–130 px of the layer drawing is cut off. That includes the front "Your website" layer and its label, which is the part that changes with each step. At 320 × 640 the card's bottom was at 688 px.
   - **Fix:** shrink the drawing on short screens only, for example on the drawing box at line 163: `max-lg:[@media(max-height:740px)]:h-[200px]`. On the stack at line 168: `max-lg:[@media(max-height:740px)]:top-[28px] max-lg:[@media(max-height:740px)]:scale-[0.6]`. Another option is to measure the card with a ResizeObserver and pin it at `top-[min(84px,calc(100svh-var(--card-h)))]` below lg.

2. **Medium.** `components/workflow/WorkflowRun.tsx:80-99` and `:235-257` (the /product/workflows hero). Affects 320–375 px wide (iPhone SE, mini, 360 px Androids).
   - **What happens:** each of the two outcome cards is 141 px wide at 320 px. Measured: the "TRANSFER" tag runs from 179 to 243 px, and the status badge on the same card ("Running", about 65 px, or "Completed", wider) runs from about 230 to 295 px. The badge covers the end of "TRANSFER" by about 13 px. At 375 px the overlap is still about 4 px.
   - **Also:** the icon leaves about 69 px for text, so the card text is cut to "Look it up by the…" and "Put the caller…", and titles wrap to 3 lines.
   - **Fix:** below sm, show only the badge's icon (`<span className="max-sm:sr-only">{status === "running" ? t("running") : t("completed")}</span>`). On the outcome cards, hide the kind icon below sm so the words get the full width: give NodeCard a `compact` prop, and add `max-sm:hidden` to the icon span (line 101) when it is set.

3. **Low.** `components/deploy/WidgetLayers.tsx:58-59` (`NARROW.shift: -50`) with the label at `:332`. Affects 320–359 px.
   - **What happens:** the name label to the right of each lit layer is clipped by the drawing's `overflow-hidden`. At 320 px on step 1, the "WIDGET" label runs from 279 to 312 px, but the visible area ends at 306 px, so its last letter is cut. Layers further back, lit on later steps, sit further right. I could not move the steps in the background tab to measure those, but by the same layout they will be cut more.
   - **Fix:** below 360 px, move the stack further left or shrink it more, for example `scale-[0.66]` instead of `0.72` (line 168), or `shift: -70` when `innerWidth < 360`.

4. **Low.** Small tap targets at 320 px (measured).
   - `PhoneDeck.tsx:245`: the six position dots are 24 × 24. Fix: `h-8 min-w-8`.
   - `phone-calls/page.tsx:225`: the "Inbound" and "Outbound" chips are 30 px tall. Fix: `py-2` instead of `py-1`.
   - Links inside cards are only 20–28 px tall:
     - "API docs" (`phone-calls/page.tsx:166`)
     - "How the knowledge base works" (`website-widget/page.tsx:194`)
     - "Ask for a model" (`agents/page.tsx:250`, 28 px)
   - Fix for those links: `py-2.5 -my-2.5` keeps the layout and gives a 40 px target.

5. **Low.** `components/knowledge/KnowledgeBaseCanvas.tsx:214` and `:220` (the /product/knowledge-base hero). Affects iOS 16.0–16.3.
   - **What happens:** `min-h-[2lh]` uses the `lh` unit, which Safari supports only from 16.4. On older iOS the rule is dropped, so the caller and agent rows change height as each question and answer swaps in, every 1–3 s, and the folder and file grid below jumps.
   - **Fix:** `min-h-10 sm:min-h-0`. A `text-sm` line is 20 px, so two lines are 40 px.

The rest of my area has nothing that would look broken on iPhone or Android. That covers AgentGallery (cards, pop-up, video and sound), PhoneDeck and its drawn phones, WidgetHero (fits from 320 × 568, chips placed by measurement), WidgetBrowser, CagRagSection and the knowledge-base cards.

I opened and then closed my own Browser tab (tab-3) for these checks; the dev server and the other tabs are as they were.
