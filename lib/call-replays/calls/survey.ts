import type { PageCall } from "../script";

/** A short NPS call after an order, with the answers saved to a sheet and the CRM. */
export const survey: PageCall = {
  en: {
    direction: "outbound",
    start: "2026-11-25T12:34:07+02:00",
    end: 95,
    agent: "Hila",
    client: "Rachel Stone",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_intro", type: "say", label: "Introduction" },
      { id: "task_consent", type: "task", label: "Ask for a moment" },
      { id: "task_questions", type: "task", label: "Survey questions" },
      { id: "end_done", type: "end", label: "Survey completed" },
      { id: "end_callback", type: "end", label: "Callback booked" },
    ],
    beats: [
      { at: 0.3, step: "node-start" },
      { at: 0.4, step: "say_intro" },
      {
        at: 3,
        agent:
          "Hi, this is Hila from Example Home. I'm calling about your order last week. Is this Rachel?",
      },
      { at: 8, client: "Uh, yeah, that's me." },
      { at: 8.5, step: "task_consent" },
      {
        at: 12,
        agent:
          "Hi, Rachel. Do you have two minutes for three quick questions about it?",
      },
      { at: 17, client: "Um, sure, go ahead." },
      { at: 17.5, step: "task_questions" },
      {
        at: 22,
        agent:
          "Thanks. First, from 0 to 10, how likely are you to recommend Example Home to a friend?",
      },
      { at: 28, client: "Hmm. I'd say 9." },
      { at: 33, agent: "Great to hear. What did you like most?" },
      {
        at: 39,
        client:
          "The delivery was really fast. I ordered on Monday and it was here Wednesday.",
      },
      {
        at: 46,
        agent:
          "That's good to know. And is there anything we could've done better?",
      },
      {
        at: 53,
        client:
          "Uh, well... one of the chairs came with a screw missing. I found a spare one, but still.",
      },
      {
        at: 61,
        agent:
          "I'm sorry about that. Would you like someone from the team to send you a replacement?",
      },
      {
        at: 66,
        client: "No, no, it's fine, really. Just thought you should know.",
      },
      {
        at: 72,
        agent:
          "Thanks, I'll pass it on to the team. Last one: would you order from us again?",
      },
      { at: 77, client: "Yeah, definitely." },
      {
        at: 78,
        tool: "GOOGLESHEETS_BATCH_UPDATE",
        args: {
          spreadsheet_id: "1pR4tYc8NwE2kLq6zVb3XmH9sJdF5gUo7AiOe0TnKyW",
          sheet_name: "NPS November",
          values: [
            [
              "2026-11-25",
              "EH-77120",
              "Rachel Stone",
              9,
              "Fast delivery",
              "One chair arrived with a screw missing",
              "Yes",
            ],
          ],
        },
        result: {
          successful: true,
          data: { updatedRange: "'NPS November'!A87:G87", updatedRows: 1 },
          error: null,
        },
      },
      {
        at: 80,
        tool: "HUBSPOT_UPDATE_CONTACT",
        args: {
          contact_id: "84120375",
          properties: {
            nps_score: 9,
            nps_category: "Promoter",
            last_survey_date: "2026-11-25",
            survey_feedback:
              "Fast delivery. One chair arrived with a screw missing (she found a spare, no replacement needed).",
          },
        },
        result: {
          successful: true,
          data: { id: "84120375", updatedAt: "2026-11-25T10:35:29Z" },
          error: null,
        },
      },
      { at: 82, step: "end_done" },
      {
        at: 85,
        agent:
          "That's everything. Thanks so much for your time, Rachel, and enjoy the new chairs.",
      },
      { at: 91, client: "Thanks. Bye." },
    ],
    summary:
      "The agent called Rachel Stone about her Example Home order EH-77120 for a short NPS survey, and she agreed to take part. She gave a score of 9, said she liked the fast delivery most, and mentioned that one chair arrived with a screw missing; she found a spare and did not want a replacement. She would order again. Her answers were added to the NPS November sheet in Google Sheets, and her HubSpot contact was updated with the score and feedback.",
  },
  he: {
    direction: "outbound",
    start: "2026-11-25T12:34:07+02:00",
    end: 93,
    agent: "הילה",
    client: "רוני אברהם",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_intro", type: "say", label: "פתיח והצגה" },
      { id: "task_consent", type: "task", label: "בקשת רגע מזמנו" },
      { id: "task_questions", type: "task", label: "שאלות הסקר" },
      { id: "end_done", type: "end", label: "הסקר הושלם" },
      { id: "end_callback", type: "end", label: "נקבעה שיחה חוזרת" },
    ],
    beats: [
      { at: 0.3, step: "node-start" },
      { at: 0.4, step: "say_intro" },
      {
        at: 3,
        agent:
          "היי, מדברת הילה מבית לדוגמה. אני מתקשרת בעניין ההזמנה שלך בשבוע שעבר. זה רוני?",
      },
      { at: 8, client: "אה, כן, מדבר." },
      { at: 8.5, step: "task_consent" },
      {
        at: 12,
        agent: "היי רוני. יש לך שתי דקות לשלוש שאלות קצרות על ההזמנה?",
      },
      { at: 16, client: "אממ, בטח, יאללה." },
      { at: 16.5, step: "task_questions" },
      {
        at: 21,
        agent:
          "תודה. קודם כל, מ-0 עד 10, עד כמה סביר שתמליץ על בית לדוגמה לחבר?",
      },
      { at: 27, client: "הממ. הייתי אומר 9." },
      { at: 32, agent: "כיף לשמוע. מה הכי אהבת?" },
      {
        at: 37,
        client: "המשלוח היה ממש מהיר. הזמנתי ביום שני וזה הגיע ברביעי.",
      },
      {
        at: 44,
        agent: "טוב לדעת. ויש משהו שהיינו יכולים לעשות יותר טוב?",
      },
      {
        at: 51,
        client:
          "אה, האמת... לאחד הכיסאות היה חסר בורג. מצאתי אחד בבית, אבל בכל זאת.",
      },
      {
        at: 59,
        agent: "מצטערת על זה. רוצה שמישהו מהצוות ישלח לך בורג חדש?",
      },
      { at: 64, client: "לא, לא, הכל טוב. רק חשבתי שכדאי שתדעו." },
      {
        at: 70,
        agent:
          "תודה, אני אעביר את זה לצוות. שאלה אחרונה: היית מזמין מאיתנו שוב?",
      },
      { at: 75, client: "כן, בטח." },
      {
        at: 76,
        tool: "GOOGLESHEETS_BATCH_UPDATE",
        args: {
          spreadsheet_id: "1pR4tYc8NwE2kLq6zVb3XmH9sJdF5gUo7AiOe0TnKyW",
          sheet_name: "NPS November",
          values: [
            [
              "2026-11-25",
              "EH-77120",
              "רוני אברהם",
              9,
              "משלוח מהיר",
              "לאחד הכיסאות היה חסר בורג",
              "כן",
            ],
          ],
        },
        result: {
          successful: true,
          data: { updatedRange: "'NPS November'!A87:G87", updatedRows: 1 },
          error: null,
        },
      },
      {
        at: 78,
        tool: "HUBSPOT_UPDATE_CONTACT",
        args: {
          contact_id: "84120375",
          properties: {
            nps_score: 9,
            nps_category: "Promoter",
            last_survey_date: "2026-11-25",
            survey_feedback:
              "משלוח מהיר. לאחד הכיסאות היה חסר בורג (מצא אחד בבית, לא צריך החלפה).",
          },
        },
        result: {
          successful: true,
          data: { id: "84120375", updatedAt: "2026-11-25T10:35:27Z" },
          error: null,
        },
      },
      { at: 80, step: "end_done" },
      {
        at: 83,
        agent: "זהו, סיימנו. תודה רבה על הזמן, רוני, ותיהנה מהכיסאות החדשים.",
      },
      { at: 89, client: "תודה. ביי." },
    ],
    summary:
      "The agent called Roni Avraham about his Example Home order EH-77120 for a short NPS survey, and he agreed to take part. He gave a score of 9, said he liked the fast delivery most, and mentioned that one chair arrived with a screw missing; he found one at home and did not want a replacement. He would order again. His answers were added to the NPS November sheet in Google Sheets, and his HubSpot contact was updated with the score and feedback.",
  },
};
