export interface ServiceDetail {
  slug: string;
  name: string;
  badge: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  hero: string;
  sections: {
    number: string;
    heading: string;
    bullets?: string[];
    text?: string;
  }[];
  faq: { q: string; a: string }[];
}

export const SERVICES_OVERVIEW = {
  seoTitle: "Omnichannel Marketing Services",
  metaDescription:
    "Explore BackifyTech services for WhatsApp, Instagram, Facebook Messenger, RCS, SMS and AI voice calls.",
  h1: "Marketing services for every customer conversation",
  intro:
    "Start with the channel your customers use most. Add others when there is a clear reason to.",
  channelJobs: [
    { job: "Ongoing two-way chat", channel: "WhatsApp" },
    { job: "Social discovery", channel: "Instagram and Facebook" },
    { job: "Visual promotions in the messaging app", channel: "RCS" },
    { job: "Time-critical codes and alerts", channel: "SMS" },
    { job: "Enquiries that need speech", channel: "AI Voice Call" },
  ],
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "whatsapp-marketing": {
    slug: "whatsapp-marketing",
    name: "WhatsApp Marketing",
    badge: "Business Platform",
    seoTitle: "WhatsApp Marketing Services for Business",
    metaDescription:
      "Plan WhatsApp broadcasts, chatbots, catalogues and cart reminders with a team inbox. Book a BackifyTech demo.",
    h1: "WhatsApp marketing that starts conversations worth having",
    hero: "Send relevant messages to people who opted in, answer them quickly and guide them to the next step.",
    sections: [
      {
        number: "01.",
        heading: "What we set up",
        bullets: [
          "Business profile and number on the official WhatsApp Business Platform.",
          "Message templates written for approval.",
          "Audience lists and tags based on consent and behaviour.",
          "Scheduled campaigns and follow-up sequences.",
          "Chat flows for FAQs, lead qualification and bookings.",
          "A shared inbox so several people can reply without losing context.",
        ],
      },
      {
        number: "02.",
        heading: "Where it helps",
        bullets: [
          "Cart reminders with a link back to checkout.",
          "Order, dispatch and delivery updates.",
          "Offers for returning customers.",
          "Payment links for cash-on-delivery orders.",
          "Reorder and renewal reminders.",
        ],
      },
      {
        number: "03.",
        heading: "From opt-in to result",
        text: "Collect consent, segment contacts, get templates approved, send, reply, then review delivery, reads, replies and conversions.",
      },
      {
        number: "04.",
        heading: "Good practice",
        text: "Keep messages useful, do not over-send and make opting out easy. This protects your quality rating and your reputation.",
      },
    ],
    faq: [
      {
        q: "Are templates always required?",
        a: "Messages you start need an approved template. When a customer writes to you, you can reply freely within the 24-hour service window.",
      },
      {
        q: "Who charges for messages?",
        a: "Meta applies charges based on message category and the recipient's country. We explain these separately from our fees.",
      },
      {
        q: "Can I keep my current number?",
        a: "Often, yes. We check your existing setup before moving anything.",
      },
      {
        q: "Can WhatsApp restrict an account?",
        a: "Yes, for policy breaches or poor quality. Consent and sensible frequency reduce the risk but cannot remove it.",
      },
    ],
  },
  "instagram-automation": {
    slug: "instagram-automation",
    name: "Instagram Automation",
    badge: "DM Automation",
    seoTitle: "Instagram DM Automation for Business",
    metaDescription:
      "Reply to Instagram comments, story mentions and DMs, capture leads and hand chats to your team.",
    h1: "Turn Instagram reactions into real enquiries",
    hero: "Someone comments on your reel. A helpful reply reaches their inbox while your post is still on their mind.",
    sections: [
      {
        number: "01.",
        heading: "Features",
        bullets: [
          "Send a private reply when someone comments a chosen keyword.",
          "Thank people for story mentions and replies.",
          "Answer questions on price, availability, timing and location.",
          "Ask a few qualifying questions and save the answers.",
          "Hand over to your team for anything personal or complex.",
        ],
      },
      {
        number: "02.",
        heading: "Ideas to start with",
        bullets: [
          "Comment \"MENU\" to receive today's menu.",
          "Reply to a story to get a booking link.",
          "DM \"SIZE\" for a size guide.",
        ],
      },
      {
        number: "03.",
        heading: "How we work",
        text: "Choose triggers, write replies in your voice, test on a sample post, launch and refine.",
      },
    ],
    faq: [
      {
        q: "Which account type is needed?",
        a: "A professional (business or creator) Instagram account.",
      },
      {
        q: "Can I send DMs to all my followers?",
        a: "No. Automated messages follow an action by the person and stay within Meta's messaging rules.",
      },
    ],
  },
  "facebook-messenger": {
    slug: "facebook-messenger",
    name: "Facebook Messenger",
    badge: "Messenger",
    seoTitle: "Facebook Messenger Automation and Ads",
    metaDescription:
      "Connect Click-to-Messenger ads and Page comments to chat flows that qualify leads and support buyers.",
    h1: "Move from ad clicks to conversations",
    hero: "Give people a quick way to ask before they decide, and give your team the details needed to help.",
    sections: [
      {
        number: "01.",
        heading: "Features",
        bullets: [
          "Click-to-Messenger ad journeys.",
          "Private replies to Page comments.",
          "Lead qualification questions.",
          "Appointment requests and product guidance.",
          "Routing to the right team member.",
        ],
      },
      {
        number: "02.",
        heading: "A sample journey",
        text: "Ad, greeting, two or three questions, recommendation or booking, handover, follow-up within the permitted window.",
      },
      {
        number: "03.",
        heading: "What to measure",
        text: "Conversations started, questions completed, qualified leads and sales you can trace.",
      },
    ],
    faq: [
      {
        q: "Do you run the ads too?",
        a: "Ask us during the demo. Ad spend is paid to Meta and is separate from any service fee.",
      },
      {
        q: "Can I send promotions any time?",
        a: "No. Messenger limits promotional messages outside the allowed window.",
      },
    ],
  },
  "rcs-messaging": {
    slug: "rcs-messaging",
    name: "RCS Messaging",
    badge: "Rich Messaging",
    seoTitle: "RCS Business Messaging Services",
    metaDescription:
      "Send branded rich cards, carousels and action buttons with RCS, with SMS fallback planned for other phones.",
    h1: "Rich messages in your customer's messaging app",
    hero: "Show the product, not just a link. RCS adds your brand name, images and buttons to business messaging.",
    sections: [
      {
        number: "01.",
        heading: "Features",
        bullets: [
          "Sender profile with your name and logo, subject to verification.",
          "Rich cards and swipeable carousels.",
          "Buttons to reply, call, open a page or see a location.",
          "Delivery and interaction reporting where supported.",
          "SMS fallback for phones that cannot receive RCS.",
        ],
      },
      {
        number: "02.",
        heading: "Uses",
        text: "Product launches, event invitations, appointment confirmations and seasonal offers.",
      },
    ],
    faq: [
      {
        q: "Will every customer see RCS?",
        a: "No. It depends on the handset, carrier and country. That is why we plan a fallback.",
      },
      {
        q: "Is verification needed?",
        a: "Yes. Business senders are reviewed before launch, and timing varies.",
      },
    ],
  },
  "sms-marketing": {
    slug: "sms-marketing",
    name: "SMS Marketing",
    badge: "Alerts and OTP",
    seoTitle: "SMS Marketing and OTP Services",
    metaDescription:
      "Send OTPs, transactional alerts and promotions by SMS with sender and template registration support.",
    h1: "Short messages that reach almost every phone",
    hero: "Use SMS when the message is brief, timely and needs no app.",
    sections: [
      {
        number: "01.",
        heading: "Features",
        bullets: [
          "One-time passwords and login codes.",
          "Order, payment and appointment alerts.",
          "Scheduled promotional campaigns.",
          "Fallback for other channels.",
          "Delivery reports and API connection for your systems.",
        ],
      },
      {
        number: "02.",
        heading: "Registration in India",
        text: "Business senders register their entity, sender header and message templates on a DLT platform. We guide you through the steps.",
      },
    ],
    faq: [
      {
        q: "How long can a message be?",
        a: "A single standard SMS holds 160 characters. Unicode scripts such as Hindi or Punjabi hold 70. Longer texts are split and billed in parts.",
      },
      {
        q: "Can I send promotions at any hour?",
        a: "No. Promotional sending is subject to consent, do-not-disturb preferences and permitted timings.",
      },
    ],
  },
  "ai-voice-call": {
    slug: "ai-voice-call",
    name: "AI Voice Call",
    badge: "Voice Agents",
    seoTitle: "AI Voice Call Agents for Leads and Support",
    metaDescription:
      "Use AI voice agents to answer routine calls, qualify leads and confirm appointments, with human handover.",
    h1: "A voice agent for the calls that repeat every day",
    hero: "Cover common questions and follow-ups so your team can spend time on conversations that need judgement.",
    sections: [
      {
        number: "01.",
        heading: "Features",
        bullets: [
          "Answer incoming questions.",
          "Call new leads who asked to be contacted.",
          "Confirm, move or remind about appointments.",
          "Collect details and write a call summary.",
          "Transfer to a person when needed.",
        ],
      },
      {
        number: "02.",
        heading: "Designed responsibly",
        text: "Callers are told they are speaking with an automated assistant. Outbound calls need consent and must follow local calling rules. Recording is disclosed.",
      },
    ],
    faq: [
      {
        q: "Which languages are supported?",
        a: "This depends on the setup. We test your languages with sample calls before launch.",
      },
      {
        q: "What if the agent does not understand?",
        a: "It asks again, offers another option or hands over.",
      },
    ],
  },
};
