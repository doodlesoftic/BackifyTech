export interface JourneyStage {
  id: string;
  label: string;
  problem: string;
  automation: string;
  channel: string;
}

export interface Recipe {
  id: string;
  name: string;
  goal: "Recover" | "Confirm" | "Update" | "Retain";
  trigger: string;
  action: string;
  stopRule: string;
}

export interface IntegrationItem {
  name: string;
  category: "Store platform" | "Payments" | "Shipping" | "CRM & Helpdesk";
  status: "to confirm";
}

export const LEAK_STAGES: JourneyStage[] = [
  {
    id: "browsing",
    label: "Browsing",
    problem: "Visitors leave without asking about size or stock.",
    automation: "Website chat button or QR opens a guided product finder.",
    channel: "WhatsApp / Instagram",
  },
  {
    id: "cart",
    label: "Cart left",
    problem: "Shoppers abandon carts before reaching payment.",
    automation: "Polite reminder with item details and 1-tap checkout link.",
    channel: "WhatsApp / RCS",
  },
  {
    id: "payment",
    label: "Payment failed",
    problem: "UPI or card timeouts cause silent drop-offs.",
    automation: "Instant retry link sent while the shopper is still active.",
    channel: "WhatsApp / SMS",
  },
  {
    id: "cod",
    label: "COD unconfirmed",
    problem: "Unverified cash-on-delivery orders lead to RTOs.",
    automation: "Quick confirm/cancel buttons, with AI call if no reply.",
    channel: "WhatsApp / AI Call",
  },
  {
    id: "delivery",
    label: "Delivery anxiety",
    problem: "Support teams get flooded with 'Where is my order?'",
    automation: "Proactive dispatch, out-for-delivery, and reschedule updates.",
    channel: "WhatsApp / SMS",
  },
  {
    id: "repeat",
    label: "No second purchase",
    problem: "First-time buyers forget to reorder.",
    automation: "Review request and timed reorder nudge.",
    channel: "WhatsApp / RCS",
  },
];

export const SIMULATOR_STEPS = [
  { id: "add", label: "Add to cart", channel: "Store", message: "Item added: Linen Kurta Set (Sample data).", reason: "Cart event recorded." },
  { id: "leave", label: "Leave cart", channel: "WhatsApp", message: "Hi Aarav, your Linen Kurta Set is still reserved. Complete checkout here.", reason: "Triggered after cart inactivity delay." },
  { id: "fail", label: "Payment fails", channel: "SMS", message: "Payment did not complete for #1042. Retry safely using this link.", reason: "Fired on payment gateway failure webhook." },
  { id: "placed", label: "Order placed", channel: "WhatsApp", message: "Order #1042 confirmed! We will notify you once it ships.", reason: "Fired on order confirmation." },
  { id: "shipped", label: "Shipped", channel: "WhatsApp", message: "Order #1042 is on the way. Track your parcel here.", reason: "Fired on courier dispatch event." },
  { id: "delivered", label: "Delivered", channel: "WhatsApp", message: "Order #1042 was delivered. How was the fit?", reason: "Fired on delivery confirmation." },
];

export const ECOM_RECIPES: Recipe[] = [
  { id: "cart", name: "Cart reminder", goal: "Recover", trigger: "Cart left", action: "Reminder after a set delay", stopRule: "Order placed or opted out" },
  { id: "payment", name: "Payment retry", goal: "Recover", trigger: "Payment failed", action: "Retry link", stopRule: "Payment succeeds" },
  { id: "cod", name: "COD confirmation", goal: "Confirm", trigger: "COD order", action: "Confirm or cancel buttons; call if no reply", stopRule: "Customer answers" },
  { id: "shipping", name: "Shipping updates", goal: "Update", trigger: "Status changes", action: "Tracking message", stopRule: "Delivered" },
  { id: "delivery-issue", name: "Delivery issue", goal: "Update", trigger: "Failed attempt", action: "Ask for a new time", stopRule: "Rescheduled or handed over" },
  { id: "review", name: "Review request", goal: "Retain", trigger: "Delivered", action: "Ask for a review", stopRule: "Submitted or opted out" },
  { id: "restock", name: "Back in stock", goal: "Retain", trigger: "Item restocked", action: "Alert to those who asked", stopRule: "Sent once" },
  { id: "winback", name: "Win-back", goal: "Retain", trigger: "No recent order", action: "Relevant offer", stopRule: "Order placed or opted out" },
];

export const INTEGRATIONS_LIST: IntegrationItem[] = [
  { name: "Shopify", category: "Store platform", status: "to confirm" },
  { name: "WooCommerce", category: "Store platform", status: "to confirm" },
  { name: "Custom Store API", category: "Store platform", status: "to confirm" },
  { name: "Payment Webhooks", category: "Payments", status: "to confirm" },
  { name: "Courier & Tracking APIs", category: "Shipping", status: "to confirm" },
  { name: "CRM & Helpdesk", category: "CRM & Helpdesk", status: "to confirm" },
];

export const SETUP_ROADMAP = [
  { phase: "01", title: "Audit the store, journey and contact consent", client: "Share store platform & opt-in flow", backify: "Map drop-offs & compliance checks" },
  { phase: "02", title: "Connect the store and set up channels and templates", client: "Provide business verification details", backify: "Configure webhooks & template approvals" },
  { phase: "03", title: "Launch order updates and cart reminder first", client: "Approve final message wording", backify: "Activate core recovery & tracking flows" },
  { phase: "04", title: "Test with real devices and test orders", client: "Place test orders with your team", backify: "Verify triggers, links & handover" },
  { phase: "05", title: "Review results, then add more recipes", client: "Review weekly enquiry & order trends", backify: "Tune timing & add COD or win-back flows" },
];

export const ECOM_FAQS = [
  { group: "Setup", q: "Which platforms do you support?", a: "[CONFIRM PLATFORMS]" },
  { group: "Setup", q: "Do I need to rebuild my store?", a: "Usually no, if it can share events through an app, webhook or API." },
  { group: "Consent", q: "Can I message every shopper?", a: "Only those with the required consent; opt-outs are respected." },
  { group: "Channels", q: "What happens if a customer replies?", a: "It follows the set flow or goes to your team." },
  { group: "Setup", q: "How long does setup take?", a: "[ADD TIMELINE]" },
  { group: "Pricing", q: "What does it cost?", a: "[ADD SETUP, MONTHLY AND PER-MESSAGE PRICING]" },
];
