import { alphanumeric } from "nanoid-dictionary";

import { customAlphabet } from "nanoid";

function buildRoomName({ phoneNumber }: { phoneNumber: string }): string {
  const id = customAlphabet(alphanumeric, 12)();

  return `inbound_widget_${phoneNumber}_${id}`;
}

export { buildRoomName };
