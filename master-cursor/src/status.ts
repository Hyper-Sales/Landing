import { QUILL_TIP } from "./geometry";
import { InkDots, type Activity } from "./ink";
import { quillSvg } from "./quill-svg";

export type AgentStatusOptions = {
  activity?: Activity;
  /** What the agent is doing, in a word or two: "Thinking". */
  label?: string;
  /** The feather pen as the agent's face, before the drops. Default: on. */
  pen?: boolean;
  /** "light" for white and pale surfaces, "dark" for navy and black ones. */
  tone?: "light" | "dark";
  /** "md" is 36 px tall, "sm" is 28. */
  size?: "sm" | "md";
};

/** Activities where the agent is at work: their words catch a moving light. */
const BUSY: ReadonlySet<Activity> = new Set<Activity>([
  "thinking",
  "reading",
  "searching",
  "writing",
  "running",
  "speaking",
]);

const TIP = `${(QUILL_TIP.x * 100).toFixed(1)}% ${(QUILL_TIP.y * 100).toFixed(1)}%`;

// The pill's look. The light across the words is a gradient that slides,
// never a blur: Safari redraws blurs unevenly beside anything that moves.
const CSS = `
.hms{display:inline-flex;align-items:center;box-sizing:border-box;max-width:100%;border-radius:999px;border:1px solid var(--hms-line);background:var(--hms-bg);color:var(--hms-ink);font-family:inherit;font-weight:500;font-size:14px;line-height:1.2;letter-spacing:-.005em;white-space:nowrap;vertical-align:middle}
.hms[data-tone=light]{--hms-bg:#fff;--hms-line:#dde5f3;--hms-ink:#1447e6;--hms-soft:#6b7489;--hms-text:#0b1033}
.hms[data-tone=dark]{--hms-bg:#121a3f;--hms-line:rgba(255,255,255,.13);--hms-ink:#7cc4ff;--hms-soft:rgba(255,255,255,.52);--hms-text:#fff}
.hms[data-size=md]{height:36px;gap:8px;padding-inline:6px 14px}
.hms[data-size=md][data-pen=off]{padding-inline-start:11px}
.hms[data-size=sm]{height:28px;gap:6px;padding-inline:4px 11px;font-size:12.5px}
.hms[data-size=sm][data-pen=off]{padding-inline-start:8px}
.hms-face{position:relative;flex:none;width:24px;height:24px;border-radius:50%;background:linear-gradient(140deg,#44b4ff 0%,#2563eb 55%,#1a0d8a 100%)}
.hms[data-size=sm] .hms-face{width:20px;height:20px}
.hms-pen{position:absolute;left:10%;top:-12%;width:104%;height:104%;transform-origin:${TIP}}
.hms-label{min-width:0;overflow:hidden;text-overflow:ellipsis;color:var(--hms-text)}
.hms[data-busy=on] .hms-label{background:linear-gradient(90deg,var(--hms-soft) 0%,var(--hms-soft) 38%,var(--hms-text) 50%,var(--hms-soft) 62%,var(--hms-soft) 100%);background-size:260% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:hms-sheen 2.4s linear infinite}
.hms[data-activity=thinking] .hms-pen{animation:hms-ponder 2.6s ease-in-out infinite}
.hms[data-activity=writing] .hms-pen{animation:hms-write .46s ease-in-out infinite}
.hms[data-activity=reading] .hms-pen,.hms[data-activity=searching] .hms-pen{animation:hms-hover 1.5s ease-in-out infinite}
.hms[data-activity=running] .hms-pen{animation:hms-hover .7s ease-in-out infinite}
.hms[data-activity=speaking] .hms-pen{animation:hms-pulse .9s ease-in-out infinite}
.hms[data-activity=done] .hms-pen{animation:hms-dip .5s ease-out 1}
@keyframes hms-sheen{0%{background-position:100% 0}100%{background-position:0 0}}
@keyframes hms-ponder{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
@keyframes hms-write{0%,100%{transform:rotate(0) translate(0,0)}25%{transform:rotate(-7deg) translate(4%,-5%)}50%{transform:rotate(3deg) translate(8%,0)}75%{transform:rotate(-4deg) translate(3%,-3%)}}
@keyframes hms-hover{0%,100%{transform:translateY(0)}50%{transform:translateY(-7%)}}
@keyframes hms-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@keyframes hms-dip{0%{transform:rotate(0) scale(1)}35%{transform:rotate(-10deg) scale(.9)}100%{transform:rotate(0) scale(1)}}
@media (prefers-reduced-motion:reduce){.hms-pen,.hms .hms-label{animation:none!important}.hms[data-busy=on] .hms-label{background:none;-webkit-text-fill-color:currentColor}}
`;

let count = 0;

/** The page gets the pill's styles once, with the first pill. */
function addStyles() {
  if (document.getElementById("hms-css")) return;
  const style = document.createElement("style");
  style.id = "hms-css";
  style.textContent = CSS;
  document.head.appendChild(style);
}

/**
 * The Master agent in one small pill: its pen, the drops that show what it
 * is doing, and the words for it.
 *
 *   const status = createAgentStatus(el, { activity: "thinking", label: "Thinking" });
 *   status.set("writing", "Writing the greeting");
 *
 * Screen readers hear the words when they change.
 */
export class AgentStatus {
  private readonly pill: HTMLSpanElement;
  private readonly label: HTMLSpanElement;
  private readonly dots: InkDots;

  constructor(host: HTMLElement, options: AgentStatusOptions = {}) {
    addStyles();
    const activity = options.activity ?? "thinking";
    const size = options.size ?? "md";
    const pen = options.pen ?? true;

    const pill = document.createElement("span");
    pill.className = "hms";
    pill.dataset.tone = options.tone ?? "light";
    pill.dataset.size = size;
    pill.dataset.pen = pen ? "on" : "off";
    pill.setAttribute("role", "status");

    if (pen) {
      const face = document.createElement("span");
      face.className = "hms-face";
      face.setAttribute("aria-hidden", "true");
      const quill = document.createElement("span");
      quill.className = "hms-pen";
      quill.innerHTML = quillSvg({
        detail: "cursor",
        shadow: false,
        id: `hms${++count}`,
      });
      face.appendChild(quill);
      pill.appendChild(face);
    }

    this.dots = new InkDots(pill, { activity, size: size === "md" ? 18 : 16 });
    const label = document.createElement("span");
    label.className = "hms-label";
    pill.appendChild(label);
    host.appendChild(pill);

    this.pill = pill;
    this.label = label;
    this.show(activity, options.label ?? "");
  }

  /** Change what the agent is doing and, with `label`, the words for it. */
  set(activity: Activity, label?: string) {
    this.dots.set(activity);
    this.show(activity, label ?? this.label.textContent ?? "");
  }

  destroy() {
    this.dots.destroy();
    this.pill.remove();
  }

  private show(activity: Activity, label: string) {
    this.pill.dataset.activity = activity;
    this.pill.dataset.busy = BUSY.has(activity) ? "on" : "off";
    if (this.label.textContent !== label) this.label.textContent = label;
  }
}

export function createAgentStatus(
  host: HTMLElement,
  options?: AgentStatusOptions,
) {
  return new AgentStatus(host, options);
}
