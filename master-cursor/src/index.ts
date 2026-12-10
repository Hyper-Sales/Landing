// The Master agent's feather pen. Nothing here needs a framework; the
// React pieces are in `./react`.

export {
  MasterCursor,
  createMasterCursor,
  type ClickOptions,
  type MasterCursorOptions,
  type MoveOptions,
  type Target,
  type WriteOptions,
} from "./cursor";
export { QUILL_TIP, type QuillDetail } from "./geometry";
export {
  ACTIVITIES,
  InkDots,
  createInkDots,
  type Activity,
  type InkDotsOptions,
} from "./ink";
export { quillSvg, type QuillSvgOptions } from "./quill-svg";
export {
  AgentStatus,
  createAgentStatus,
  type AgentStatusOptions,
} from "./status";
