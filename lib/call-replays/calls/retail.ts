import type { PageCall } from "../script";

/** A customer returns a jacket bought online and swaps it for a size M. */
export const retail: PageCall = {
  en: {
    direction: "inbound",
    start: "2026-11-26T16:24:51+02:00",
    end: 126,
    agent: "Shira",
    client: "Noa Peretz",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "Greeting" },
      { id: "task_order", type: "task", label: "Find the order" },
      { id: "task_return", type: "task", label: "Arrange the return" },
      { id: "end_return", type: "end", label: "Return opened" },
      {
        id: "transfer_store",
        type: "transfer",
        label: "Transfer to the store team",
      },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent:
          "Hi, you've reached Example Apparel customer service. This is Shira. How can I help?",
      },
      { at: 9, client: "Hi, I'd like to return a jacket I bought last week." },
      { at: 9.5, step: "task_order" },
      {
        at: 15,
        agent:
          "No problem. Returns are free within 30 days. Was it bought online or in store?",
      },
      { at: 20, client: "Online." },
      {
        at: 25,
        agent:
          "Okay. What's the order number? It's in your confirmation email, it starts with EA.",
      },
      { at: 32, client: "Um, one sec... EA-77310." },
      {
        at: 33,
        tool: "ZOHO_SEARCH_RECORDS",
        args: { module: "Sales_Orders", criteria: "(Subject:equals:EA-77310)" },
        result: {
          successful: true,
          data: {
            records: [
              {
                id: "5523000004417021",
                order: "EA-77310",
                customer: "Noa Peretz",
                item: "Quilted jacket, navy, size S",
                ordered: "2026-11-18",
                status: "Delivered",
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 39,
        agent:
          "Thanks, Noa. I see the navy quilted jacket in a small, delivered last week. Can I ask what was wrong with it?",
      },
      { at: 46, client: "It's just too tight in the shoulders." },
      { at: 46.5, step: "task_return" },
      {
        at: 52,
        agent:
          "Got it. I'll send the return instructions to your WhatsApp. Would you like a different size instead?",
      },
      { at: 58, client: "Actually, yes, a medium." },
      {
        at: 59,
        tool: "ZOHO_SEARCH_RECORDS",
        args: { module: "Products", criteria: "(Product_Code:equals:QJ-NV-M)" },
        result: {
          successful: true,
          data: {
            records: [
              {
                id: "5523000001190446",
                product: "Quilted jacket, navy, M",
                sku: "QJ-NV-M",
                qty_in_stock: 14,
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 61,
        tool: "ZOHO_CREATE_RECORD",
        args: {
          module: "Cases",
          data: {
            Subject: "Return EA-77310",
            Order: "EA-77310",
            Item: "Quilted jacket, navy, S",
            Reason: "Too tight in the shoulders",
            Wants_instead: "Quilted jacket, navy, M",
            Status: "Return open",
          },
        },
        result: {
          successful: true,
          data: { id: "5523000004417388", case_number: "RT-40921" },
          error: null,
        },
      },
      {
        at: 64,
        tool: "send_message",
        args: {
          body: "Example Apparel: your return RT-40921 for order EA-77310 is open. Pack the jacket with its tags and drop it at any post office within 14 days, quoting RT-40921. The navy quilted jacket in M: example-apparel.com/p/qj-nv-m",
        },
        result: { status: "message_sent" },
        took: 1,
      },
      {
        at: 70,
        agent:
          "The medium is in stock. I've sent the return instructions to your WhatsApp and added the link to the medium in the same message.",
      },
      {
        at: 78,
        client: "Oh, I see it. So I just order the medium from the link?",
      },
      {
        at: 79,
        tool: "get_knowledge_fragments",
        args: { query: "refund timing online return" },
        result: {
          fragments: ["Returns and exchanges", "Refunds: how long they take"],
        },
        took: 1,
      },
      {
        at: 86,
        agent:
          "Exactly. And the refund for the small goes back to your card within five business days of it reaching us.",
      },
      { at: 93, client: "Okay, great." },
      {
        at: 94,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          recipient_email: "store@example-apparel.com",
          subject: "Return RT-40921 (EA-77310), customer wants size M",
          body: "Noa Peretz is returning the navy quilted jacket, size S (too tight in the shoulders), and plans to order the M (in stock, 14 units). Return instructions and the M link sent by WhatsApp. Refund to card when the parcel arrives.",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 96, step: "end_return" },
      { at: 100, agent: "Is there anything else I can help you with today?" },
      { at: 105, client: "No, that's it. Thanks!" },
      {
        at: 115,
        agent: "You're welcome, Noa. Hope the medium fits perfectly.",
      },
      { at: 120, client: "Me too. Bye!" },
    ],
    summary:
      "Noa Peretz called to return a navy quilted jacket in size S from online order EA-77310, because it is too tight in the shoulders. The agent found the order in Zoho, confirmed the size M is in stock, and opened return RT-40921 in Zoho. Return instructions and a link to the size M were sent to her WhatsApp, and she will order the M herself; the refund for the S goes back to her card within five business days of the parcel arriving. A summary was emailed to the store team from Gmail.",
  },
  he: {
    direction: "inbound",
    start: "2026-11-26T16:24:51+02:00",
    end: 118,
    agent: "שירה",
    client: "נועה פרץ",
    nodes: [
      { id: "node-start", type: "start", label: "start" },
      { id: "say_welcome", type: "say", label: "פתיח וברכה" },
      { id: "task_order", type: "task", label: "איתור ההזמנה" },
      { id: "task_return", type: "task", label: "תיאום ההחזרה" },
      { id: "end_return", type: "end", label: "החזרה נפתחה" },
      { id: "transfer_store", type: "transfer", label: "העברה לצוות החנות" },
    ],
    beats: [
      { at: 0.4, step: "node-start" },
      { at: 0.5, step: "say_welcome" },
      {
        at: 4,
        agent:
          "היי, הגעת לשירות הלקוחות של אופנה לדוגמה. מדברת שירה, איך אפשר לעזור?",
      },
      { at: 9, client: "היי, אני רוצה להחזיר מעיל שקניתי בשבוע שעבר." },
      { at: 9.5, step: "task_order" },
      {
        at: 14,
        agent:
          "אין בעיה. אפשר להחזיר בחינם עד 30 יום מהקנייה. קנית אותו באתר או בחנות?",
      },
      { at: 19, client: "באתר." },
      {
        at: 24,
        agent: "אוקיי. מה מספר ההזמנה? הוא מופיע במייל האישור ומתחיל ב-EA.",
      },
      { at: 30, client: "אה, שנייה... EA-77310." },
      {
        at: 31,
        tool: "ZOHO_SEARCH_RECORDS",
        args: { module: "Sales_Orders", criteria: "(Subject:equals:EA-77310)" },
        result: {
          successful: true,
          data: {
            records: [
              {
                id: "5523000004417021",
                order: "EA-77310",
                customer: "נועה פרץ",
                item: "מעיל מרופד, כחול כהה, מידה S",
                ordered: "2026-11-18",
                status: "נמסר",
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 37,
        agent:
          "תודה נועה. אני רואה את המעיל המרופד בכחול כהה, מידה S, שהגיע אלייך בשבוע שעבר. מה לא היה בסדר איתו?",
      },
      { at: 44, client: "הוא פשוט צר לי בכתפיים." },
      { at: 44.5, step: "task_return" },
      {
        at: 50,
        agent:
          "הבנתי. אז אשלח לך את הוראות ההחזרה ב-WhatsApp. תרצי מידה אחרת במקום?",
      },
      { at: 55, client: "בעצם כן, מידה M." },
      {
        at: 56,
        tool: "ZOHO_SEARCH_RECORDS",
        args: { module: "Products", criteria: "(Product_Code:equals:QJ-NV-M)" },
        result: {
          successful: true,
          data: {
            records: [
              {
                id: "5523000001190446",
                product: "מעיל מרופד, כחול כהה, M",
                sku: "QJ-NV-M",
                qty_in_stock: 14,
              },
            ],
          },
          error: null,
        },
      },
      {
        at: 58,
        tool: "ZOHO_CREATE_RECORD",
        args: {
          module: "Cases",
          data: {
            Subject: "החזרה EA-77310",
            Order: "EA-77310",
            Item: "מעיל מרופד, כחול כהה, S",
            Reason: "צר בכתפיים",
            Wants_instead: "מעיל מרופד, כחול כהה, M",
            Status: "החזרה פתוחה",
          },
        },
        result: {
          successful: true,
          data: { id: "5523000004417388", case_number: "RT-40921" },
          error: null,
        },
      },
      {
        at: 61,
        tool: "send_message",
        args: {
          body: "אופנה לדוגמה: החזרה RT-40921 להזמנה EA-77310 נפתחה. ארזי את המעיל עם התוויות ומסרי אותו בכל סניף דואר תוך 14 יום, עם הקוד RT-40921. המעיל המרופד בכחול כהה במידה M: example-apparel.com/p/qj-nv-m",
        },
        result: { status: "message_sent" },
        took: 1,
      },
      {
        at: 66,
        agent:
          "יש מידה M במלאי. שלחתי לך ב-WhatsApp את הוראות ההחזרה, והוספתי לאותה הודעה את הקישור למידה M.",
      },
      { at: 73, client: "אה, רואה. אז אני פשוט מזמינה את ה-M מהקישור?" },
      {
        at: 74,
        tool: "get_knowledge_fragments",
        args: { query: "זמן זיכוי החזרה הזמנה באתר" },
        result: {
          fragments: ["החזרות והחלפות", "זיכויים: כמה זמן זה לוקח"],
        },
        took: 1,
      },
      {
        at: 80,
        agent:
          "בדיוק. והזיכוי על ה-S חוזר לכרטיס שלך תוך חמישה ימי עסקים מרגע שהחבילה מגיעה אלינו.",
      },
      { at: 87, client: "אוקיי, מעולה." },
      {
        at: 88,
        tool: "GMAIL_SEND_EMAIL",
        args: {
          recipient_email: "store@example-apparel.com",
          subject: "החזרה RT-40921 (EA-77310), הלקוחה רוצה מידה M",
          body: "נועה פרץ מחזירה את המעיל המרופד בכחול כהה, מידה S (צר בכתפיים), ומתכוונת להזמין M (במלאי, 14 יחידות). הוראות ההחזרה והקישור ל-M נשלחו ב-WhatsApp. זיכוי לכרטיס כשהחבילה מגיעה.",
        },
        result: { successful: true, data: { labelIds: ["SENT"] }, error: null },
      },
      { at: 90, step: "end_return" },
      { at: 94, agent: "יש עוד משהו שאפשר לעזור לך בו היום?" },
      { at: 99, client: "לא, זהו. תודה!" },
      { at: 107, agent: "בשמחה נועה. מקווה שה-M ישב עלייך בול." },
      { at: 112, client: "גם אני. ביי!" },
    ],
    summary:
      "Noa Peretz called to return a navy quilted jacket in size S from online order EA-77310, because it is too tight in the shoulders. The agent found the order in Zoho, confirmed the size M is in stock, and opened return RT-40921 in Zoho. Return instructions and a link to the size M were sent to her WhatsApp, and she will order the M herself; the refund for the S goes back to her card within five business days of the parcel arriving. A summary was emailed to the store team from Gmail.",
  },
};
