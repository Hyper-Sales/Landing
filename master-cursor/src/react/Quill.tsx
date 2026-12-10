import { useId } from "react";

import { quillSvg } from "../quill-svg";

import type { CSSProperties } from "react";
import type { QuillDetail } from "../geometry";

export type QuillProps = {
  /** Width and height in px. The nib's tip is at `QUILL_TIP` of this box. */
  size?: number;
  /**
   * "full" is the detailed drawing; "cursor" is a thicker one that still
   * reads at pointer size. Default: "cursor" up to 72 px, "full" above.
   */
  detail?: QuillDetail;
  /** A band of light that crosses the pen now and then. */
  shine?: boolean;
  /** The soft shadow under the pen. */
  shadow?: boolean;
  /** The ink on the nib's tip. */
  ink?: string;
  className?: string;
  style?: CSSProperties;
  /** Read aloud; without it the drawing is decoration. */
  title?: string;
};

/**
 * The feather pen as a picture, for a page (the landing page's large pen).
 * It renders on the server. For the pen at work, see `useMasterCursor`.
 */
export function Quill({
  size = 256,
  detail,
  shine,
  shadow,
  ink,
  className,
  style,
  title,
}: QuillProps) {
  const id = `q${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <span
      className={className}
      style={{
        display: "inline-block",
        width: size,
        maxWidth: "100%",
        aspectRatio: "1 / 1",
        lineHeight: 0,
        ...style,
      }}
      dangerouslySetInnerHTML={{
        __html: quillSvg({
          detail: detail ?? (size <= 72 ? "cursor" : "full"),
          shine,
          shadow,
          ink,
          title,
          id,
        }),
      }}
    />
  );
}
