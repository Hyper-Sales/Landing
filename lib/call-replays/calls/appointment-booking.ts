import type { PageCall } from "../script";

/** A caller books a haircut this week with her usual stylist at a salon. */
export const appointmentBooking: PageCall = {
  en: {
    direction: "inbound",
    start: "2026-11-23T11:27:40+02:00",
    end: 108,
    agent: "Keren",
    client: "Sarah Cohen",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "Greeting" },
      { id: "task_slot", type: "task", label: "Find a time" },
      { id: "task_book", type: "task", label: "Book and confirm" },
      { id: "end_booked", type: "end", label: "Appointment booked" },
      {
        id: "transfer_salon",
        type: "transfer",
        label: "Transfer to the salon",
      },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent:
          "Hi, thanks for calling Example Salon. This is Keren. How can I help?",
      },
      {
        at: 9,
        client: "Hi, um, I'd like to book a haircut sometime this week.",
      },
      { at: 9.5, step: "task_slot" },
      { at: 15, agent: "Sure, happy to help. Can I get your name?" },
      { at: 19, client: "Sarah Cohen." },
      {
        at: 20,
        tool: "GOOGLECALENDAR_FIND_EVENT",
        args: { calendar_id: "primary", query: "Sarah Cohen" },
        result: {
          successful: true,
          data: {
            items: [
              {
                summary: "Women's cut, Sarah Cohen",
                start: "2026-10-14T16:30:00+02:00",
                description: "Stylist: Liat",
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 26,
        agent:
          "Thanks, Sarah. I see you were in with Liat last month. Do you want to see her again?",
      },
      { at: 31, client: "Yeah, Liat. Just a trim, nothing fancy." },
      {
        at: 32,
        tool: "GOOGLECALENDAR_EVENTS_LIST",
        args: {
          calendarId: "primary",
          q: "Liat",
          timeMin: "2026-11-23T12:00:00+02:00",
          timeMax: "2026-11-27T19:00:00+02:00",
          singleEvents: true,
        },
        result: {
          successful: true,
          data: {
            items: [
              { summary: "Color, Liat", start: "2026-11-25T14:00:00+02:00" },
              { summary: "Cut, Liat", start: "2026-11-25T18:00:00+02:00" },
              { summary: "Color, Liat", start: "2026-11-26T10:00:00+02:00" },
              { summary: "Cut, Liat", start: "2026-11-26T13:30:00+02:00" },
            ],
          },
          error: null,
        },
      },
      {
        at: 39,
        agent:
          "Liat's pretty full this week, but I have Wednesday at five p.m. or Thursday at twelve thirty. Which works better?",
      },
      {
        at: 46,
        client:
          "Um, Wednesday at five. Wait, how long does it take? I have to pick up my kid at six.",
      },
      {
        at: 47,
        tool: "get_knowledge_fragments",
        args: { query: "women's trim duration" },
        result: { fragments: ["Services and durations", "Women's cuts"] },
        took: 1,
      },
      {
        at: 54,
        agent:
          "A trim with a wash and blow dry is about forty-five minutes, so you'd be out by quarter to six.",
      },
      { at: 59, client: "Perfect. Then Wednesday at five." },
      { at: 59.5, step: "task_book" },
      {
        at: 61,
        tool: "GOOGLECALENDAR_CREATE_EVENT",
        args: {
          calendar_id: "primary",
          summary: "Women's trim, Sarah Cohen (Liat)",
          start_datetime: "2026-11-25T17:00:00",
          event_duration_minutes: 45,
          timezone: "Asia/Jerusalem",
          description: "Stylist: Liat. Booked by phone. Has to leave by 17:45.",
        },
        result: {
          successful: true,
          data: { id: "4qk7d1m0v2s9e8hb3c5n6t1r0a", status: "confirmed" },
          error: null,
        },
      },
      {
        at: 67,
        agent:
          "You're booked with Liat on Wednesday the 25th at five. Should I send the details to this number on WhatsApp?",
      },
      { at: 72, client: "Yes, please." },
      {
        at: 73,
        tool: "send_message",
        args: {
          body: "Example Salon: you're booked with Liat on Wednesday, Nov 25 at 17:00 for a women's trim (about 45 minutes). 12 Oak Street. Need to change it? Just give us a call.",
        },
        result: { status: "message_sent" },
        took: 1,
      },
      {
        at: 79,
        agent:
          "Done, it's on your WhatsApp. If anything changes, just call and we'll move it.",
      },
      { at: 84, client: "Great. Oh, and is there parking near you?" },
      {
        at: 85,
        tool: "get_knowledge_fragments",
        args: { query: "parking near the salon" },
        result: { fragments: ["Getting here and parking"] },
        took: 1,
      },
      {
        at: 92,
        agent:
          "Yes, there's a public lot right behind the building on Pine Avenue. The first hour is free.",
      },
      { at: 97, client: "Oh, good to know. Okay, thanks." },
      { at: 97.5, step: "end_booked" },
      { at: 102, agent: "Anytime, Sarah. See you Wednesday." },
      { at: 105, client: "Bye." },
    ],
    summary:
      "Sarah Cohen called to book a haircut this week with her usual stylist. The agent found her last visit with Liat in Google Calendar, checked Liat's week and offered Wednesday at 17:00 or Thursday at 12:30. Sarah chose Wednesday, Nov 25 at 17:00 for a women's trim (about 45 minutes, so she can leave by 17:45), which the agent booked in Google Calendar and confirmed on her WhatsApp. She was also told about the public parking lot on Pine Avenue.",
  },
  he: {
    direction: "inbound",
    start: "2026-11-23T11:27:40+02:00",
    end: 104,
    agent: "קרן",
    client: "שרה כהן",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "פתיח וברכה" },
      { id: "task_slot", type: "task", label: "מציאת מועד" },
      { id: "task_book", type: "task", label: "קביעה ואישור" },
      { id: "end_booked", type: "end", label: "התור נקבע" },
      { id: "transfer_salon", type: "transfer", label: "העברה למספרה" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent: "היי, הגעת למספרה לדוגמה, מדברת קרן. איך אפשר לעזור?",
      },
      { at: 9, client: "היי, אה, אני רוצה לקבוע תספורת השבוע." },
      { at: 9.5, step: "task_slot" },
      { at: 14, agent: "בשמחה. על איזה שם?" },
      { at: 17, client: "שרה כהן." },
      {
        at: 18,
        tool: "GOOGLECALENDAR_FIND_EVENT",
        args: { calendar_id: "primary", query: "שרה כהן" },
        result: {
          successful: true,
          data: {
            items: [
              {
                summary: "תספורת נשים, שרה כהן",
                start: "2026-10-14T16:30:00+02:00",
                description: "ספרית: ליאת",
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 24,
        agent: "תודה, שרה. אני רואה שהיית אצל ליאת בחודש שעבר. לקבוע שוב אצלה?",
      },
      { at: 29, client: "כן, אצל ליאת. רק לקצר קצת, כלום מיוחד." },
      {
        at: 30,
        tool: "GOOGLECALENDAR_EVENTS_LIST",
        args: {
          calendarId: "primary",
          q: "ליאת",
          timeMin: "2026-11-23T12:00:00+02:00",
          timeMax: "2026-11-27T19:00:00+02:00",
          singleEvents: true,
        },
        result: {
          successful: true,
          data: {
            items: [
              { summary: "צבע, ליאת", start: "2026-11-25T14:00:00+02:00" },
              { summary: "תספורת, ליאת", start: "2026-11-25T18:00:00+02:00" },
              { summary: "צבע, ליאת", start: "2026-11-26T10:00:00+02:00" },
              { summary: "תספורת, ליאת", start: "2026-11-26T13:30:00+02:00" },
            ],
          },
          error: null,
        },
      },
      {
        at: 37,
        agent:
          "ליאת די מלאה השבוע, אבל יש לי יום רביעי ב-17:00 או יום חמישי ב-12:30. מה מתאים לך?",
      },
      {
        at: 44,
        client:
          "אממ, רביעי בחמש. רגע, כמה זמן זה לוקח? אני צריכה לאסוף את הקטן מהגן בשש.",
      },
      {
        at: 45,
        tool: "get_knowledge_fragments",
        args: { query: "משך קיצור שיער נשים" },
        result: { fragments: ["טיפולים ומשך זמן", "תספורות נשים"] },
        took: 1,
      },
      {
        at: 52,
        agent: "קיצור עם חפיפה ופן לוקח בערך 45 דקות, אז תצאי בסביבות רבע לשש.",
      },
      { at: 57, client: "מעולה. אז רביעי בחמש." },
      { at: 57.5, step: "task_book" },
      {
        at: 59,
        tool: "GOOGLECALENDAR_CREATE_EVENT",
        args: {
          calendar_id: "primary",
          summary: "קיצור נשים, שרה כהן (ליאת)",
          start_datetime: "2026-11-25T17:00:00",
          event_duration_minutes: 45,
          timezone: "Asia/Jerusalem",
          description: "ספרית: ליאת. נקבע בטלפון. צריכה לצאת עד 17:45.",
        },
        result: {
          successful: true,
          data: { id: "4qk7d1m0v2s9e8hb3c5n6t1r0a", status: "confirmed" },
          error: null,
        },
      },
      {
        at: 65,
        agent:
          "קבעתי לך אצל ליאת ביום רביעי, ה-25, בחמש. לשלוח לך את הפרטים ב-WhatsApp למספר הזה?",
      },
      { at: 70, client: "כן, בבקשה." },
      {
        at: 71,
        tool: "send_message",
        args: {
          body: "מספרה לדוגמה: נקבע לך תור אצל ליאת ביום רביעי, 25.11, בשעה 17:00, קיצור נשים (בערך 45 דקות). רחוב ביאליק 12. צריך לשנות? פשוט תתקשרי אלינו.",
        },
        result: { status: "message_sent" },
        took: 1,
      },
      {
        at: 77,
        agent: "שלחתי, זה אצלך ב-WhatsApp. אם משהו משתנה, תתקשרי ונזיז.",
      },
      { at: 82, client: "סבבה. אה, ויש חניה לידכם?" },
      {
        at: 83,
        tool: "get_knowledge_fragments",
        args: { query: "חניה ליד המספרה" },
        result: { fragments: ["איך מגיעים וחניה"] },
        took: 1,
      },
      {
        at: 89,
        agent:
          "כן, יש חניון ציבורי ממש מאחורי הבניין, ברחוב אחד העם. השעה הראשונה בחינם.",
      },
      { at: 94, client: "אה, טוב לדעת. אוקיי, תודה." },
      { at: 94.5, step: "end_booked" },
      { at: 98, agent: "בכיף, שרה. נתראה ביום רביעי." },
      { at: 101, client: "ביי." },
    ],
    summary:
      "Sarah Cohen called to book a haircut this week with her usual stylist. The agent found her last visit with Liat in Google Calendar, checked Liat's week and offered Wednesday at 17:00 or Thursday at 12:30. Sarah chose Wednesday, Nov 25 at 17:00 for a women's trim (about 45 minutes, so she can leave by 17:45), which the agent booked in Google Calendar and confirmed on her WhatsApp with the salon's address on Bialik Street. She was also told about the public parking lot on Ahad Ha'am Street.",
  },
};
