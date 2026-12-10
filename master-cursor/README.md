# Master cursor

The Master agent's feather pen, as a cursor that shows what the agent is
doing on a page. It glides to a spot with its feather swinging behind the
move, writes with pen strokes and a line of wet ink, and clicks with a blot
of ink. A tag beside the nib says who it is and what it is doing.

This folder stands alone: it imports nothing from the landing site and has
no dependencies. Copy the whole folder into the app. The core is plain
TypeScript and works with any framework; `src/react` adds a hook and the
pen as a picture.

The same folder holds the agent's thinking and working animations: ink
drops that show what it is doing, and a small status pill with the pen as
its face. See "Thinking and working" below.

See it running in the landing repo: `npm run dev`, then `/dev/quill`.

## Three versions to choose from

All three are here, and `/dev/quill` plays them one above the other on the
same scene. The pen's drawing is the same in each.

|                  | Version 3 (`v3/QuillCursor.tsx`)                                 | Version 2 (`src/`, the rest of this guide)                       | Version 1 (`v1/QuillCursor.tsx`)                 |
| ---------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------ |
| Moving           | Straight glide; the feather leans back from the move and settles | Glides in an arc; the feather swings behind the move and settles | Straight glide at one fixed angle                |
| Writing          | Rocks in place, no ink                                           | Pen strokes along the text and a line of wet ink                 | Rocks in place, no ink                           |
| Clicking         | The nib dips and a ring spreads                                  | The nib dips and leaves a blot of ink                            | The nib dips and a ring spreads                  |
| Tag              | Name only; the app picks its side                                | Name and what it is doing; keeps clear of the edges by itself    | Name only; the app picks its side                |
| Finding the spot | The app works out `x` and `y` and passes them in                 | Give it an element or selector; it finds the spot and follows it | The app works out `x` and `y` and passes them in |
| Filling fields   | The app puts the text in itself                                  | Writes into real inputs and fires `input`                        | The app puts the text in itself                  |
| Built with       | One React component                                              | Plain TypeScript, any framework; a React hook on top             | One React component                              |
| Runs on          | A frame loop only while the pen moves or its feather settles     | A frame loop while the pen is visible                            | CSS transitions and keyframes only               |

Version 3 is version 1 with the feather's lean: the same props, plus
`lean` (1 is the default, 0 turns it off), so one can replace the other
without other changes. Versions 2 and 3 take their lean from the same
numbers, in `src/swing.ts`. Version 1 is the smallest to own; version 2
does the most and asks the least of the app. The props of versions 1 and 3
are documented in their files.

## Use it

```ts
import { createMasterCursor } from "./master-cursor/src";

const pen = createMasterCursor();

await pen.say("Naming the agent");
await pen.write("#agent-name", "Dana, front desk");
await pen.say("Publishing");
await pen.click("#publish");
await pen.hide();
```

Every action returns a promise, and actions run one after another, so a
list of calls plays in order even without `await`.

In React:

```tsx
import { useMasterCursor } from "./master-cursor/src/react";

function Builder() {
  const pen = useMasterCursor();
  const publish = () => pen.current?.click("#publish");
  // ...
}
```

The hook makes the pen when the component mounts and removes it when it
unmounts. Read `pen.current` in effects and handlers, not while rendering.

## Actions

A target is an element, a CSS selector, a point in viewport pixels
(`{ x, y }`, as `clientX` / `clientY`), or a function that returns a point.

| Call                                                  | What the pen does                                                                               |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `show(target?)`                                       | Fades in, at the target or where it last was.                                                   |
| `moveTo(target, { anchor, duration })`                | Glides there and rests. It stays with an element that scrolls or moves.                         |
| `click(target, { perform })`                          | Glides there, dips its nib and leaves a blot. `perform: true` also clicks the element for real. |
| `write(target, text, { speed, fill, clear, onText })` | Goes to where the text starts and writes it, following the text as it grows.                    |
| `say(status, activity?)`                              | Sets the words on its tag, and with an activity the ink drops for it. `say()` clears them.      |
| `wait(ms)`                                            | Pauses between actions.                                                                         |
| `hide()`                                              | Fades out.                                                                                      |
| `tune({ lean, pace })`                                | Changes the feather's swing or the travel speed at once.                                        |
| `stop()`                                              | Drops everything queued. The pen stays where it is.                                             |
| `destroy()`                                           | Removes it from the page.                                                                       |

`anchor` is the spot inside an element as shares of its box: `[0.5, 0.5]`
is the middle (the default), `[0, 0]` the top left corner.

### Writing

By default `write` puts the text into the element as it goes. For an
`<input>` or `<textarea>` it sets the value the way typing does and fires
an `input` event, so React and Vue fields update their state.

- The app fills the field itself and the pen should only show it:
  `write(el, text, { fill: false })`. Give it the same text so it knows
  where the text ends.
- The text lives in the app's state: `write(el, text, { onText: setValue })`.
- Add to what is there, not replace it: `{ clear: false }`.

## Options

