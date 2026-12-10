import type { PageCall } from "../script";

/** A hotel guest moves next week's stay by a day and gets the new dates by email. */
export const travelHospitality: PageCall = {
  en: {
    direction: "inbound",
    start: "2026-11-19T16:05:18+02:00",
    end: 102,
    agent: "Maya",
    client: "Daniel Brooks",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "Greeting" },
      { id: "task_find", type: "task", label: "Find the reservation" },
      { id: "task_change", type: "task", label: "Change the dates" },
      { id: "end_changed", type: "end", label: "Reservation changed" },
      {
        id: "transfer_front_desk",
        type: "transfer",
        label: "Transfer to the front desk",
      },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent:
          "Hi, thanks for calling Example Hotel. This is Maya. How can I help?",
      },
      {
        at: 9,
        client: "Hi. Um, I'd like to change my reservation for next week.",
      },
      { at: 9.5, step: "task_find" },
      {
        at: 14,
        agent:
          "Of course. Can I have the name on the booking, or the confirmation number?",
      },
      { at: 20, client: "It's Daniel Brooks. B-R-O-O-K-S." },
      {
        at: 21,
        tool: "lookup_reservation",
        args: { guest_name: "Daniel Brooks" },
        result: {
          reservation_id: "RSV-30917",
          guest: "Daniel Brooks",
          check_in: "2026-11-26",
          check_out: "2026-11-29",
          nights: 3,
          room: "Deluxe sea view",
          guests: 2,
          email: "daniel.brooks@example-mail.com",
        },
      },
      {
        at: 27,
        agent:
          "Thanks, Daniel. I have you arriving Thursday the 26th for three nights, in a deluxe sea-view room for two. What would you like to change?",
      },
      {
        at: 35,
        client:
          "Yeah, we can't make it Thursday anymore. Could we come Friday instead? Same three nights.",
      },
      { at: 35.5, step: "task_change" },
      {
        at: 36,
        tool: "check_availability",
        args: {
          room: "Deluxe sea view",
          check_in: "2026-11-27",
          check_out: "2026-11-30",
          guests: 2,
        },
        result: { available: true, rooms_left: 2 },
      },
      {
        at: 42,
        agent:
          "Let me check... Yes, the sea-view room is free. So arriving Friday the 27th and leaving Monday the 30th. Should I keep everything else the same?",
      },
      {
        at: 51,
        client:
          "Yes, please. Oh, and we'll probably get in late, like nine or ten at night. Is that a problem?",
      },
      {
        at: 52,
        tool: "get_knowledge_fragments",
        args: { query: "late arrival check-in hours reception" },
        result: { fragments: ["Check-in and check-out", "Late arrivals"] },
        took: 1,
      },
      {
        at: 58,
        agent:
          "Not at all, reception is open 24 hours. I'll add a note that you're arriving late so they hold the room.",
      },
      { at: 64, client: "Great, thanks." },
      {
        at: 65,
        tool: "update_reservation",
        args: {
          reservation_id: "RSV-30917",
          check_in: "2026-11-27",
          check_out: "2026-11-30",
          room: "Deluxe sea view",
          notes: "Late arrival, around 21:00-22:00",
        },
        result: { status: "updated", reservation_id: "RSV-30917" },
      },
      {
        at: 67,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          to: "daniel.brooks@example-mail.com",
          subject: "Your updated reservation RSV-30917",
          body: "Hi Daniel, your reservation at Example Hotel has been changed. Check-in: Friday, November 27. Check-out: Monday, November 30. Deluxe sea-view room for 2 guests. We've noted that you'll arrive late; reception is open 24 hours. See you soon!",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 69, step: "end_changed" },
      {
        at: 74,
        agent:
          "All done. You're booked from Friday the 27th to Monday the 30th, same room, and I just emailed you the confirmation.",
      },
      { at: 81, client: "Oh yeah, I see it. Thanks." },
      { at: 86, agent: "Is there anything else I can help with?" },
      { at: 90, client: "No, that's everything." },
      {
        at: 95,
        agent: "Great. Have a good trip, Daniel, and see you on the 27th.",
      },
      { at: 99, client: "Thanks, bye." },
    ],
    summary:
      "Daniel Brooks called to move his reservation (RSV-30917) for a deluxe sea-view room for two from Thursday, November 26 to Friday, November 27, keeping the same three nights. The agent found the booking and checked availability through the hotel's booking system, then changed the dates to November 27-30 with a note that the guests will arrive late, around 21:00-22:00. A confirmation of the new dates was emailed to him from Gmail.",
  },
  he: {
    direction: "inbound",
    start: "2026-11-19T16:05:18+02:00",
    end: 100,
    agent: "מאיה",
    client: "עומר לוי",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "פתיח וברכה" },
      { id: "task_find", type: "task", label: "איתור ההזמנה" },
      { id: "task_change", type: "task", label: "שינוי תאריכים" },
      { id: "end_changed", type: "end", label: "ההזמנה עודכנה" },
      { id: "transfer_front_desk", type: "transfer", label: "העברה לקבלה" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent: "היי, תודה שהתקשרתם למלון לדוגמה. מדברת מאיה, איך אפשר לעזור?",
      },
      { at: 9, client: "היי. אה, אני רוצה לשנות את ההזמנה שלי לשבוע הבא." },
      { at: 9.5, step: "task_find" },
      {
        at: 14,
        agent: "בטח. על איזה שם ההזמנה? או שיש לך מספר אישור?",
      },
      { at: 19, client: "על השם עומר לוי." },
      {
        at: 20,
        tool: "lookup_reservation",
        args: { guest_name: "עומר לוי" },
        result: {
          reservation_id: "RSV-30917",
          guest: "עומר לוי",
          check_in: "2026-11-26",
          check_out: "2026-11-29",
          nights: 3,
          room: "דלוקס עם נוף לים",
          guests: 2,
          email: "omer.levi@example-mail.com",
        },
      },
      {
        at: 26,
        agent:
          "תודה, עומר. אני רואה הגעה ביום חמישי ה-26 לשלושה לילות, בחדר דלוקס עם נוף לים לשניים. מה תרצה לשנות?",
      },
      {
        at: 34,
        client:
          "כן, ביום חמישי אנחנו כבר לא מסתדרים. אפשר להגיע ביום שישי במקום? אותם שלושה לילות.",
      },
      { at: 34.5, step: "task_change" },
      {
        at: 35,
        tool: "check_availability",
        args: {
          room: "דלוקס עם נוף לים",
          check_in: "2026-11-27",
          check_out: "2026-11-30",
          guests: 2,
        },
        result: { available: true, rooms_left: 2 },
      },
      {
        at: 41,
        agent:
          "רגע, אני בודקת... כן, החדר עם הנוף לים פנוי. אז הגעה ביום שישי ה-27 ועזיבה ביום שני ה-30. להשאיר את כל השאר אותו דבר?",
      },
      {
        at: 50,
        client:
          "כן, בבקשה. אה, ואנחנו כנראה נגיע מאוחר, משהו כמו תשע עשר בלילה. זו בעיה?",
      },
      {
        at: 51,
        tool: "get_knowledge_fragments",
        args: { query: "הגעה מאוחרת שעות צ׳ק-אין קבלה" },
        result: { fragments: ["צ׳ק-אין וצ׳ק-אאוט", "הגעה מאוחרת"] },
        took: 1,
      },
      {
        at: 57,
        agent:
          "ממש לא, הקבלה פתוחה 24 שעות. אני ארשום שאתם מגיעים מאוחר, כדי שישמרו לכם את החדר.",
      },
      { at: 63, client: "מעולה, תודה." },
      {
        at: 64,
        tool: "update_reservation",
        args: {
          reservation_id: "RSV-30917",
          check_in: "2026-11-27",
          check_out: "2026-11-30",
          room: "דלוקס עם נוף לים",
          notes: "הגעה מאוחרת, בסביבות 21:00-22:00",
        },
        result: { status: "updated", reservation_id: "RSV-30917" },
      },
      {
        at: 66,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          to: "omer.levi@example-mail.com",
          subject: "ההזמנה שלך עודכנה RSV-30917",
          body: "היי עומר, ההזמנה שלך במלון לדוגמה עודכנה. צ׳ק-אין: יום שישי, 27 בנובמבר. צ׳ק-אאוט: יום שני, 30 בנובמבר. חדר דלוקס עם נוף לים לשני אורחים. רשמנו שתגיעו מאוחר, והקבלה פתוחה 24 שעות. נתראה בקרוב!",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 68, step: "end_changed" },
      {
        at: 73,
        agent:
          "סגרנו. אתם רשומים משישי ה-27 עד שני ה-30, באותו חדר, ושלחתי לך עכשיו אישור למייל.",
      },
      { at: 79, client: "כן, רואה. תודה." },
      { at: 84, agent: "יש עוד משהו שאפשר לעזור בו?" },
      { at: 88, client: "לא, זה הכל." },
      { at: 93, agent: "מעולה. נסיעה טובה, עומר, ונתראה ב-27." },
      { at: 97, client: "תודה, ביי." },
    ],
    summary:
      "Omer Levi called to move his reservation (RSV-30917) for a deluxe sea-view room for two from Thursday, November 26 to Friday, November 27, keeping the same three nights. The agent found the booking and checked availability through the hotel's booking system, then changed the dates to November 27-30 with a note that the guests will arrive late, around 21:00-22:00. A confirmation of the new dates was emailed to him from Gmail.",
  },
};
