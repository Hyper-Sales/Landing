import { TokenSource } from "livekit-client";

export function getWidgetTokenSource(
  widgetId: string,
  getPhoneNumber: () => string | undefined,
) {
  return TokenSource.custom(async () => {
    const url = new URL("/api/token", window.location.origin);
    try {
      const res = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          widget_id: widgetId,
          phone_number: getPhoneNumber(),
        }),
      });
      if (!res.ok) {
        throw new Error(`Token request failed: ${res.status} ${await res.text()}`);
      }
      return await res.json();
    } catch (error) {
      console.error("Error fetching connection details:", error);
      throw new Error("Error fetching connection details!");
    }
  });
}
