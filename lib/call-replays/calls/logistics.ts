import type { PageCall } from "../script";

/** A missed delivery: the driver couldn't get in, and the customer books a new window. */
export const logistics: PageCall = {
  en: {
    direction: "inbound",
    start: "2026-11-17T10:23:40+02:00",
    end: 110,
    agent: "Lior",
    client: "Jessica Hall",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "Greeting" },
      { id: "task_lookup", type: "task", label: "Find the shipment" },
      { id: "task_reschedule", type: "task", label: "Reschedule delivery" },
      { id: "end_rescheduled", type: "end", label: "Delivery rescheduled" },
      {
        id: "transfer_support",
        type: "transfer",
        label: "Transfer to support",
      },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent:
          "Hi, you've reached Example Logistics. This is Lior. How can I help?",
      },
      {
        at: 9,
        client:
          "Hi, um, my package was supposed to come yesterday and it never showed up.",
      },
      { at: 9.5, step: "task_lookup" },
      {
        at: 15,
        agent:
          "Sorry about that. Can you give me the tracking number? It's in the text we sent you, five digits.",
      },
      { at: 21, client: "Yeah, one sec... it's 48213." },
      {
        at: 22,
        tool: "lookup_shipment",
        args: { tracking_number: "48213" },
        result: {
          tracking_number: "48213",
          recipient: "Jessica Hall",
          address: "14 Oak Avenue, Apt 6",
          status: "delivery_failed",
          last_attempt: "2026-11-16T15:42:00+02:00",
          reason: "Recipient not reachable",
          attempts: 1,
        },
      },
      {
        at: 28,
        agent:
          "Thanks, Jessica. I see the driver came by yesterday around a quarter to four but couldn't reach you. Is the address still 14 Oak Avenue, apartment 6?",
      },
      {
        at: 36,
        client:
          "Yes. Oh, the buzzer's broken, that's probably why. I was home the whole time.",
      },
      { at: 36.5, step: "task_reschedule" },
      {
        at: 37,
        tool: "get_delivery_windows",
        args: { tracking_number: "48213", from: "2026-11-18" },
        result: {
          windows: [
            { date: "2026-11-18", from: "09:00", to: "12:00" },
            { date: "2026-11-19", from: "14:00", to: "17:00" },
          ],
        },
        took: 1,
      },
      {
        at: 44,
        agent:
          "Ah, that explains it. I can send it again tomorrow between 9 and 12, or Thursday between 2 and 5. Which works better?",
      },
      { at: 50, client: "Tomorrow morning, please." },
      {
        at: 54,
        agent:
          "Sure. And should I ask the driver to call you when he gets there, because of the buzzer?",
      },
      { at: 59, client: "Yes, please, that'd be great." },
      {
        at: 60,
        tool: "reschedule_delivery",
        args: {
          tracking_number: "48213",
          window: { date: "2026-11-18", from: "09:00", to: "12:00" },
          driver_note: "Buzzer broken. Call the recipient on arrival.",
        },
        result: {
          status: "rescheduled",
          tracking_number: "48213",
          window: "2026-11-18 09:00-12:00",
        },
      },
      {
        at: 62,
        tool: "send_message",
        args: {
          body: "Example Logistics: your package 48213 will arrive tomorrow, Wed Nov 18, between 9:00 and 12:00. The driver will call you when he gets there.",
        },
        result: { status: "message_sent" },
        took: 1,
      },
      {
        at: 68,
        agent:
          "Done. It's booked for tomorrow between 9 and 12, and the driver will call you when he arrives. I just sent the details to your WhatsApp.",
      },
      {
        at: 75,
        client: "Okay, got it. Uh, will I get a heads-up before he comes?",
      },
      {
        at: 76,
        tool: "get_knowledge_fragments",
        args: { query: "delivery day notification driver on the way" },
        result: {
          fragments: ["Delivery day updates", "Tracking your package"],
        },
        took: 1,
      },
      {
        at: 82,
        agent:
          "Yes. On the morning of the delivery you'll get a message when the driver's on his way, with a link to follow him.",
      },
      { at: 88, client: "Perfect." },
      {
        at: 89,
        tool: "GOOGLESHEETS_BATCH_UPDATE",
        args: {
          spreadsheet_id: "1Hq7vXo2LmR8kTz4bWcN5yPdA3sE6fGu9JiKl0MnOpQ",
          sheet_name: "Calls",
          values: [
            [
              "2026-11-17 10:25",
              "48213",
              "Jessica Hall",
              "Missed delivery, buzzer broken",
              "Rescheduled to 2026-11-18 09:00-12:00",
            ],
          ],
        },
        result: {
          successful: true,
          data: { updatedRange: "Calls!A214:E214", updatedRows: 1 },
          error: null,
        },
      },
      { at: 91, step: "end_rescheduled" },
      {
        at: 94,
        agent: "Great. Is there anything else I can help with?",
      },
      { at: 98, client: "No, that's all. Thanks." },
      { at: 103, agent: "You're welcome, Jessica. Have a good day." },
      { at: 106, client: "You too, bye." },
    ],
    summary:
      "Jessica Hall called because her package (tracking 48213) was not delivered yesterday; the driver could not reach her because her building's buzzer is broken. The agent found the shipment through the business's API and offered two new windows, and she chose tomorrow, November 18, between 09:00 and 12:00. The delivery was rescheduled with a note asking the driver to call her on arrival, the new window was sent to her WhatsApp, and the call was logged in the Calls sheet in Google Sheets.",
  },
  he: {
    direction: "inbound",
    start: "2026-11-17T10:23:40+02:00",
    end: 106,
    agent: "ליאור",
    client: "יעל כהן",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "פתיח וברכה" },
      { id: "task_lookup", type: "task", label: "איתור המשלוח" },
      { id: "task_reschedule", type: "task", label: "תיאום מסירה חדשה" },
      { id: "end_rescheduled", type: "end", label: "המסירה תואמה מחדש" },
      { id: "transfer_support", type: "transfer", label: "העברה לנציג" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent: "היי, הגעתם למשלוחים לדוגמה, מדבר ליאור. איך אפשר לעזור?",
      },
      {
        at: 9,
        client: "היי, אה, החבילה שלי הייתה אמורה להגיע אתמול והיא לא הגיעה.",
      },
      { at: 9.5, step: "task_lookup" },
      {
        at: 15,
        agent:
          "מצטער על זה. אפשר את מספר המעקב? הוא מופיע בהודעה ששלחנו לך, חמש ספרות.",
      },
      { at: 21, client: "כן, שנייה... 48213." },
      {
        at: 22,
        tool: "lookup_shipment",
        args: { tracking_number: "48213" },
        result: {
          tracking_number: "48213",
          recipient: "יעל כהן",
          address: "רחוב ביאליק 14, דירה 6",
          status: "delivery_failed",
          last_attempt: "2026-11-16T15:42:00+02:00",
          reason: "לא הצלחנו להשיג את הנמענת",
          attempts: 1,
        },
      },
      {
        at: 28,
        agent:
          "תודה, יעל. אני רואה שהשליח הגיע אתמול בסביבות רבע לארבע ולא הצליח להשיג אותך. הכתובת עדיין ביאליק 14, דירה 6?",
      },
      {
        at: 35,
        client: "כן. אה, האינטרקום מקולקל, בטח בגלל זה. הייתי בבית כל הזמן.",
      },
      { at: 35.5, step: "task_reschedule" },
      {
        at: 36,
        tool: "get_delivery_windows",
        args: { tracking_number: "48213", from: "2026-11-18" },
        result: {
          windows: [
            { date: "2026-11-18", from: "09:00", to: "12:00" },
            { date: "2026-11-19", from: "14:00", to: "17:00" },
          ],
        },
        took: 1,
      },
      {
        at: 42,
        agent:
          "אה, זה מסביר. אפשר לשלוח שוב מחר בין 9 ל-12, או ביום חמישי בין 2 ל-5. מה נוח לך?",
      },
      { at: 48, client: "מחר בבוקר." },
      {
        at: 52,
        agent: "סבבה. להגיד לשליח להתקשר אלייך כשהוא מגיע, בגלל האינטרקום?",
      },
      { at: 57, client: "כן, זה יהיה מעולה." },
      {
        at: 58,
        tool: "reschedule_delivery",
        args: {
          tracking_number: "48213",
          window: { date: "2026-11-18", from: "09:00", to: "12:00" },
          driver_note: "האינטרקום מקולקל. להתקשר ללקוחה כשמגיעים.",
        },
        result: {
          status: "rescheduled",
          tracking_number: "48213",
          window: "2026-11-18 09:00-12:00",
        },
      },
      {
        at: 60,
        tool: "send_message",
        args: {
          body: "משלוחים לדוגמה: החבילה שלך (48213) תגיע מחר, יום רביעי 18.11, בין 9:00 ל-12:00. השליח יתקשר אלייך כשהוא מגיע.",
        },
        result: { status: "message_sent" },
        took: 1,
      },
      {
        at: 66,
        agent:
          "סגרנו. מחר בין 9 ל-12, והשליח יתקשר אלייך כשהוא מגיע. שלחתי לך את הפרטים ב-WhatsApp.",
      },
      {
        at: 72,
        client: "אוקיי, קיבלתי. אה, אני אקבל הודעה לפני שהוא מגיע?",
      },
      {
        at: 73,
        tool: "get_knowledge_fragments",
        args: { query: "הודעה ביום המסירה שליח בדרך" },
        result: {
          fragments: ["עדכונים ביום המסירה", "מעקב אחרי החבילה"],
        },
        took: 1,
      },
      {
        at: 79,
        agent:
          "כן. ביום המסירה תקבלי הודעה כשהשליח יוצא אלייך, עם קישור לעקוב אחריו.",
      },
      { at: 84, client: "מושלם." },
      {
        at: 85,
        tool: "GOOGLESHEETS_BATCH_UPDATE",
        args: {
          spreadsheet_id: "1Hq7vXo2LmR8kTz4bWcN5yPdA3sE6fGu9JiKl0MnOpQ",
          sheet_name: "Calls",
          values: [
            [
              "2026-11-17 10:25",
              "48213",
              "יעל כהן",
              "מסירה לא בוצעה, אינטרקום מקולקל",
              "תואם מחדש ל-2026-11-18 09:00-12:00",
            ],
          ],
        },
        result: {
          successful: true,
          data: { updatedRange: "Calls!A214:E214", updatedRows: 1 },
          error: null,
        },
      },
      { at: 87, step: "end_rescheduled" },
      { at: 90, agent: "מעולה. יש עוד משהו שאפשר לעזור בו?" },
      { at: 94, client: "לא, זהו. תודה." },
      { at: 99, agent: "בשמחה, יעל. יום טוב." },
      { at: 102, client: "גם לך, ביי." },
    ],
    summary:
      "Yael Cohen called because her package (tracking 48213) was not delivered yesterday; the driver could not reach her at 14 Bialik Street because her intercom is broken. The agent found the shipment through the business's API and offered two new windows, and she chose tomorrow, November 18, between 09:00 and 12:00. The delivery was rescheduled with a note asking the driver to call her on arrival, the new window was sent to her WhatsApp, and the call was logged in the Calls sheet in Google Sheets.",
  },
};
