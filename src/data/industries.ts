export interface IndustryDetail {
  slug: string;
  name: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  problem?: string;
  journeys: string[];
  noteTitle?: string;
  noteBody?: string;
  channels: string[];
  faq?: { q: string; a: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

export const INDUSTRY_DETAILS: Record<string, IndustryDetail> = {
  ecommerce: {
    slug: "ecommerce",
    name: "Ecommerce",
    seoTitle: "WhatsApp Marketing for Ecommerce",
    metaDescription:
      "Recover carts, share order updates and bring buyers back with messaging journeys for online stores.",
    h1: "Help shoppers finish, track and reorder",
    problem:
      "Carts are left behind, delivery questions pile up and first-time buyers do not return.",
    journeys: [
      "Cart reminder with the item and checkout link.",
      "Order confirmation, dispatch and tracking.",
      "Cash-on-delivery confirmation and optional online payment link.",
      "Product suggestions and reorder reminders.",
    ],
    channels: ["WhatsApp", "Instagram", "RCS", "SMS"],
    faq: [
      {
        q: "Does it connect to my store?",
        a: "Common platforms such as Shopify and WooCommerce can be planned. We confirm the details for your store.",
      },
    ],
  },
  restaurants: {
    slug: "restaurants",
    name: "Restaurants and Cafes",
    seoTitle: "Messaging for Restaurants and Cafes",
    metaDescription:
      "Take table requests, share menus and invite regulars back with WhatsApp and Instagram journeys.",
    h1: "Fill tables without missing a message",
    problem:
      "Calls arrive during the rush and late-night enquiries wait until morning.",
    journeys: [
      "Menu and location on request.",
      "Table and party booking requests.",
      "Booking reminders.",
      "Offers for quiet days and a feedback message after the visit.",
    ],
    channels: ["WhatsApp", "Instagram", "AI Voice Call"],
    faq: [
      {
        q: "Can customers order in chat?",
        a: "A menu and order-request flow can be designed. Payments and kitchen systems are checked case by case.",
      },
    ],
  },
  healthcare: {
    slug: "healthcare",
    name: "Healthcare",
    seoTitle: "Patient Messaging for Clinics",
    metaDescription:
      "Manage appointment requests, reminders and follow-ups with consent-based patient messaging.",
    h1: "Clearer communication before and after the visit",
    problem:
      "Front desks spend the day repeating timings, and missed appointments leave gaps.",
    journeys: [
      "Appointment requests and rescheduling.",
      "Visit reminders and preparation notes.",
      "Follow-up and feedback messages.",
    ],
    noteTitle: "Care with patient data",
    noteBody:
      "Collect only what is needed, limit staff access and avoid sensitive details in promotional messages. Automated chat must not give diagnosis or emergency advice. Messaging platform policies restrict some health content.",
    channels: ["WhatsApp", "SMS", "AI Voice Call"],
  },
  "salons-spas": {
    slug: "salons-spas",
    name: "Salons and Spas",
    seoTitle: "Booking Messages for Salons and Spas",
    metaDescription:
      "Let clients request slots, get reminders and hear about relevant packages through chat.",
    h1: "Keep the appointment book moving",
    journeys: [
      "Service list and price enquiry.",
      "Slot request and reminder.",
      "Aftercare tips.",
      "Rebooking nudge and member offers.",
    ],
    channels: ["WhatsApp", "Instagram", "SMS"],
  },
  "events-exhibitions": {
    slug: "events-exhibitions",
    name: "Events and Exhibitions",
    seoTitle: "WhatsApp for Events and Exhibitions",
    metaDescription:
      "Capture stall visitors with QR codes, share brochures and follow up after your event.",
    h1: "Keep in touch after visitors leave your stall",
    journeys: [
      "QR code opens a chat and records consent.",
      "Brochure, price list or entry details sent in chat.",
      "Session reminders and venue directions.",
      "Follow-up and meeting booking after the event.",
    ],
    channels: ["WhatsApp", "RCS", "SMS"],
  },
  agencies: {
    slug: "agencies",
    name: "Agencies",
    seoTitle: "Messaging Automation Partner for Agencies",
    metaDescription:
      "Offer WhatsApp, chatbot and automation projects to your clients with BackifyTech as delivery partner.",
    h1: "Your technology team behind the scenes",
    problem:
      "Clients ask for chat automation, but hiring a specialist team is slow.",
    journeys: [
      "WhatsApp solutions and chatbot builds.",
      "Campaign setup and integrations.",
      "Delivery under your agency's brand, by agreement.",
    ],
    channels: ["WhatsApp", "Instagram", "Facebook", "RCS", "SMS", "AI Voice Call"],
    ctaLabel: "Partner With Us",
    ctaHref: "/book-a-demo?industry=Agency",
  },
};
