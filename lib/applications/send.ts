import { Resend } from "resend";

import { PARTNERS_EMAIL } from "@/lib/constants";
import { serverEnv } from "@/lib/env";

export type Row = { label: string; value: string | undefined };

/** Anything an applicant typed is escaped before it goes into HTML. */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderHtml(title: string, rows: Row[]) {
  const body = rows
    .map(
      ({ label, value }) => `
        <tr>
          <td style="padding:8px 16px 8px 0;color:#6b6b73;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td>
          <td style="padding:8px 0;color:#101014;white-space:pre-wrap">${escapeHtml(value || "Not provided")}</td>
        </tr>`,
    )
    .join("");

  return `
    <div style="font-family:system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5">
      <h2 style="margin:0 0 16px;font-size:18px;color:#101014">${escapeHtml(title)}</h2>
      <table style="border-collapse:collapse">${body}</table>
    </div>`;
}

function renderText(title: string, rows: Row[]) {
  return [
    title,
    "",
    ...rows.map(({ label, value }) => `${label}: ${value || "Not provided"}`),
  ].join("\n");
}

/**
 * Emails an application to the partnerships inbox.
 *
 * Without RESEND_API_KEY, development logs the application and reports
 * success so the form can be tried locally. Production reports failure
 * instead: an applicant must never be told "received" for an application
 * that went nowhere.
 */
export async function sendApplication({
  subject,
  title,
  replyTo,
  rows,
}: {
  subject: string;
  title: string;
  replyTo: string;
  rows: Row[];
}): Promise<{ ok: boolean }> {
  const apiKey = serverEnv.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        `\n[applications] RESEND_API_KEY is not set, so this was logged instead of emailed.\n\n${renderText(title, rows)}\n`,
      );
      return { ok: true };
    }
    console.error(
      "[applications] RESEND_API_KEY is not set in production; application not delivered.",
    );
    return { ok: false };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: serverEnv.APPLICATIONS_FROM || "Hyper <contact@hyper.sc>",
      to: [serverEnv.APPLICATIONS_TO || PARTNERS_EMAIL],
      replyTo,
      subject,
      html: renderHtml(title, rows),
      text: renderText(title, rows),
    });
    if (error) {
      console.error("[applications] Resend rejected the email:", error);
      return { ok: false };
    }
    return { ok: true };
  } catch (err) {
    console.error("[applications] Sending failed:", err);
    return { ok: false };
  }
}
