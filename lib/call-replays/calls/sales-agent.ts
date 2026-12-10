import type { PageCall } from "../script";

/** A call back to a lead who just asked for a demo: qualified and booked. */
export const salesAgent: PageCall = {
  en: {
    direction: "outbound",
    start: "2026-11-26T11:07:30+02:00",
    end: 135,
    agent: "Tamar",
    client: "Maya Levin",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_intro", type: "say", label: "Introduction" },
      { id: "task_qualify", type: "task", label: "Qualify the lead" },
      { id: "task_book", type: "task", label: "Book a demo" },
      { id: "end_booked", type: "end", label: "Demo booked" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_intro" },
      {
        at: 3,
        agent:
          "Hi, is this Maya? This is Tamar from Example Software. You just asked for a demo on our website. Is now a good time?",
      },
      {
        at: 10,
        client: "Oh, wow, that was fast. Um, yeah, sure, I have a few minutes.",
      },
      { at: 10.5, step: "task_qualify" },
      {
        at: 11,
        tool: "HUBSPOT_GET_CONTACT",
        args: { email: "maya.levin@example-logistics.com" },
        result: {
          successful: true,
          data: {
            id: "51823007",
            firstname: "Maya",
            lastname: "Levin",
            company: "Example Logistics",
            jobtitle: "Head of Sales",
            lifecyclestage: "lead",
          },
          error: null,
        },
        took: 1,
      },
      {
        at: 17,
        agent:
          "Great. Just so I point you to the right person, how many people on your team would be using it?",
      },
      { at: 23, client: "Uh, about twenty. All in sales." },
      {
        at: 29,
        agent:
          "Got it. And what are they using today to keep track of their deals?",
      },
      {
        at: 36,
        client:
          "Honestly, mostly spreadsheets. And it's getting messy, nobody knows who called who.",
      },
      {
        at: 44,
        agent:
          "That's really common at your size. Are you looking to get something in place soon, or still just exploring?",
      },
      {
        at: 51,
        client:
          "Soon, I'd say. We'd like something running before the new year.",
      },
      {
        at: 53,
        tool: "HUBSPOT_UPDATE_CONTACT",
        args: {
          contact_id: "51823007",
          properties: {
            lifecyclestage: "salesqualifiedlead",
            team_size: "20",
            current_tool: "Spreadsheets",
            timeline: "Before January 2027",
          },
        },
        result: { successful: true, data: { id: "51823007" }, error: null },
      },
      { at: 55, step: "task_book" },
      {
        at: 56,
        tool: "GOOGLECALENDAR_EVENTS_LIST",
        args: {
          calendarId: "sales@example-software.com",
          timeMin: "2026-11-29T09:00:00+02:00",
          timeMax: "2026-12-01T18:00:00+02:00",
        },
        result: {
          successful: true,
          data: {
            items: [
              {
                summary: "Team sync",
                start: { dateTime: "2026-12-01T10:00:00+02:00" },
                end: { dateTime: "2026-12-01T11:00:00+02:00" },
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 62,
        agent:
          "Okay. Our team can walk you through how that would work for twenty reps. Does Tuesday at three in the afternoon suit you?",
      },
      { at: 69, client: "Tuesday at three... yeah, Tuesday works." },
      {
        at: 72,
        tool: "GOOGLECALENDAR_CREATE_EVENT",
        args: {
          calendar_id: "sales@example-software.com",
          summary: "Example Software demo: Example Logistics",
          start_datetime: "2026-12-01T15:00:00+02:00",
          event_duration_minutes: 30,
          attendees: ["maya.levin@example-logistics.com"],
          description:
            "Sales team of about 20, tracking deals in spreadsheets today. Wants something running before the new year.",
        },
        result: {
          successful: true,
          data: { id: "6kq2m9d1v8b3r0hc4tn7e5jf2s", status: "confirmed" },
          error: null,
        },
      },
      {
        at: 80,
        agent:
          "Done. You'll get an invite for Tuesday, December first, at three, with a video link. Is maya.levin@example-logistics.com the best email?",
      },
      { at: 88, client: "Yes, that's me." },
      {
        at: 90,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          recipient_email: "maya.levin@example-logistics.com",
          subject: "Your Example Software demo on Tuesday",
          body: "Hi Maya, thanks for the chat. Your demo is booked for Tuesday, December 1, at 15:00, and the video link is in the invite. We'll focus on moving your team of about 20 off spreadsheets. See you then, Tamar",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 93, step: "end_booked" },
      {
        at: 99,
        agent:
          "I've also sent you a short recap by email. If anyone else on your team should join, just forward them the invite.",
      },
      {
        at: 107,
        client: "Oh, good idea, I'll add our ops manager. Okay, great.",
      },
      {
        at: 113,
        agent: "Perfect. Anything you'd like us to prepare for Tuesday?",
      },
      {
        at: 119,
        client:
          "Um, no, I think that covers it. Thanks for calling so quickly.",
      },
      {
        at: 126,
        agent: "My pleasure, Maya. Talk Tuesday, and have a great day.",
      },
      { at: 131, client: "You too, bye." },
    ],
    summary:
      "The agent called Maya Levin, Head of Sales at Example Logistics, minutes after she asked for a demo on the website. She has a sales team of about 20 who track deals in spreadsheets, and wants a tool in place before the new year. The agent marked her as a sales qualified lead in HubSpot with her team size and timeline, checked the sales calendar and booked a 30 minute demo for Tuesday, December 1 at 15:00 on Google Calendar, and sent a recap from Gmail. She plans to invite her ops manager.",
  },
  he: {
    direction: "outbound",
    start: "2026-11-26T11:07:30+02:00",
    end: 130,
    agent: "תמר",
    client: "מאיה לוין",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_intro", type: "say", label: "פתיח והצגה" },
      { id: "task_qualify", type: "task", label: "סינון הליד" },
      { id: "task_book", type: "task", label: "קביעת דמו" },
      { id: "end_booked", type: "end", label: "דמו נקבע" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_intro" },
      {
        at: 3,
        agent:
          "היי, מאיה? מדברת תמר מתוכנה לדוגמה. ביקשת עכשיו דמו באתר שלנו. זה זמן טוב?",
      },
      { at: 9, client: "וואו, זה היה מהר. אה, כן, בטח, יש לי כמה דקות." },
      { at: 9.5, step: "task_qualify" },
      {
        at: 10,
        tool: "HUBSPOT_GET_CONTACT",
        args: { email: "maya.levin@example-logistics.com" },
        result: {
          successful: true,
          data: {
            id: "51823007",
            firstname: "מאיה",
            lastname: "לוין",
            company: "לוגיסטיקה לדוגמה",
            jobtitle: "מנהלת מכירות",
            lifecyclestage: "lead",
          },
          error: null,
        },
        took: 1,
      },
      {
        at: 15,
        agent:
          "מעולה. רק כדי שאחבר אותך לאדם הנכון, כמה אנשים בצוות שלך ישתמשו בזה?",
      },
      { at: 21, client: "אה, בערך עשרים. כולם במכירות." },
      {
        at: 27,
        agent: "הבנתי. ובמה הם עוקבים היום אחרי העסקאות?",
      },
      {
        at: 33,
        client:
          "בכנות? בעיקר אקסלים. וזה כבר מתחיל להיות בלגן, אף אחד לא יודע מי דיבר עם מי.",
      },
      {
        at: 41,
        agent:
          "זה ממש נפוץ בגודל שלכם. אתם רוצים להטמיע משהו בקרוב, או שעוד בודקים?",
      },
      {
        at: 48,
        client: "בקרוב, הייתי אומרת. רוצים שמשהו יעבוד לפני סוף השנה.",
      },
      {
        at: 50,
        tool: "HUBSPOT_UPDATE_CONTACT",
        args: {
          contact_id: "51823007",
          properties: {
            lifecyclestage: "salesqualifiedlead",
            team_size: "20",
            current_tool: "אקסלים",
            timeline: "לפני ינואר 2027",
          },
        },
        result: { successful: true, data: { id: "51823007" }, error: null },
      },
      { at: 52, step: "task_book" },
      {
        at: 53,
        tool: "GOOGLECALENDAR_EVENTS_LIST",
        args: {
          calendarId: "sales@example-software.com",
          timeMin: "2026-11-29T09:00:00+02:00",
          timeMax: "2026-12-01T18:00:00+02:00",
        },
        result: {
          successful: true,
          data: {
            items: [
              {
                summary: "סנכרון צוות",
                start: { dateTime: "2026-12-01T10:00:00+02:00" },
                end: { dateTime: "2026-12-01T11:00:00+02:00" },
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 59,
        agent:
          "אוקיי. הצוות שלנו יכול להראות לך איך זה יעבוד לעשרים אנשי מכירות. יום שלישי ב-15:00 מתאים לך?",
      },
      { at: 66, client: "שלישי בשלוש... כן, שלישי מתאים." },
      {
        at: 69,
        tool: "GOOGLECALENDAR_CREATE_EVENT",
        args: {
          calendar_id: "sales@example-software.com",
          summary: "דמו תוכנה לדוגמה: לוגיסטיקה לדוגמה",
          start_datetime: "2026-12-01T15:00:00+02:00",
          event_duration_minutes: 30,
          attendees: ["maya.levin@example-logistics.com"],
          description:
            "צוות מכירות של בערך 20, עוקבים היום באקסלים. רוצים שמשהו יעבוד לפני סוף השנה.",
        },
        result: {
          successful: true,
          data: { id: "6kq2m9d1v8b3r0hc4tn7e5jf2s", status: "confirmed" },
          error: null,
        },
      },
      {
        at: 77,
        agent:
          "סגרנו. תקבלי זימון ליום שלישי, הראשון בדצמבר, בשלוש, עם לינק לשיחת וידאו. המייל maya.levin@example-logistics.com הוא הנכון?",
      },
      { at: 85, client: "כן, זה אני." },
      {
        at: 87,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          recipient_email: "maya.levin@example-logistics.com",
          subject: "הדמו שלך עם תוכנה לדוגמה ביום שלישי",
          body: "היי מאיה, תודה על השיחה. הדמו נקבע ליום שלישי, 1 בדצמבר, ב-15:00, והלינק לשיחה נמצא בזימון. נתמקד במעבר של הצוות שלך, בערך 20 איש, מהאקסלים. נתראה, תמר",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 90, step: "end_booked" },
      {
        at: 96,
        agent:
          "שלחתי לך גם סיכום קצר במייל. אם עוד מישהו מהצוות צריך להצטרף, פשוט תעבירי לו את הזימון.",
      },
      {
        at: 104,
        client: "אה, רעיון טוב, אוסיף את מנהל התפעול שלנו. אוקיי, מעולה.",
      },
      { at: 110, agent: "מצוין. יש משהו שתרצי שנכין לקראת שלישי?" },
      { at: 115, client: "אה, לא, נראה לי שזהו. תודה שחזרת אליי כל כך מהר." },
      { at: 122, agent: "בכיף, מאיה. נדבר בשלישי, יום טוב." },
      { at: 126, client: "גם לך, ביי." },
    ],
    summary:
      "The agent called Maya Levin, Head of Sales at Example Logistics, minutes after she asked for a demo on the website. She has a sales team of about 20 who track deals in spreadsheets, and wants a tool in place before the end of the year. The agent marked her as a sales qualified lead in HubSpot with her team size and timeline, checked the sales calendar and booked a 30 minute demo for Tuesday, December 1 at 15:00 on Google Calendar, and sent a recap from Gmail. She plans to invite her operations manager.",
  },
};