```ts
createMasterCursor({
  container, // keep the pen inside this element; default: the whole window
  label: "Master agent", // the name on its tag
  size: 56, // the pen's box in px; below 40 the feather gets vague
  color: "#1447e6", // ink, tag and blot
  zIndex: 2147483000,
  lean: 1, // how far the feather swings; 0 turns it off
  pace: 1, // travel speed; 2 is twice as fast
  trail: true, // the ink line while writing
});
```

With no `container` the pen sits in a fixed layer over the window. With
one, the layer fills that element, which gets `position: relative` if it
has no position of its own. The layer never takes clicks.

## How the movement works

The numbers are at the top of `src/cursor.ts`.

- **Travel.** A move takes 320 to 1050 ms by distance, eases in and out
  with no jolt at either end, and follows a slight arc, as a hand does.
- **The feather's swing** (`SWING`). The pen is held at its nib, so the
  feather trails what the nib does. Speed across the feather pushes it back
  (up to 34°), acceleration makes it lag a start, and a spring brings it
  home and lets it swing past once when the pen stops.
- **Writing** (`STROKES`). Text appears at `speed` characters a second while
  the nib makes 7.5 strokes a second along it: an up-stroke and a smaller
  one, some taller, some dipping under the line. It lifts between words.
  The ink line dries in 700 ms (`INK_LIFE`).

## Thinking and working

Small animations that show what the agent is doing while it thinks or
works: for a chat row, a status bar, or the pen's own tag. They work with
any of the three cursor versions, and without a cursor at all.

Four drops of ink move in a pattern of their own for each activity. When
the activity changes, the same four drops flow from one pattern to the
next, and a drop stretches along its path as it speeds up, the way wet ink
does.

| Activity    | What the drops do                                   | Use it when the agent is       |
| ----------- | --------------------------------------------------- | ------------------------------ |
| `thinking`  | Chase each other round, gathering and stringing out | Thinking or planning           |
| `reading`   | A line read from start to end, then the next line   | Reading a page, a file, a call |
| `searching` | A lens of three that roams, with its handle         | Searching, looking things up   |
| `writing`   | Drawn one out of the other, a stroke at a time      | Writing or editing text        |
| `running`   | Stream across, in at one side and out at the other  | Running a tool, a step, a test |
| `speaking`  | Four bars that rise and fall like a voice           | Speaking on a call             |
| `waiting`   | Three drops breathing slowly                        | Waiting for the user's answer  |
| `done`      | Settle into a tick and stop                         | Finished                       |
| `idle`      | A small still diamond                               | Doing nothing                  |

### The drops alone

```ts
import { createInkDots } from "./master-cursor/src";

const dots = createInkDots(element, { activity: "thinking", size: 16 });
dots.set("reading"); // the drops flow over to the new pattern
dots.destroy();
```

They take the colour of the text around them, or `color`. 12 to 24 px reads
well beside text.

### The status pill

The agent in one small pill: the pen as its face, the drops, and the words.

```ts
import { createAgentStatus } from "./master-cursor/src";

const status = createAgentStatus(element, {
  activity: "thinking",
  label: "Thinking",
  pen: true, // false leaves the pen out
  tone: "light", // "dark" for navy and black surfaces
  size: "md", // 36 px tall; "sm" is 28
});
status.set("writing", "Writing the greeting");
```

While the agent is at work a light crosses the words, and the pen moves a
little with each activity: it rocks while writing, tilts while thinking,
dips once when done. The pill takes the app's font. Screen readers hear the
words when they change.

### In React

```tsx
import { AgentStatus, InkDots } from "./master-cursor/src/react";

<AgentStatus activity="reading" label="Reading the page" tone="dark" />;

<p>
  <InkDots activity="thinking" /> Thinking
</p>;
```

Changing the `activity` prop moves the drops over; nothing is rebuilt.

### On the pen's tag

Version 2's `say` takes the activity as its second argument, and the drops
show on the tag between the name and the words:

```ts
await pen.say("Writing its job", "writing");
```

### How the drops work

- `src/ink.ts` holds everything. Each activity is a function of time that
  returns four drops (place, size, darkness) in a 24-unit box: the `POSES`
  table. To add an activity, add its name to `ACTIVITIES`, its function to
  `POSES` and its still moment to `STILL`.
- A change of activity blends the drops from where they are to the new
  pattern in 450 ms (`MORPH`).
- One frame loop moves every set of drops on the page. Drops that are off
  screen rest, and so do `idle` and `done` once they have settled.
- People who ask their system for less motion get each pattern's clearest
  moment, held still, and no light across the words.
- No blur and no canvas: four SVG rectangles with round ends.

## Good to know

- People who ask their system for less motion get a pen that jumps to each
  spot with no swing, strokes or ink line.
- The pen never mirrors in right-to-left pages, and it follows Hebrew text
  to its left end.
- Nothing is blurred: the shadow is stacked copies of the pen, because
  Safari redraws blur filters unevenly under things that move.
- The drawing is ours. Its shapes are computed in `src/geometry.ts` and
  painted by `src/quill-svg.ts`; `quillSvg()` returns it as SVG markup, and
  `<Quill />` in `src/react` shows it as a picture, at any size.
