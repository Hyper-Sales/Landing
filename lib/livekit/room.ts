import { customRandom, random } from 'nanoid';

function buildRoomName({
  widget_id,
  phone_number,
}: {
  widget_id: string;
  phone_number: string;
}): string {
  const id = customRandom(
    '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
    12,
    random
  )();

  return `widget-inbound_${widget_id}_${phone_number}_${id}`;
}

export { buildRoomName };
