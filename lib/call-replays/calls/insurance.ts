import type { PageCall } from "../script";

/** A first notice of loss: a minor car accident reported by phone. */
export const insurance: PageCall = {
  en: {
    direction: "inbound",
    start: "2026-11-24T08:41:12+02:00",
    end: 138,
    agent: "Dana",
    client: "Michael Ross",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "Greeting" },
      { id: "task_policy", type: "task", label: "Verify policy" },
      { id: "task_claim", type: "task", label: "Take claim details" },
      { id: "end_claim", type: "end", label: "Claim opened" },
      {
        id: "transfer_adjuster",
        type: "transfer",
        label: "Transfer to an adjuster",
      },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent:
          "Hi, you've reached Example Insurance claims. This is Dana. How can I help?",
      },
      {
        at: 9,
        client:
          "Hi. Um, I was in a small accident this morning and I need to report it.",
      },
      { at: 9.5, step: "task_policy" },
      {
        at: 15,
        agent:
          "I'm sorry to hear that. First, is everyone okay? Was anyone hurt?",
      },
      { at: 19, client: "No, no, everyone's fine. It's just the car." },
      {
        at: 25,
        agent:
          "Good, I'm glad. What's your policy number? It's on your insurance card, it starts with HX.",
      },
      { at: 32, client: "Uh, HX-20418." },
      {
        at: 33,
        tool: "SALESFORCE_GET_RECORD",
        args: { object: "Policy", external_id: "HX-20418" },
        result: {
          successful: true,
          data: {
            policy: "HX-20418",
            holder: "Michael Ross",
            vehicle: "2022 Toyota Corolla",
            coverage: "Comprehensive",
            status: "Active",
          },
          error: null,
        },
      },
      {
        at: 38,
        agent:
          "Thanks, Michael. I have your comprehensive policy for the 2022 Corolla. Can you tell me where and when it happened?",
      },
      { at: 39, step: "task_claim" },
      {
        at: 47,
        client:
          "At the Main Street junction, about eight fifteen. Someone backed into me at the light.",
      },
      {
        at: 54,
        agent:
          "Got it. Did you get the other driver's details, and is the car safe to drive?",
      },
      {
        at: 61,
        client:
          "Yeah, I took a photo of her license. The bumper's cracked but it drives fine.",
      },
      {
        at: 64,
        tool: "get_knowledge_fragments",
        args: { query: "comprehensive policy third party collision assessor" },
        result: {
          fragments: [
            "Claims and assessors",
            "Comprehensive cover: what's included",
          ],
        },
        took: 1,
      },
      {
        at: 72,
        agent:
          "Okay. Since the other driver hit you, your policy covers the repair and you'll have no excess to pay. An assessor will look at the car. Does tomorrow morning work for that?",
      },
      { at: 78, client: "Tomorrow morning is good, yeah." },
      {
        at: 80,
        tool: "SALESFORCE_CREATE_RECORD",
        args: {
          object: "Claim",
          fields: {
            policy: "HX-20418",
            type: "Motor, third party at fault",
            location: "Main Street junction",
            incident_time: "2026-11-24T08:15:00+02:00",
            injuries: false,
            drivable: true,
            assessor_window: "2026-11-25 morning",
          },
        },
        result: {
          successful: true,
          data: { id: "a1F8d00000Qx2LmEAJ", claim_number: "CLM-58213" },
          error: null,
        },
      },
      {
        at: 86,
        tool: "send_message",
        args: {
          body: "Example Insurance: your claim CLM-58213 is open. An assessor will call tomorrow morning to set a time. Reply here with photos of the damage and the other driver's details.",
        },
        result: { status: "message_sent" },
        took: 1,
      },
      {
        at: 95,
        agent:
          "Your claim is open, number CLM-58213. I've sent it to your WhatsApp. You can reply there with the photos and the other driver's license.",
      },
      { at: 102, client: "Oh great, I see it. I'll send them now." },
      {
        at: 104,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          to: "claims@example-insurance.com",
          subject: "New motor claim CLM-58213 (HX-20418)",
          body: "Third party at fault, Main Street junction, 08:15. No injuries, vehicle drivable, bumper damage. Assessor requested for tomorrow morning.",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 106, step: "end_claim" },
      {
        at: 114,
        agent:
          "Perfect. The claims team has everything, and the assessor will call you tomorrow. Is there anything else I can help with?",
      },
      { at: 120, client: "No, that's it. Thanks, that was really easy." },
      {
        at: 130,
        agent: "Glad to help, Michael. Drive safe, and have a good day.",
      },
      { at: 134, client: "You too, bye." },
    ],
    summary:
      "Michael Ross called to report a minor collision at the Main Street junction at about 08:15, in which another driver backed into his car. No one was hurt and the car is drivable, with a cracked bumper. The agent verified his active comprehensive policy (HX-20418), opened claim CLM-58213 in Salesforce with the incident details, sent the claim number to his WhatsApp so he can reply with photos and the other driver's details, and emailed the claims team. An assessor will call tomorrow morning.",
  },
  he: {
    direction: "inbound",
    start: "2026-11-24T08:41:12+02:00",
    end: 134,
    agent: "דנה",
    client: "מיכאל רוס",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "פתיח וברכה" },
      { id: "task_policy", type: "task", label: "אימות פוליסה" },
      { id: "task_claim", type: "task", label: "פרטי התביעה" },
      { id: "end_claim", type: "end", label: "תביעה נפתחה" },
      { id: "transfer_adjuster", type: "transfer", label: "העברה לשמאי" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent:
          "היי, הגעתם למוקד התביעות של ביטוח לדוגמה. מדברת דנה, איך אפשר לעזור?",
      },
      { at: 9, client: "היי. אה, הייתה לי תאונה קטנה הבוקר ואני צריך לדווח." },
      { at: 9.5, step: "task_policy" },
      {
        at: 15,
        agent: "צר לי לשמוע. קודם כל, כולם בסדר? מישהו נפגע?",
      },
      { at: 19, client: "לא, לא, כולם בסדר. רק האוטו." },
      {
        at: 25,
        agent:
          "טוב לשמוע. מה מספר הפוליסה? הוא מופיע על כרטיס הביטוח ומתחיל ב-HX.",
      },
      { at: 32, client: "אה, HX-20418." },
      {
        at: 33,
        tool: "SALESFORCE_GET_RECORD",
        args: { object: "Policy", external_id: "HX-20418" },
        result: {
          successful: true,
          data: {
            policy: "HX-20418",
            holder: "מיכאל רוס",
            vehicle: "טויוטה קורולה 2022",
            coverage: "מקיף",
            status: "פעילה",
          },
          error: null,
        },
      },
      {
        at: 38,
        agent:
          "תודה, מיכאל. אני רואה את הביטוח המקיף על הקורולה מ-2022. איפה ומתי זה קרה?",
      },
      { at: 39, step: "task_claim" },
      {
        at: 47,
        client:
          "בצומת של רחוב הרצל, בערך בשמונה ורבע. מישהי נכנסה בי ברוורס ברמזור.",
      },
      {
        at: 54,
        agent: "הבנתי. לקחת את הפרטים של הנהגת השנייה? והאוטו במצב נסיעה?",
      },
      {
        at: 61,
        client: "כן, צילמתי לה את הרישיון. הפגוש סדוק אבל האוטו נוסע רגיל.",
      },
      {
        at: 64,
        tool: "get_knowledge_fragments",
        args: { query: "ביטוח מקיף צד ג׳ אשם שמאי" },
        result: {
          fragments: ["תביעות ושמאים", "ביטוח מקיף: מה כלול"],
        },
        took: 1,
      },
      {
        at: 72,
        agent:
          "אוקיי. כיוון שהיא פגעה בך, הפוליסה מכסה את התיקון ואין השתתפות עצמית. שמאי יבוא לראות את הרכב. מחר בבוקר מתאים לך?",
      },
      { at: 78, client: "מחר בבוקר מעולה." },
      {
        at: 80,
        tool: "SALESFORCE_CREATE_RECORD",
        args: {
          object: "Claim",
          fields: {
            policy: "HX-20418",
            type: "רכב, צד ג׳ אשם",
            location: "צומת רחוב הרצל",
            incident_time: "2026-11-24T08:15:00+02:00",
            injuries: false,
            drivable: true,
            assessor_window: "2026-11-25 בוקר",
          },
        },
        result: {
          successful: true,
          data: { id: "a1F8d00000Qx2LmEAJ", claim_number: "CLM-58213" },
          error: null,
        },
      },
      {
        at: 86,
        tool: "send_message",
        args: {
          body: "ביטוח לדוגמה: תביעה CLM-58213 נפתחה. שמאי יתקשר מחר בבוקר לתאם. אפשר לשלוח כאן תמונות של הנזק ואת פרטי הנהגת השנייה.",
        },
        result: { status: "message_sent" },
        took: 1,
      },
      {
        at: 95,
        agent:
          "התביעה נפתחה, מספר CLM-58213. שלחתי לך אותה בוואטסאפ, ואפשר להשיב שם עם התמונות והרישיון של הנהגת.",
      },
      { at: 102, client: "יופי, קיבלתי. אני שולח עכשיו." },
      {
        at: 104,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          to: "claims@example-insurance.com",
          subject: "תביעת רכב חדשה CLM-58213 (HX-20418)",
          body: "צד ג׳ אשם, צומת רחוב הרצל, 08:15. אין נפגעים, הרכב במצב נסיעה, נזק לפגוש. מבוקש שמאי למחר בבוקר.",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 106, step: "end_claim" },
      {
        at: 114,
        agent:
          "מצוין. כל הפרטים אצל צוות התביעות, והשמאי יתקשר מחר. יש עוד משהו שאפשר לעזור בו?",
      },
      { at: 120, client: "לא, זהו. תודה, זה היה ממש פשוט." },
      { at: 127, agent: "בשמחה, מיכאל. סע בזהירות ויום טוב." },
      { at: 131, client: "גם לך, ביי." },
    ],
    summary:
      "Michael Ross called to report a minor collision at the Herzl Street junction at about 08:15, in which another driver reversed into his car. No one was hurt and the car is drivable, with a cracked bumper. The agent verified his active comprehensive policy (HX-20418), opened claim CLM-58213 in Salesforce, sent the claim number to his WhatsApp so he can reply with photos and the other driver's details, and emailed the claims team. An assessor will call tomorrow morning.",
  },
};
