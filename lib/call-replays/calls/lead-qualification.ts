import type { PageCall } from "../script";

/** An outbound call to a new sign-up: three qualifying questions, logged in HubSpot and passed to sales. */
export const leadQualification: PageCall = {
  en: {
    direction: "outbound",
    start: "2026-11-26T14:06:18+02:00",
    end: 114,
    agent: "Adi",
    client: "Tom Becker",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_intro", type: "say", label: "Introduction" },
      { id: "task_questions", type: "task", label: "Qualification questions" },
      {
        id: "task_handoff",
        type: "task",
        label: "Log answers and notify sales",
      },
      { id: "end_qualified", type: "end", label: "Lead qualified" },
      { id: "transfer_sales", type: "transfer", label: "Transfer to sales" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      {
        at: 0.6,
        tool: "HUBSPOT_GET_CONTACT",
        args: {
          contactId: "84213",
          properties: ["firstname", "company", "lifecyclestage"],
        },
        result: {
          successful: true,
          data: {
            id: "84213",
            properties: {
              firstname: "Tom",
              lastname: "Becker",
              company: "Example Dental Group",
              lifecyclestage: "lead",
              source: "Website sign-up",
            },
          },
          error: null,
        },
        took: 1,
      },
      { at: 2, step: "say_intro" },
      {
        at: 5,
        agent:
          "Hi, is this Tom? This is Adi from Example Phone Systems. You signed up on our website a few minutes ago. Is now an okay time?",
      },
      { at: 12, client: "Oh, uh, yeah. That was fast. Sure." },
      {
        at: 18,
        agent:
          "Thanks for signing up. Can I ask three quick questions so we can help you best?",
      },
      { at: 22, client: "Go ahead." },
      { at: 22.5, step: "task_questions" },
      { at: 26, agent: "First, when are you looking to get started?" },
      {
        at: 32,
        client:
          "Um, within the next month, ideally. Our contract with our current provider ends in December.",
      },
      {
        at: 39,
        agent:
          "Got it, so before the end of December. And roughly how many calls does your team handle a week?",
      },
      {
        at: 46,
        client:
          "Around five hundred. Mostly patients booking or moving appointments.",
      },
      {
        at: 52,
        agent:
          "Okay, about five hundred a week. Last one: how many people answer the phones right now?",
      },
      {
        at: 58,
        client: "Uh, four people at the front desk. Across two clinics.",
      },
      {
        at: 64,
        agent:
          "Thanks, that's really helpful. Is there anything you'd like our sales team to go over with you?",
      },
      {
        at: 71,
        client:
          "Yeah, whether it works with our scheduling software. We use Example Dental Suite.",
      },
      {
        at: 72,
        tool: "get_knowledge_fragments",
        args: { query: "Example Dental Suite integration" },
        result: { fragments: ["Integrations", "Dental practices"] },
        took: 1,
      },
      {
        at: 79,
        agent:
          "It does, we connect with Example Dental Suite. I'll ask them to show you how. When's a good time for them to call you?",
      },
      { at: 86, client: "Afternoons are best. After two." },
      { at: 86.5, step: "task_handoff" },
      {
        at: 88,
        tool: "HUBSPOT_UPDATE_CONTACT",
        args: {
          contactId: "84213",
          properties: {
            start_timeline:
              "Within a month (current contract ends in December)",
            weekly_call_volume: "500",
            phone_staff: "4, across 2 clinics",
            best_time_to_call: "Afternoons, after 14:00",
            notes: "Uses Example Dental Suite, wants to see the integration.",
            lifecyclestage: "salesqualifiedlead",
          },
        },
        result: {
          successful: true,
          data: {
            id: "84213",
            properties: { lifecyclestage: "salesqualifiedlead" },
          },
          error: null,
        },
      },
      {
        at: 91,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          to: "sales@example-phonesystems.com",
          subject: "Qualified lead: Tom Becker, Example Dental Group",
          body: "Tom signed up today and qualified on the call. Wants to start within a month (contract ends in December), about 500 calls a week, 4 front desk staff across 2 clinics. Uses Example Dental Suite and wants to see the integration. Best time to call: afternoons, after 14:00. Details in HubSpot (contact 84213).",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      {
        at: 97,
        agent:
          "Perfect. I've passed everything on, so someone from our sales team will call you in the afternoon, after two.",
      },
      { at: 102, step: "end_qualified" },
      { at: 103, client: "Sounds good. Thanks." },
      { at: 107, agent: "Thank you, Tom. Have a great day." },
      { at: 110, client: "You too, bye." },
    ],
    summary:
      "The agent called Tom Becker of Example Dental Group a few minutes after he signed up on the website and asked the three qualifying questions. He wants to start within a month, as his current contract ends in December; his team handles about 500 calls a week, with four front desk staff across two clinics. He uses Example Dental Suite and wants to see the integration. The agent logged the answers in HubSpot, marked him as a sales qualified lead and emailed the sales team, who will call him in the afternoon after 14:00.",
  },
  he: {
    direction: "outbound",
    start: "2026-11-26T14:06:18+02:00",
    end: 110,
    agent: "עדי",
    client: "תום בקר",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_intro", type: "say", label: "פתיח והצגה" },
      { id: "task_questions", type: "task", label: "שאלות סינון" },
      { id: "task_handoff", type: "task", label: "תיעוד ועדכון מכירות" },
      { id: "end_qualified", type: "end", label: "הליד מתאים" },
      { id: "transfer_sales", type: "transfer", label: "העברה למכירות" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      {
        at: 0.6,
        tool: "HUBSPOT_GET_CONTACT",
        args: {
          contactId: "84213",
          properties: ["firstname", "company", "lifecyclestage"],
        },
        result: {
          successful: true,
          data: {
            id: "84213",
            properties: {
              firstname: "תום",
              lastname: "בקר",
              company: "מרפאות שיניים לדוגמה",
              lifecyclestage: "lead",
              source: "הרשמה באתר",
            },
          },
          error: null,
        },
        took: 1,
      },
      { at: 2, step: "say_intro" },
      {
        at: 5,
        agent:
          "היי, תום? מדבר עדי ממערכות טלפוניה לדוגמה. נרשמת אצלנו באתר לפני כמה דקות. זה זמן טוב?",
      },
      { at: 11, client: "אה, כן. זה היה מהיר. בטח." },
      {
        at: 16,
        agent:
          "תודה שנרשמת. אפשר לשאול שלוש שאלות קצרות, כדי שנדע איך לעזור לך הכי טוב?",
      },
      { at: 20, client: "בטח, קדימה." },
      { at: 20.5, step: "task_questions" },
      { at: 24, agent: "קודם כל, מתי אתם מתכננים להתחיל?" },
      {
        at: 30,
        client:
          "אממ, במהלך החודש הקרוב, אם אפשר. החוזה עם הספק הנוכחי נגמר בדצמבר.",
      },
      {
        at: 37,
        agent:
          "הבנתי, כלומר לפני סוף דצמבר. ובערך כמה שיחות הצוות שלכם מקבל בשבוע?",
      },
      {
        at: 43,
        client: "בערך 500. רובן מטופלים שקובעים או מזיזים תורים.",
      },
      {
        at: 49,
        agent:
          "אוקיי, בערך 500 בשבוע. שאלה אחרונה: כמה אנשים עונים היום לטלפונים?",
      },
      { at: 55, client: "אה, ארבע פקידות קבלה. בשתי מרפאות." },
      {
        at: 61,
        agent:
          "תודה, זה עוזר מאוד. יש משהו שתרצה שצוות המכירות יעבור איתך עליו?",
      },
      {
        at: 68,
        client:
          "כן, אם זה עובד עם תוכנת התורים שלנו. אנחנו עובדים עם יומן מרפאה לדוגמה.",
      },
      {
        at: 69,
        tool: "get_knowledge_fragments",
        args: { query: "חיבור ליומן מרפאה לדוגמה" },
        result: { fragments: ["חיבורים ואינטגרציות", "מרפאות שיניים"] },
        took: 1,
      },
      {
        at: 76,
        agent:
          "כן, יש לנו חיבור ליומן מרפאה לדוגמה. אבקש שיראו לך איך זה עובד. מתי נוח שיתקשרו אליך?",
      },
      { at: 82, client: "אחר הצהריים הכי טוב. אחרי שתיים." },
      { at: 82.5, step: "task_handoff" },
      {
        at: 84,
        tool: "HUBSPOT_UPDATE_CONTACT",
        args: {
          contactId: "84213",
          properties: {
            start_timeline: "תוך חודש (החוזה הנוכחי נגמר בדצמבר)",
            weekly_call_volume: "500",
            phone_staff: "4, בשתי מרפאות",
            best_time_to_call: "אחר הצהריים, אחרי 14:00",
            notes: "עובדים עם יומן מרפאה לדוגמה, רוצה לראות את החיבור.",
            lifecyclestage: "salesqualifiedlead",
          },
        },
        result: {
          successful: true,
          data: {
            id: "84213",
            properties: { lifecyclestage: "salesqualifiedlead" },
          },
          error: null,
        },
      },
      {
        at: 87,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          to: "sales@example-phonesystems.com",
          subject: "ליד מתאים: תום בקר, מרפאות שיניים לדוגמה",
          body: "תום נרשם היום ונמצא מתאים בשיחה. רוצה להתחיל תוך חודש (החוזה נגמר בדצמבר), בערך 500 שיחות בשבוע, 4 פקידות קבלה בשתי מרפאות. עובדים עם יומן מרפאה לדוגמה ורוצה לראות את החיבור. זמן נוח לשיחה: אחר הצהריים, אחרי 14:00. הפרטים ב-HubSpot (איש קשר 84213).",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      {
        at: 93,
        agent:
          "מעולה. העברתי הכל, ומישהו מצוות המכירות יתקשר אליך אחר הצהריים, אחרי שתיים.",
      },
      { at: 98, step: "end_qualified" },
      { at: 99, client: "סגור. תודה." },
      { at: 103, agent: "תודה לך, תום. יום טוב." },
      { at: 106, client: "גם לך, ביי." },
    ],
    summary:
      "The agent called Tom Becker of Example Dental Clinics a few minutes after he signed up on the website and asked the three qualifying questions. He wants to start within a month, as his current contract ends in December; his team handles about 500 calls a week, with four front desk staff across two clinics. He uses Example Clinic Calendar and wants to see the integration. The agent logged the answers in HubSpot, marked him as a sales qualified lead and emailed the sales team, who will call him in the afternoon after 14:00.",
  },
};
