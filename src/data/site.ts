export interface NavChannel {
  slug: string;
  name: string;
  badge: string;
  shortDesc: string;
  href: string;
}

export interface NavIndustry {
  slug: string;
  name: string;
  shortDesc: string;
  href: string;
}

export const CHANNELS: NavChannel[] = [
  {
    slug: "whatsapp-marketing",
    name: "WhatsApp Marketing",
    badge: "Business Platform",
    shortDesc: "Campaigns, catalogues, chat flows and team inbox.",
    href: "/services/whatsapp-marketing",
  },
  {
    slug: "instagram-automation",
    name: "Instagram Automation",
    badge: "DM Automation",
    shortDesc: "Comment, story and DM replies.",
    href: "/services/instagram-automation",
  },
  {
    slug: "facebook-messenger",
    name: "Facebook Messenger",
    badge: "Messenger",
    shortDesc: "Ad-to-chat funnels and Page enquiries.",
    href: "/services/facebook-messenger",
  },
  {
    slug: "rcs-messaging",
    name: "RCS Messaging",
    badge: "Rich Messaging",
    shortDesc: "Branded rich messages with fallback planning.",
    href: "/services/rcs-messaging",
  },
  {
    slug: "sms-marketing",
    name: "SMS Marketing",
    badge: "Alerts and OTP",
    shortDesc: "Alerts, OTPs and promotions.",
    href: "/services/sms-marketing",
  },
  {
    slug: "ai-voice-call",
    name: "AI Voice Call",
    badge: "Voice Agents",
    shortDesc: "Inbound answering and outbound follow-up.",
    href: "/services/ai-voice-call",
  },
];

export const INDUSTRIES: NavIndustry[] = [
  {
    slug: "ecommerce",
    name: "Ecommerce",
    shortDesc: "Help shoppers finish, track and reorder.",
    href: "/industries/ecommerce",
  },
  {
    slug: "restaurants",
    name: "Restaurants and Cafes",
    shortDesc: "Fill tables without missing a message.",
    href: "/industries/restaurants",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    shortDesc: "Clearer communication before and after the visit.",
    href: "/industries/healthcare",
  },
  {
    slug: "salons-spas",
    name: "Salons and Spas",
    shortDesc: "Keep the appointment book moving.",
    href: "/industries/salons-spas",
  },
  {
    slug: "events-exhibitions",
    name: "Events and Exhibitions",
    shortDesc: "Keep in touch after visitors leave your stall.",
    href: "/industries/events-exhibitions",
  },
  {
    slug: "agencies",
    name: "Agencies",
    shortDesc: "Your technology team behind the scenes.",
    href: "/industries/agencies",
  },
];

export const SITE_INFO = {
  name: "BackifyTech",
  description:
    "WhatsApp and omnichannel marketing that helps businesses market, sell and support across WhatsApp, Instagram, Facebook, RCS, SMS and AI voice.",
  email: "[ADD EMAIL]",
  phone: "[ADD NUMBER]",
  address: "[ADD ADDRESS]",
  hours: "[ADD HOURS]",
  entity: "[ADD ENTITY]",
};
