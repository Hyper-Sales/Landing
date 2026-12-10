// Where the pen's nib should touch while it writes: the end of the text
// written so far, on the text's baseline.

export type Point = { x: number; y: number };

const COPIED = [
  "boxSizing",
  "width",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "fontStyle",
  "fontVariant",
  "fontWeight",
  "fontStretch",
  "fontSize",
  "fontFamily",
  "lineHeight",
  "letterSpacing",
  "wordSpacing",
  "textTransform",
  "textIndent",
  "textAlign",
  "tabSize",
  "direction",
] as const;

export type Field = HTMLInputElement | HTMLTextAreaElement;

export const isField = (el: Element): el is Field =>
  el instanceof HTMLTextAreaElement ||
  (el instanceof HTMLInputElement &&
    ![
      "checkbox",
      "radio",
      "range",
      "file",
      "color",
      "button",
      "submit",
    ].includes(el.type));

let mirror: HTMLDivElement | undefined;

/**
 * Where `text` would end inside a field, measured from the field's top
 * left corner. A field's text cannot be measured in place, so a hidden
 * copy of the field, styled the same, holds the text and a marker.
 */
export function fieldCaretOffset(el: Field, text: string): Point {
  const style = getComputedStyle(el);
  const box = el.getBoundingClientRect();
  const fontSize = parseFloat(style.fontSize) || 16;
  mirror ??= document.createElement("div");
  if (!mirror.isConnected) document.body.appendChild(mirror);
  const m = mirror.style;
  for (const key of COPIED) m[key] = style[key];
  m.position = "fixed";
  m.left = "-9999px";
  m.top = "0";
  m.visibility = "hidden";
  m.pointerEvents = "none";
  m.overflow = "hidden";
  m.height = "auto";
  const single = el instanceof HTMLInputElement;
  m.whiteSpace = single ? "pre" : "pre-wrap";
  m.overflowWrap = single ? "normal" : "break-word";

  mirror.textContent = text;
  const marker = document.createElement("span");
  marker.textContent = "\u200b";
  mirror.appendChild(marker);
  const mirrorBox = mirror.getBoundingClientRect();
  const mark = marker.getBoundingClientRect();
  mirror.textContent = "";

  const x = mark.left - mirrorBox.left - el.scrollLeft;
  // The nib rests a little under the middle of the line: its baseline.
  const baseline = fontSize * 0.34;
  const y = single
    ? box.height / 2 + baseline
    : mark.top - mirrorBox.top + mark.height / 2 + baseline - el.scrollTop;
  return {
    x: Math.max(4, Math.min(box.width - 4, x)),
    y: Math.max(4, Math.min(box.height - 2, y)),
  };
}

/** The end of the text inside any other element, in viewport pixels. */
export function textCaret(el: Element): Point {
  const box = el.getBoundingClientRect();
  const style = getComputedStyle(el);
  const fontSize = parseFloat(style.fontSize) || 16;
  const rtl = style.direction === "rtl";
  const range = document.createRange();
  range.selectNodeContents(el);
  const rects = range.getClientRects();
  const last = rects[rects.length - 1];
  if (!last || (last.width === 0 && last.height === 0)) {
    const padding = parseFloat(rtl ? style.paddingRight : style.paddingLeft);
    return {
      x: rtl ? box.right - padding : box.left + padding,
      y:
        box.top +
        parseFloat(style.paddingTop) +
        (parseFloat(style.lineHeight) || fontSize * 1.4) / 2 +
        fontSize * 0.34,
    };
  }
  return {
    x: rtl ? last.left : last.right,
    y: last.top + last.height / 2 + fontSize * 0.34,
  };
}

/** The text's size, which sets how tall the pen's strokes are. */
export function fontSizeOf(el: Element) {
  return parseFloat(getComputedStyle(el).fontSize) || 16;
}

/**
 * Put text in a field the way typing does, so a framework that owns the
 * field's value (React, Vue) hears about it.
 */
export function setFieldValue(el: Field, value: string) {
  const proto =
    el instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
  if (setter) setter.call(el, value);
  else el.value = value;
  el.dispatchEvent(new Event("input", { bubbles: true }));
}
