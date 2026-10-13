import { TokenSource } from "livekit-client";

export function getWidgetTokenSource(
  widgetId: string,
  getPhoneNumber: () => string | undefined,
) {
  return TokenSource.custom(async () => {
    // The session prepares a connection as soon as the demo is on the page,
    // before anyone has entered a phone number. The token needs one, so
    // skip the request (and its error) until there is.
    const phoneNumber = getPhoneNumber();
    if (!phoneNumber) throw new Error("No phone number yet");

    const url = new URL("/api/token", window.location.origin);
    try {
      const res = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          widget_id: widgetId,
          phone_number: phoneNumber,
        }),
      });
      if (!res.ok) {
        throw new Error(
          `Token request failed: ${res.status} ${await res.text()}`,
        );
      }
      return await res.json();
    } catch (error) {
      console.error("Error fetching connection details:", error);
      throw new Error("Error fetching connection details!");
    }
  });
}
