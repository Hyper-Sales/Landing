import type { PageCall } from "../script";

/** A call back minutes after a mortgage inquiry: refinance, advisor call booked. */
export const financialServices: PageCall = {
  en: {
    direction: "outbound",
    start: "2026-11-25T14:05:18+02:00",
    end: 125,
    agent: "Omer",
    client: "Daniel Mor",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_intro", type: "say", label: "Introduction" },
      { id: "task_qualify", type: "task", label: "Qualify the inquiry" },
      { id: "task_book", type: "task", label: "Book an advisor" },
      { id: "end_booked", type: "end", label: "Meeting booked" },
      {
        id: "transfer_advisor",
        type: "transfer",
        label: "Transfer to an advisor",
      },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_intro" },
      {
        at: 3,
        agent:
          "Hi, is this Daniel? This is Omer from Example Mortgages. I'm calling about the mortgage inquiry you just sent us. Is now a good time?",
      },
      { at: 11, client: "Oh, hi. Yeah, sure, go ahead." },
      { at: 11.5, step: "task_qualify" },
      {
        at: 16,
        agent:
          "Great. Are you looking to buy a new home, or refinance an existing loan?",
      },
      {
        at: 21,
        client: "Refinance. Um, we took the mortgage about six years ago.",
      },
      {
        at: 27,
        agent:
          "Got it. Roughly how much is left on it, and how many years to go?",
      },
      {
        at: 34,
        client:
          "Uh, around eight hundred thousand, and I think twenty-two years.",
      },
      {
        at: 41,
        agent:
          "Okay. And what are you hoping to get out of it? A lower monthly payment, a shorter term, something else?",
      },
      {
        at: 49,
        client: "Mostly the monthly payment. It went up a lot this year.",
      },
      {
        at: 50,
        tool: "HUBSPOT_UPDATE_CONTACT",
        args: {
          contact_id: "51840273",
          properties: {
            inquiry_type: "Refinance",
            loan_age_years: "6",
            loan_balance: "800000",
            years_remaining: "22",
            goal: "Lower monthly payment",
            hs_lead_status: "QUALIFIED",
          },
        },
        result: {
          successful: true,
          data: { id: "51840273", updatedAt: "2026-11-25T12:06:10Z" },
          error: null,
        },
      },
      {
        at: 56,
        agent:
          "That makes sense. An advisor can go through your options with you and look at the actual numbers. Let me see when one's free.",
      },
      { at: 57, step: "task_book" },
      {
        at: 58,
        tool: "GOOGLECALENDAR_EVENTS_LIST",
        args: {
          calendarId: "advisors@example-mortgages.com",
          timeMin: "2026-11-26T09:00:00+02:00",
          timeMax: "2026-11-26T13:00:00+02:00",
        },
        result: {
          successful: true,
          data: {
            items: [
              {
                summary: "Busy",
                start: { dateTime: "2026-11-26T09:00:00+02:00" },
                end: { dateTime: "2026-11-26T11:00:00+02:00" },
              },
              {
                summary: "Busy",
                start: { dateTime: "2026-11-26T12:00:00+02:00" },
                end: { dateTime: "2026-11-26T13:00:00+02:00" },
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 64,
        agent:
          "Does tomorrow at 11:00 work? It's a call of about forty-five minutes with Yael, one of our advisors.",
      },
      { at: 70, client: "Perfect." },
      { at: 75, agent: "Great. Should she call you at this number?" },
      { at: 79, client: "Yeah, this number's good." },
      {
        at: 80,
        tool: "GOOGLECALENDAR_CREATE_EVENT",
        args: {
          calendar_id: "advisors@example-mortgages.com",
          summary: "Refinance call: Daniel Mor",
          start_datetime: "2026-11-26T11:00:00+02:00",
          event_duration_minutes: 45,
          attendees: ["yael.shani@example-mortgages.com"],
          description:
            "Call +972-52-555-0148. Refinance, about 800,000 left over 22 years, taken 6 years ago. Goal: lower monthly payment.",
        },
        result: {
          successful: true,
          data: { id: "9tr3m1k0ap6vd2qx8bce4h", status: "confirmed" },
          error: null,
        },
      },
      {
        at: 86,
        agent:
          "You're booked for tomorrow at 11:00. I'll email you a confirmation. Is daniel.mor@example-mail.com still the best address?",
      },
      { at: 94, client: "Yes, that's me." },
      {
        at: 95,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          recipient_email: "daniel.mor@example-mail.com",
          subject: "Your call with Example Mortgages, Thu Nov 26 at 11:00",
          body: "Hi Daniel, Yael Shani from Example Mortgages will call you tomorrow, Thursday Nov 26, at 11:00 to go over your refinancing options. It helps to have your latest mortgage statement handy. To change the time, just reply to this email. Omer, Example Mortgages",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 97, step: "end_booked" },
      {
        at: 102,
        agent:
          "Sent. If you have your latest mortgage statement handy for the call, that helps. Anything you'd like to ask before tomorrow?",
      },
      { at: 110, client: "Uh, no, I think I'll save it for Yael." },
      {
        at: 117,
        agent:
          "Sounds good. She'll call you tomorrow at eleven. Have a good day, Daniel.",
      },
      { at: 121, client: "Thanks, you too. Bye." },
    ],
    summary:
      "The agent called Daniel Mor minutes after his mortgage inquiry on the website. Daniel wants to refinance a six-year-old mortgage with about 800,000 left over 22 years, mainly to lower his monthly payment, and the agent logged his answers in HubSpot and marked him qualified. The agent checked the advisors' calendar and booked a 45-minute phone call with advisor Yael Shani for tomorrow, Nov 26, at 11:00 in Google Calendar. A confirmation was sent to daniel.mor@example-mail.com from Gmail, asking him to have his latest mortgage statement ready.",
  },
  he: {
    direction: "outbound",
    start: "2026-11-25T14:05:18+02:00",
    end: 118,
    agent: "עומר",
    client: "דניאל מור",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_intro", type: "say", label: "פתיח והצגה" },
      { id: "task_qualify", type: "task", label: "בירור הפנייה" },
      { id: "task_book", type: "task", label: "תיאום עם יועץ" },
      { id: "end_booked", type: "end", label: "פגישה נקבעה" },
      { id: "transfer_advisor", type: "transfer", label: "העברה ליועץ" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_intro" },
      {
        at: 3,
        agent:
          "היי, דניאל? מדבר עומר ממשכנתאות לדוגמה. אני מתקשר בעניין הפנייה על משכנתה ששלחת לנו הרגע. זה זמן טוב?",
      },
      { at: 10, client: "אה, היי. כן, בטח, תגיד." },
      { at: 10.5, step: "task_qualify" },
      {
        at: 15,
        agent: "מעולה. מדובר ברכישת דירה חדשה או במחזור של משכנתה קיימת?",
      },
      { at: 20, client: "מחזור. אה, לקחנו את המשכנתה לפני שש שנים בערך." },
      { at: 26, agent: "הבנתי. בערך כמה נשאר לשלם, ולכמה שנים?" },
      { at: 32, client: "אה, משהו כמו 800 אלף, ונראה לי עוד 22 שנה." },
      {
        at: 39,
        agent:
          "אוקיי. ומה הכי חשוב לך במחזור? להוריד את ההחזר החודשי, לקצר את התקופה, או משהו אחר?",
      },
      { at: 46, client: "בעיקר ההחזר החודשי. הוא קפץ השנה." },
      {
        at: 47,
        tool: "HUBSPOT_UPDATE_CONTACT",
        args: {
          contact_id: "51840273",
          properties: {
            inquiry_type: "מחזור משכנתה",
            loan_age_years: "6",
            loan_balance: "800000",
            years_remaining: "22",
            goal: "הורדת ההחזר החודשי",
            hs_lead_status: "QUALIFIED",
          },
        },
        result: {
          successful: true,
          data: { id: "51840273", updatedAt: "2026-11-25T12:06:05Z" },
          error: null,
        },
      },
      {
        at: 53,
        agent:
          "מובן. יועץ יוכל לעבור איתך על האפשרויות ולבדוק את המספרים עצמם. רגע, אני בודק מתי מישהו פנוי.",
      },
      { at: 54, step: "task_book" },
      {
        at: 55,
        tool: "GOOGLECALENDAR_EVENTS_LIST",
        args: {
          calendarId: "advisors@example-mortgages.com",
          timeMin: "2026-11-26T09:00:00+02:00",
          timeMax: "2026-11-26T13:00:00+02:00",
        },
        result: {
          successful: true,
          data: {
            items: [
              {
                summary: "תפוס",
                start: { dateTime: "2026-11-26T09:00:00+02:00" },
                end: { dateTime: "2026-11-26T11:00:00+02:00" },
              },
              {
                summary: "תפוס",
                start: { dateTime: "2026-11-26T12:00:00+02:00" },
                end: { dateTime: "2026-11-26T13:00:00+02:00" },
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 61,
        agent:
          "מחר ב-11:00 מתאים? זו שיחה של בערך 45 דקות עם יעל, אחת היועצות שלנו.",
      },
      { at: 66, client: "מושלם." },
      { at: 71, agent: "מצוין. שתתקשר אליך למספר הזה?" },
      { at: 75, client: "כן, למספר הזה." },
      {
        at: 76,
        tool: "GOOGLECALENDAR_CREATE_EVENT",
        args: {
          calendar_id: "advisors@example-mortgages.com",
          summary: "שיחת מחזור: דניאל מור",
          start_datetime: "2026-11-26T11:00:00+02:00",
          event_duration_minutes: 45,
          attendees: ["yael.shani@example-mortgages.com"],
          description:
            "להתקשר ל-052-555-0148. מחזור, נשארו כ-800 אלף ל-22 שנה, נלקחה לפני 6 שנים. מטרה: הורדת ההחזר החודשי.",
        },
        result: {
          successful: true,
          data: { id: "9tr3m1k0ap6vd2qx8bce4h", status: "confirmed" },
          error: null,
        },
      },
      {
        at: 82,
        agent:
          "קבענו למחר ב-11:00. אשלח לך אישור במייל. daniel.mor@example-mail.com זו עדיין הכתובת הנכונה?",
      },
      { at: 89, client: "כן, זה אני." },
      {
        at: 90,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          recipient_email: "daniel.mor@example-mail.com",
          subject: "השיחה שלך עם משכנתאות לדוגמה, יום חמישי 26.11 ב-11:00",
          body: "היי דניאל, יעל שני ממשכנתאות לדוגמה תתקשר אליך מחר, יום חמישי 26.11, ב-11:00 כדי לעבור על האפשרויות למחזור. כדאי שיהיה לידך דוח המשכנתה האחרון. אם צריך לשנות את השעה, אפשר פשוט להשיב למייל הזה. עומר, משכנתאות לדוגמה",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 92, step: "end_booked" },
      {
        at: 97,
        agent:
          "נשלח. אם יהיה לידך דוח המשכנתה האחרון בשיחה, זה יעזור. יש משהו שתרצה לשאול לפני מחר?",
      },
      { at: 104, client: "אה, לא, נראה לי אשאיר את זה ליעל." },
      { at: 110, agent: "סבבה. היא תתקשר מחר באחת עשרה. יום טוב, דניאל." },
      { at: 114, client: "תודה, גם לך. ביי." },
    ],
    summary:
      "The agent called Daniel Mor minutes after his mortgage inquiry on the website. Daniel wants to refinance a six-year-old mortgage with about 800,000 left over 22 years, mainly to lower his monthly payment, and the agent logged his answers in HubSpot and marked him qualified. The agent checked the advisors' calendar and booked a 45-minute phone call with advisor Yael Shani for tomorrow, Nov 26, at 11:00 in Google Calendar. A confirmation was sent to daniel.mor@example-mail.com from Gmail, asking him to have his latest mortgage statement ready.",
  },
};
