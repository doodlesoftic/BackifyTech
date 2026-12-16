export interface SmsSegmentResult {
  encoding: "GSM-7" | "Unicode";
  characters: number;
  parts: number;
}

const GSM7_BASIC = new Set(
  "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞ ÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà".split(
    ""
  )
);
const GSM7_EXTENDED = new Set(["^", "{", "}", "\\", "[", "~", "]", "|", "€"]);

export function countSmsSegments(text: string): SmsSegmentResult {
  if (!text.length) {
    return { encoding: "GSM-7", characters: 0, parts: 0 };
  }

  let isUnicode = false;
  let gsmUnits = 0;

  for (const ch of text) {
    if (GSM7_EXTENDED.has(ch)) {
      gsmUnits += 2;
    } else if (GSM7_BASIC.has(ch)) {
      gsmUnits += 1;
    } else {
      isUnicode = true;
      break;
    }
  }

  if (isUnicode) {
    const len = Array.from(text).length;
    const parts = len <= 70 ? 1 : Math.ceil(len / 67);
    return { encoding: "Unicode", characters: len, parts };
  }

  const parts = gsmUnits <= 160 ? 1 : Math.ceil(gsmUnits / 153);
  return { encoding: "GSM-7", characters: gsmUnits, parts };
}

export const SMS_TICKETS = [
  {
    senderId: "BKFYTC",
    type: "Transactional (-T)",
    text: "Your login OTP is 482910. Valid for 5 minutes.",
    status: "Delivered",
  },
  {
    senderId: "VRVCRT",
    type: "Service (-S)",
    text: "Hi Aarav, your order #1042 is out for delivery.",
    status: "Delivered",
  },
  {
    senderId: "BSTRON",
    type: "Promotional (-P)",
    text: "Weekend dinner offer: 15% off table bookings today.",
    status: "Scheduled",
  },
];

export const SMS_TYPE_LANES = [
  {
    code: "-P",
    name: "Promotional",
    desc: "Offers, seasonal campaigns, and announcements sent within permitted daytime hours.",
  },
  {
    code: "-T",
    name: "Transactional",
    desc: "One-time passwords (OTPs) and critical account alerts.",
  },
  {
    code: "-S",
    name: "Service",
    desc: "Order, dispatch, booking, and appointment updates for existing customers.",
  },
];

export const SMS_DLT_STEPS = [
  "Register your business on a DLT platform",
  "Register your sender ID (header)",
  "Get message templates approved",
  "Link your SMS provider and allow your links",
  "Test on real phones, then launch",
];

export const SMS_LEDGER = [
  {
    industry: "Retail",
    type: "Service (-S)",
    message: "Hi {#var#}, your order {#var#} is out for delivery.",
    goal: "Reduce support calls on order status",
  },
  {
    industry: "Real Estate",
    type: "Service (-S)",
    message: "Reminder: Your site visit is scheduled for {#var#} at {#var#}.",
    goal: "Confirm scheduled property visits",
  },
  {
    industry: "Healthcare",
    type: "Service (-S)",
    message: "Your clinic appointment with {#var#} is at {#var#} tomorrow.",
    goal: "Cut down missed clinic slots",
  },
  {
    industry: "Restaurants",
    type: "Promotional (-P)",
    message: "Weekend menu is live! Reserve your table at {#var#}.",
    goal: "Fill tables on quiet evenings",
  },
  {
    industry: "Education",
    type: "Transactional (-T)",
    message: "Your portal verification OTP is {#var#}. Do not share it.",
    goal: "Secure student and parent logins",
  },
  {
    industry: "Events",
    type: "Service (-S)",
    message: "Your entry pass for {#var#} is confirmed. Gate opens at {#var#}.",
    goal: "Share entry details without requiring an app",
  },
];

export const SMS_VS_RCS = [
  { feature: "Content", sms: "Plain text and links", rcs: "Images, carousels, and text" },
  { feature: "Branding", sms: "6-character sender ID", rcs: "Business name, logo, and tick" },
  { feature: "Buttons", sms: "None", rcs: "Tap-to-act and reply buttons" },
  { feature: "Device support", sms: "Almost any mobile phone", rcs: "Supported smartphones & carriers" },
  { feature: "Mobile data needed", sms: "No", rcs: "Yes" },
  { feature: "Fallback", sms: "Works standalone", rcs: "Falls back to SMS when unavailable" },
];

export const SMS_FAQS = [
  {
    q: "What is DLT registration?",
    a: "The registration Indian operators require before delivering business SMS.",
  },
  {
    q: "Do customers need internet or an app?",
    a: "No. SMS works on any mobile phone with network coverage.",
  },
  {
    q: "Can I change an approved template?",
    a: "Only the variable fields. New wording needs new approval.",
  },
  {
    q: "When can promotional SMS be sent?",
    a: "Only within the permitted daytime window. [CONFIRM HOURS WITH PROVIDER]",
  },
  {
    q: "Can I message anyone?",
    a: "Send promotions with proper consent, and respect DND preferences and opt-outs.",
  },
  {
    q: "What does it cost?",
    a: "[ADD SMS PRICING PER PART]",
  },
];
