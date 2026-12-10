import type { PageCall } from "../script";

/** An urgent call for Daniel, who is in a meeting: put through to his assistant. */
export const receptionist: PageCall = {
  en: {
    direction: "inbound",
    start: "2026-11-25T12:34:10+02:00",
    end: 83,
    agent: "Neta",
    client: "Rachel Adler",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "Greeting" },
      { id: "task_route", type: "task", label: "Find the right person" },
      { id: "task_message", type: "task", label: "Take a message" },
      { id: "end_message", type: "end", label: "Message taken" },
      {
        id: "transfer_assistant",
        type: "transfer",
        label: "Transfer to the assistant",
      },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent: "Hello, Example Group, this is Neta. How can I help you?",
      },
      {
        at: 9,
        client:
          "Hi, this is Rachel Adler from Example Builders. Is Daniel available? It's about the contract.",
      },
      { at: 9.5, step: "task_route" },
      {
        at: 10,
        tool: "GOOGLECALENDAR_FIND_EVENT",
        args: {
          calendar_id: "daniel@example-group.com",
          timeMin: "2026-11-25T12:34:00+02:00",
          timeMax: "2026-11-25T18:00:00+02:00",
        },
        result: {
          successful: true,
          data: {
            items: [
              {
                summary: "Board meeting",
                start: { dateTime: "2026-11-25T12:00:00+02:00" },
                end: { dateTime: "2026-11-25T14:00:00+02:00" },
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 16,
        agent:
          "Thanks, Rachel. Daniel is in a meeting until two. Can I take a message, or is it urgent?",
      },
      {
        at: 22,
        client:
          "Um, it's urgent, actually. We need to sign today, and there's one clause in section four we still have to settle.",
      },
      { at: 22.5, step: "task_message" },
      {
        at: 30,
        agent:
          "Understood. I'll put you through to Daniel's assistant, Lisa, and I'll also email Daniel so he sees it the moment he's out. What's the best number to reach you on?",
      },
      { at: 39, client: "My cell, 054-718-2263." },
      {
        at: 44,
        agent: "054-718-2263. And the clause is in section four, right?",
      },
      { at: 49, client: "Yes, section four, the delivery dates." },
      {
        at: 51,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          recipient_email: "daniel@example-group.com",
          subject:
            "Urgent: Rachel Adler (Example Builders), contract to sign today",
          body: "Rachel Adler from Example Builders called at 12:34 about the contract. They need to sign today and still have to settle the delivery dates in section four. I put her through to Lisa. Her cell: 054-718-2263.",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 54, step: "end_message" },
      {
        at: 59,
        agent:
          "Okay, Daniel has an email with your number and the section four question, so he'll see it at two.",
      },
      { at: 66, client: "Great, thanks. That helps." },
      {
        at: 72,
        agent:
          "I'm putting you through to Lisa now. She'll know it's about signing today. One moment, please.",
      },
      { at: 78, step: "transfer_assistant" },
      { at: 80, client: "Perfect, thank you." },
    ],
    summary:
      "Rachel Adler from Example Builders called for Daniel about the contract, which they need to sign today; the delivery dates in section four are still open. The agent checked Daniel's Google Calendar and found him in a board meeting until 14:00. It emailed Daniel the message from Gmail with her cell number (054-718-2263) and transferred the call to his assistant, Lisa, as urgent.",
  },
  he: {
    direction: "inbound",
    start: "2026-11-25T12:34:10+02:00",
    end: 82,
    agent: "נטע",
    client: "רחל אדלר",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "פתיח וברכה" },
      { id: "task_route", type: "task", label: "איתור האדם הנכון" },
      { id: "task_message", type: "task", label: "רישום הודעה" },
      { id: "end_message", type: "end", label: "ההודעה נרשמה" },
      { id: "transfer_assistant", type: "transfer", label: "העברה לעוזרת" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      { at: 4, agent: "שלום, קבוצה לדוגמה, מדברת נטע. איך אפשר לעזור?" },
      {
        at: 9,
        client:
          "היי, מדברת רחל אדלר מבנייה לדוגמה. דניאל זמין? זה בעניין החוזה.",
      },
      { at: 9.5, step: "task_route" },
      {
        at: 10,
        tool: "GOOGLECALENDAR_FIND_EVENT",
        args: {
          calendar_id: "daniel@example-group.com",
          timeMin: "2026-11-25T12:34:00+02:00",
          timeMax: "2026-11-25T18:00:00+02:00",
        },
        result: {
          successful: true,
          data: {
            items: [
              {
                summary: "ישיבת הנהלה",
                start: { dateTime: "2026-11-25T12:00:00+02:00" },
                end: { dateTime: "2026-11-25T14:00:00+02:00" },
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 16,
        agent:
          "תודה, רחל. דניאל בפגישה עד 14:00. אפשר להשאיר לו הודעה, או שזה דחוף?",
      },
      {
        at: 22,
        client:
          "אה, זה דחוף האמת. אנחנו צריכים לחתום היום, ונשאר לנו סעיף אחד בפרק ארבע לסגור.",
      },
      { at: 22.5, step: "task_message" },
      {
        at: 30,
        agent:
          "הבנתי. אני אעביר אותך לליאת, העוזרת של דניאל, ואשלח לו גם מייל כדי שיראה את זה ברגע שהוא יוצא. לאיזה מספר הכי נוח לחזור אלייך?",
      },
      { at: 39, client: "לנייד, 054-718-2263." },
      { at: 44, agent: "054-718-2263. והסעיף הוא בפרק ארבע, נכון?" },
      { at: 49, client: "כן, פרק ארבע, מועדי האספקה." },
      {
        at: 51,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          recipient_email: "daniel@example-group.com",
          subject: "דחוף: רחל אדלר (בנייה לדוגמה), חוזה לחתימה היום",
          body: "רחל אדלר מבנייה לדוגמה התקשרה ב-12:34 בעניין החוזה. הם צריכים לחתום היום ונשאר לסגור את מועדי האספקה בפרק ארבע. העברתי אותה לליאת. הנייד שלה: 054-718-2263.",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 54, step: "end_message" },
      {
        at: 59,
        agent:
          "אוקיי, שלחתי לדניאל מייל עם המספר שלך והשאלה על פרק ארבע, אז הוא יראה את זה בשתיים.",
      },
      { at: 66, client: "מעולה, תודה. זה עוזר." },
      {
        at: 71,
        agent:
          "אני מעבירה אותך עכשיו לליאת. היא יודעת שזה בעניין החתימה היום. רגע אחד.",
      },
      { at: 77, step: "transfer_assistant" },
      { at: 79, client: "מושלם, תודה." },
    ],
    summary:
      "Rachel Adler from Example Builders called for Daniel about the contract, which they need to sign today; the delivery dates in section four are still open. The agent checked Daniel's Google Calendar and found him in a board meeting until 14:00. It emailed Daniel the message from Gmail with her cell number (054-718-2263) and transferred the call to his assistant, Liat, as urgent.",
  },
};
