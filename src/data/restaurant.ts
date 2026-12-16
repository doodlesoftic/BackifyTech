export const RUSH_HOURS = [
  { time: "09:00 AM", label: "Morning orders", problem: "Pre-orders and catering enquiries arrive before staff settle in.", fix: "Automated menu and order-request flow captures details." },
  { time: "01:00 PM", label: "Lunch rush", problem: "Phone rings nonstop while the team is serving tables.", fix: "Missed calls trigger an instant WhatsApp or SMS booking link." },
  { time: "07:30 PM", label: "Evening bookings", problem: "Walk-in and table requests overlap across Instagram and phone.", fix: "Chat collects party size, time, and seating preference." },
  { time: "11:30 PM", label: "Late-night enquiries", problem: "Guests ask about tomorrow's brunch after closing.", fix: "24/7 assistant answers hours and saves table requests." },
];

export const SAMPLE_MENU = [
  { id: "latte", name: "Iced Hazelnut Latte", price: 240 },
  { id: "paneer", name: "Smoked Paneer Flatbread", price: 380 },
  { id: "tiramisu", name: "Classic Tiramisu", price: 290 },
];

export const OUTLET_TYPES = [
  {
    name: "Dine-in",
    items: ["Table booking & slot reminders", "Party & group enquiry capture", "Post-visit feedback link"],
  },
  {
    name: "Cafe",
    items: ["Morning takeaway pre-orders", "Loyalty visit stamps", "Quiet-afternoon offers"],
  },
  {
    name: "Bakery",
    items: ["Custom cake enquiry form", "Order-ready pickup alerts", "Seasonal menu broadcasts"],
  },
  {
    name: "Cloud kitchen",
    items: ["Direct reorder nudges", "Dispatch & rider updates", "Delivery feedback routing"],
  },
];

export const CHANNEL_MENU = [
  { name: "WhatsApp", use: "Booking, menu and updates", href: "/services/whatsapp-marketing" },
  { name: "SMS", use: "Confirmations and alerts", href: "/services/sms-marketing" },
  { name: "AI Voice Call", use: "Booking confirmation and missed-call follow-up", href: "/services/ai-voice-call" },
  { name: "RCS", use: "Visual offers on supported phones", href: "/services/rcs-messaging" },
  { name: "Instagram & Facebook", use: "Replies to enquiries", href: "/services/instagram-automation" },
];

export const OPENING_PLAN = [
  "Share menu, timings, tables and booking rules",
  "Set up channels and message templates",
  "Test bookings and orders with your staff",
  "Go live with bookings first",
  "Add orders, reminders and loyalty",
];

export const HOUSE_FAQS = [
  { q: "Do guests need an app?", a: "No separate restaurant app is needed for chat, SMS or calls." },
  { q: "Can staff take over a chat?", a: "Yes, handover can be set up." },
  { q: "Can it work with our POS?", a: "[LIST SUPPORTED POS SYSTEMS]" },
  { q: "Does it take payments?", a: "[CONFIRM PAYMENT OPTIONS]" },
  { q: "Which languages are supported?", a: "[CONFIRM LANGUAGES]" },
  { q: "Can it manage several outlets?", a: "[CONFIRM MULTI-OUTLET SUPPORT]" },
  { q: "What does it cost?", a: "[ADD PRICING]" },
];
