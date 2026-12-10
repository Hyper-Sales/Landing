import type { PageCall } from "../script";

/** A patient calls the clinic to move Thursday's appointment to Friday. */
export const healthcare: PageCall = {
  en: {
    direction: "inbound",
    start: "2026-11-23T09:12:40+02:00",
    end: 124,
    agent: "Eitan",
    client: "Dana Levi",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "Greeting" },
      { id: "task_find", type: "task", label: "Find the appointment" },
      { id: "task_reschedule", type: "task", label: "Move the appointment" },
      { id: "end_moved", type: "end", label: "Appointment moved" },
      {
        id: "transfer_reception",
        type: "transfer",
        label: "Transfer to reception",
      },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent:
          "Hi, you've reached Example Clinic. This is Eitan. How can I help?",
      },
      { at: 9, client: "Hi, um, I need to move my appointment on Thursday." },
      { at: 9.5, step: "task_find" },
      { at: 14, agent: "Of course. What name is the appointment under?" },
      { at: 18, client: "Dana Levi." },
      {
        at: 19,
        tool: "GOOGLECALENDAR_FIND_EVENT",
        args: {
          calendar_id: "primary",
          query: "Dana Levi",
          timeMin: "2026-11-23T00:00:00+02:00",
        },
        result: {
          successful: true,
          data: {
            items: [
              {
                id: "4q7hd2k9vb1m8c3t0e5g6a",
                summary: "Dana Levi, follow-up with Dr. Amir Katz",
                start: { dateTime: "2026-11-26T10:00:00+02:00" },
                end: { dateTime: "2026-11-26T10:20:00+02:00" },
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 25,
        agent:
          "Thanks, Dana. I see your follow-up with Dr. Katz on Thursday at ten. When would work better for you?",
      },
      {
        at: 32,
        client: "Uh, anything later in the week? Thursday I'm stuck at work.",
      },
      { at: 32.5, step: "task_reschedule" },
      {
        at: 34,
        tool: "GOOGLECALENDAR_EVENTS_LIST",
        args: {
          calendarId: "primary",
          timeMin: "2026-11-27T08:00:00+02:00",
          timeMax: "2026-11-27T15:00:00+02:00",
          q: "Dr. Amir Katz",
        },
        result: {
          successful: true,
          data: {
            items: [
              {
                summary: "Booked",
                start: { dateTime: "2026-11-27T08:00:00+02:00" },
                end: { dateTime: "2026-11-27T09:30:00+02:00" },
              },
              {
                summary: "Booked",
                start: { dateTime: "2026-11-27T09:50:00+02:00" },
                end: { dateTime: "2026-11-27T14:00:00+02:00" },
              },
              {
                summary: "Booked",
                start: { dateTime: "2026-11-27T14:20:00+02:00" },
                end: { dateTime: "2026-11-27T15:00:00+02:00" },
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 40,
        agent:
          "Dr. Katz has Friday at 9:30 or at 14:00. Would either of those work?",
      },
      { at: 45, client: "Friday at 9:30, please." },
      {
        at: 46,
        tool: "GOOGLECALENDAR_PATCH_EVENT",
        args: {
          calendar_id: "primary",
          event_id: "4q7hd2k9vb1m8c3t0e5g6a",
          start_datetime: "2026-11-27T09:30:00+02:00",
          end_datetime: "2026-11-27T09:50:00+02:00",
        },
        result: {
          successful: true,
          data: {
            id: "4q7hd2k9vb1m8c3t0e5g6a",
            status: "confirmed",
            start: { dateTime: "2026-11-27T09:30:00+02:00" },
          },
          error: null,
        },
      },
      {
        at: 49,
        tool: "send_message",
        args: {
          body: "Example Clinic: your appointment with Dr. Amir Katz is now on Friday, Nov 27 at 09:30, 4 Oak Street, 2nd floor. Reply here if you need to change it again.",
        },
        result: { status: "message_sent" },
        took: 1,
      },
      {
        at: 55,
        agent:
          "Done. You're booked for Friday at 9:30, and I've sent you a WhatsApp confirmation.",
      },
      {
        at: 61,
        client:
          "Great, thanks. Oh, um, do I need to bring my blood test results, or do you have them?",
      },
      {
        at: 63,
        tool: "get_knowledge_fragments",
        args: { query: "blood test results follow-up appointment" },
        result: {
          fragments: [
            "Lab results and follow-up visits",
            "Before your appointment",
          ],
        },
        took: 1,
      },
      {
        at: 70,
        agent:
          "If the test was done here at the clinic, Dr. Katz already has the results. If it was done somewhere else, just bring a copy.",
      },
      { at: 77, client: "No, it was here. Okay, perfect." },
      { at: 78, step: "end_moved" },
      {
        at: 84,
        agent: "Great. Is there anything else I can help you with?",
      },
      { at: 89, client: "No, that's all. Thank you!" },
      {
        at: 97,
        agent: "You're welcome, Dana. See you Friday, and have a good day.",
      },
      { at: 101, client: "Thanks, bye." },
    ],
    summary:
      "Dana Levi called to move her Thursday 10:00 follow-up with Dr. Amir Katz because of work. The agent found the appointment in Google Calendar, checked Dr. Katz's Friday schedule and offered 09:30 or 14:00. Dana chose Friday, Nov 27 at 09:30, and the agent moved the event in Google Calendar and sent her a WhatsApp confirmation with the clinic's address. Her blood test was done at the clinic, so she doesn't need to bring the results.",
  },
  he: {
    direction: "inbound",
    start: "2026-11-23T09:12:40+02:00",
    end: 100,
    agent: "איתן",
    client: "דנה לוי",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "פתיח וברכה" },
      { id: "task_find", type: "task", label: "איתור התור" },
      { id: "task_reschedule", type: "task", label: "הזזת התור" },
      { id: "end_moved", type: "end", label: "התור הוזז" },
      { id: "transfer_reception", type: "transfer", label: "העברה לקבלה" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent: "היי, הגעתם למרפאה לדוגמה. מדבר איתן, איך אפשר לעזור?",
      },
      { at: 9, client: "היי, אה, אני צריכה להזיז את התור שלי ביום חמישי." },
      { at: 9.5, step: "task_find" },
      { at: 14, agent: "בטח. על איזה שם רשום התור?" },
      { at: 18, client: "דנה לוי." },
      {
        at: 19,
        tool: "GOOGLECALENDAR_FIND_EVENT",
        args: {
          calendar_id: "primary",
          query: "דנה לוי",
          timeMin: "2026-11-23T00:00:00+02:00",
        },
        result: {
          successful: true,
          data: {
            items: [
              {
                id: "4q7hd2k9vb1m8c3t0e5g6a",
                summary: "דנה לוי, ביקורת אצל ד״ר עמיר כץ",
                start: { dateTime: "2026-11-26T10:00:00+02:00" },
                end: { dateTime: "2026-11-26T10:20:00+02:00" },
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 25,
        agent:
          "תודה דנה. אני רואה שאת רשומה לביקורת אצל ד״ר כץ ביום חמישי בעשר. מתי יותר נוח לך?",
      },
      { at: 31, client: "אה, יש משהו בסוף השבוע? בחמישי אני תקועה בעבודה." },
      { at: 31.5, step: "task_reschedule" },
      {
        at: 33,
        tool: "GOOGLECALENDAR_EVENTS_LIST",
        args: {
          calendarId: "primary",
          timeMin: "2026-11-27T08:00:00+02:00",
          timeMax: "2026-11-27T15:00:00+02:00",
          q: "ד״ר עמיר כץ",
        },
        result: {
          successful: true,
          data: {
            items: [
              {
                summary: "תפוס",
                start: { dateTime: "2026-11-27T08:00:00+02:00" },
                end: { dateTime: "2026-11-27T09:30:00+02:00" },
              },
              {
                summary: "תפוס",
                start: { dateTime: "2026-11-27T09:50:00+02:00" },
                end: { dateTime: "2026-11-27T14:00:00+02:00" },
              },
              {
                summary: "תפוס",
                start: { dateTime: "2026-11-27T14:20:00+02:00" },
                end: { dateTime: "2026-11-27T15:00:00+02:00" },
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 39,
        agent: "אצל ד״ר כץ יש ביום שישי ב-9:30 או ב-14:00. אחד מהם מתאים לך?",
      },
      { at: 44, client: "יום שישי ב-9:30, בבקשה." },
      {
        at: 45,
        tool: "GOOGLECALENDAR_PATCH_EVENT",
        args: {
          calendar_id: "primary",
          event_id: "4q7hd2k9vb1m8c3t0e5g6a",
          start_datetime: "2026-11-27T09:30:00+02:00",
          end_datetime: "2026-11-27T09:50:00+02:00",
        },
        result: {
          successful: true,
          data: {
            id: "4q7hd2k9vb1m8c3t0e5g6a",
            status: "confirmed",
            start: { dateTime: "2026-11-27T09:30:00+02:00" },
          },
          error: null,
        },
      },
      {
        at: 48,
        tool: "send_message",
        args: {
          body: "מרפאה לדוגמה: התור שלך אצל ד״ר עמיר כץ עבר ליום שישי, 27.11 ב-9:30, רחוב האלון 4, קומה 2. אפשר להשיב כאן אם צריך לשנות שוב.",
        },
        result: { status: "message_sent" },
        took: 1,
      },
      {
        at: 53,
        agent: "סגרנו. את רשומה ליום שישי ב-9:30, ושלחתי לך אישור ב-WhatsApp.",
      },
      {
        at: 58,
        client:
          "מעולה, תודה. אה, רגע, אני צריכה להביא את תוצאות בדיקת הדם, או שהן אצלכם?",
      },
      {
        at: 60,
        tool: "get_knowledge_fragments",
        args: { query: "תוצאות בדיקת דם תור ביקורת" },
        result: {
          fragments: ["תוצאות מעבדה ותורי ביקורת", "לפני התור"],
        },
        took: 1,
      },
      {
        at: 66,
        agent:
          "אם עשית את הבדיקה אצלנו במרפאה, התוצאות כבר אצל ד״ר כץ. אם במקום אחר, פשוט תביאי עותק.",
      },
      { at: 72, client: "לא, עשיתי אצלכם. אוקיי, מושלם." },
      { at: 73, step: "end_moved" },
      { at: 78, agent: "יופי. יש עוד משהו שאפשר לעזור בו?" },
      { at: 83, client: "לא, זהו. תודה רבה!" },
      { at: 90, agent: "בשמחה דנה. נתראה בשישי, יום טוב." },
      { at: 94, client: "תודה, ביי." },
    ],
    summary:
      "Dana Levi called to move her Thursday 10:00 follow-up with Dr. Amir Katz because of work. The agent found the appointment in Google Calendar, checked Dr. Katz's Friday schedule and offered 09:30 or 14:00. Dana chose Friday, Nov 27 at 09:30, and the agent moved the event in Google Calendar and sent her a WhatsApp confirmation with the clinic's address on HaAlon Street 4. Her blood test was done at the clinic, so she doesn't need to bring the results.",
  },
};
