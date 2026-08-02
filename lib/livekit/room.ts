import { customAlphabet } from "nanoid";
import { alphanumeric } from "nanoid-dictionary";

function buildRoomName({ phoneNumber }: { phoneNumber: string }): string {
	const id = customAlphabet(alphanumeric, 12)();

	return `inbound_widget_${phoneNumber}_${id}`;
}

export { buildRoomName };
