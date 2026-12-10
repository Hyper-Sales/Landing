import type { PageCall } from "../script";

/** A customer locked out of their account, handed to support with the context. */
export const customerSupport: PageCall = {
  en: {
    direction: "inbound",
    start: "2026-11-23T09:18:44+02:00",
    end: 104,
    agent: "Yael",
    client: "Ben Carter",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "Greeting" },
      { id: "task_identify", type: "task", label: "Identify the customer" },
      { id: "task_troubleshoot", type: "task", label: "First steps" },
      { id: "end_resolved", type: "end", label: "Resolved" },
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
          "Hi, you've reached Example Cloud support. This is Yael. How can I help?",
      },
      {
        at: 10,
        client:
          "Hi. Um, I can't log in to my account. Since this morning it just keeps saying my password is wrong.",
      },
      { at: 10.5, step: "task_identify" },
      {
        at: 17,
        agent:
          "Sorry about that, let's sort it out. What's the email address on the account?",
      },
      { at: 23, client: "It's ben.carter@example-studio.com." },
      {
        at: 24,
        tool: "ZOHO_SEARCH_RECORDS",
        args: {
          module: "Contacts",
          criteria: "(Email:equals:ben.carter@example-studio.com)",
        },
        result: {
          successful: true,
          data: {
            records: [
              {
                id: "5472910000001836021",
                Full_Name: "Ben Carter",
                Account_Name: "Example Studio",
                Plan: "Team",
                Status: "Active",
              },
            ],
          },
          error: null,
        },
      },
      { at: 27, step: "task_troubleshoot" },
      {
        at: 30,
        agent:
          "Thanks, Ben, I found your Team account. Have you tried resetting your password from the login page?",
      },
      {
        at: 37,
        client: "Yeah, twice. But the email never arrives.",
      },
      {
        at: 38,
        tool: "get_knowledge_fragments",
        args: { query: "password reset email not arriving" },
        result: {
          fragments: [
            "Password reset email didn't arrive",
            "Signing in with a company email",
          ],
        },
        took: 1,
      },
      {
        at: 46,
        agent:
          "Okay. Sometimes it lands in spam or promotions, and with company email, your IT might be filtering it. Could you check your spam folder for something from Example Cloud?",
      },
      { at: 54, client: "Hold on... uh, no. Nothing in spam either." },
      {
        at: 61,
        agent:
          "Alright. Then it's best to have our support team look at it from their side. I'm opening a ticket with everything we've tried, so you won't have to explain it again.",
      },
      { at: 70, client: "Okay, thanks. I really need to get in today." },
      {
        at: 72,
        tool: "ZOHO_CREATE_RECORD",
        args: {
          module: "Cases",
          data: {
            Subject: "Can't log in: password reset email not received",
            Contact_Name: "5472910000001836021",
            Priority: "High",
            Description:
              "Customer locked out since this morning. Tried the password reset twice, no email received, not in spam. Company email domain example-studio.com. Needs access today.",
          },
        },
        result: {
          successful: true,
          data: { id: "5472910000002047113", Case_Number: "CS-30482" },
          error: null,
        },
      },
      {
        at: 80,
        agent:
          "Your ticket number is CS-30482. It's marked high priority, with the note that you need access today.",
      },
      { at: 86, client: "Got it, CS-30482." },
      {
        at: 92,
        agent:
          "I'm putting you through to a support specialist now. They'll already see your account and what we tried. One moment, please.",
      },
      { at: 98, step: "transfer_support" },
      { at: 100, client: "Great, thank you." },
    ],
    summary:
      "Ben Carter of Example Studio called because he has been unable to log in since this morning, and the password reset email never arrives. The agent found his Team account in Zoho, searched the help center and walked him through checking his spam folder, which didn't help. It opened high priority ticket CS-30482 in Zoho with the steps already tried and transferred him to a support specialist. He needs access today.",
  },
  he: {
    direction: "inbound",
    start: "2026-11-23T09:18:44+02:00",
    end: 101,
    agent: "יעל",
    client: "בן כרמי",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "פתיח וברכה" },
      { id: "task_identify", type: "task", label: "זיהוי הלקוח" },
      { id: "task_troubleshoot", type: "task", label: "צעדים ראשונים" },
      { id: "end_resolved", type: "end", label: "נפתר" },
      { id: "transfer_support", type: "transfer", label: "העברה לתמיכה" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent: "היי, הגעתם לתמיכה של ענן לדוגמה. מדברת יעל, איך אפשר לעזור?",
      },
      {
        at: 9,
        client:
          "היי. אה, אני לא מצליח להתחבר לחשבון שלי. מהבוקר הוא כל הזמן אומר שהסיסמה לא נכונה.",
      },
      { at: 9.5, step: "task_identify" },
      {
        at: 16,
        agent: "מצטערת על זה, בוא נסדר את זה. מה כתובת המייל של החשבון?",
      },
      { at: 22, client: "ben.carmi@example-studio.com." },
      {
        at: 23,
        tool: "ZOHO_SEARCH_RECORDS",
        args: {
          module: "Contacts",
          criteria: "(Email:equals:ben.carmi@example-studio.com)",
        },
        result: {
          successful: true,
          data: {
            records: [
              {
                id: "5472910000001836021",
                Full_Name: "בן כרמי",
                Account_Name: "סטודיו לדוגמה",
                Plan: "Team",
                Status: "Active",
              },
            ],
          },
          error: null,
        },
      },
      { at: 26, step: "task_troubleshoot" },
      {
        at: 29,
        agent:
          "תודה, בן, מצאתי את החשבון שלך. ניסית לאפס את הסיסמה מדף הכניסה?",
      },
      { at: 35, client: "כן, פעמיים. אבל המייל לא מגיע." },
      {
        at: 36,
        tool: "get_knowledge_fragments",
        args: { query: "מייל איפוס סיסמה לא מגיע" },
        result: {
          fragments: ["מייל איפוס הסיסמה לא הגיע", "כניסה עם מייל של החברה"],
        },
        took: 1,
      },
      {
        at: 44,
        agent:
          "אוקיי. לפעמים הוא נופל לספאם או לקידומי מכירות, ובמייל של חברה ייתכן שה-IT מסנן אותו. תוכל לבדוק בספאם אם יש משהו מענן לדוגמה?",
      },
      { at: 52, client: "רגע... אה, לא. גם בספאם אין כלום." },
      {
        at: 59,
        agent:
          "טוב. אז הכי נכון שצוות התמיכה יבדוק את זה אצלם. אני פותחת קריאה עם כל מה שכבר ניסינו, ככה לא תצטרך להסביר הכל מההתחלה.",
      },
      { at: 68, client: "אוקיי, תודה. אני חייב להיכנס היום." },
      {
        at: 70,
        tool: "ZOHO_CREATE_RECORD",
        args: {
          module: "Cases",
          data: {
            Subject: "לא מצליח להתחבר: מייל איפוס סיסמה לא מגיע",
            Contact_Name: "5472910000001836021",
            Priority: "High",
            Description:
              "הלקוח לא מצליח להיכנס מהבוקר. ניסה איפוס סיסמה פעמיים, המייל לא הגיע וגם לא בספאם. דומיין של חברה, example-studio.com. צריך גישה עוד היום.",
          },
        },
        result: {
          successful: true,
          data: { id: "5472910000002047113", Case_Number: "CS-30482" },
          error: null,
        },
      },
      {
        at: 78,
        agent:
          "מספר הקריאה שלך הוא CS-30482. היא בעדיפות גבוהה, עם הערה שאתה צריך גישה היום.",
      },
      { at: 84, client: "רשמתי, CS-30482." },
      {
        at: 89,
        agent:
          "אני מעבירה אותך עכשיו לנציג תמיכה. הוא כבר יראה את החשבון שלך ואת מה שניסינו. רגע אחד.",
      },
      { at: 95, step: "transfer_support" },
      { at: 97, client: "מעולה, תודה." },
    ],
    summary:
      "Ben Carmi of Example Studio called because he has been unable to log in since this morning, and the password reset email never arrives. The agent found his Team account in Zoho, searched the help center and walked him through checking his spam folder, which didn't help. It opened high priority ticket CS-30482 in Zoho with the steps already tried and transferred him to a support specialist. He needs access today.",
  },
};
