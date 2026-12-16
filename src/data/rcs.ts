export interface RcsMessageData {
  brand: string;
  title: string;
  body: string;
  imageLabel?: string;
  buttons?: string[];
  mode?: "text" | "rich" | "carousel";
}

export const RCS_USE_CASES: {
  industry: string;
  goal: string;
  message: RcsMessageData;
}[] = [
  {
    industry: "Retail",
    goal: "Share new arrivals with direct store links",
    message: {
      brand: "VerveCart",
      title: "Weekend Studio Edit — 20% Off",
      body: "Explore our new linen collection. Free shipping on orders today.",
      imageLabel: "Seasonal Collection",
      buttons: ["Shop Now", "View Sizes"],
      mode: "rich",
    },
  },
  {
    industry: "Real Estate",
    goal: "Send property brochures and book site visits",
    message: {
      brand: "Horizon Homes",
      title: "2 & 3 BHK Sky Residences",
      body: "Walk-in tours open this Saturday. Download the floor plan or book a slot.",
      imageLabel: "Floor Plan & Brochure",
      buttons: ["Book Site Visit", "Call Advisor"],
      mode: "rich",
    },
  },
  {
    industry: "Healthcare",
    goal: "Confirm appointments and share prep notes",
    message: {
      brand: "AuraClinic",
      title: "Visit Reminder • Thu 10:30 AM",
      body: "Your consultation with Dr. Mehta is confirmed. Need to pick another time?",
      imageLabel: "Clinic Location",
      buttons: ["Confirm Visit", "Reschedule"],
      mode: "rich",
    },
  },
  {
    industry: "Restaurants",
    goal: "Share weekend menus and take table requests",
    message: {
      brand: "BistroNine",
      title: "Chef's Weekend Tasting Menu",
      body: "Reserve a table for dinner tonight or view our updated menu.",
      imageLabel: "Weekend Menu",
      buttons: ["Book Table", "View Menu"],
      mode: "rich",
    },
  },
  {
    industry: "Education",
    goal: "Send admission deadlines and campus tour links",
    message: {
      brand: "BrightPath Academy",
      title: "2026 Admissions Open",
      body: "Download the course brochure or schedule a 1-on-1 counselling call.",
      imageLabel: "Course Brochure",
      buttons: ["Download PDF", "Book Call"],
      mode: "rich",
    },
  },
  {
    industry: "Events",
    goal: "Deliver passes, schedules, and venue maps",
    message: {
      brand: "CraftExpo 2026",
      title: "Your Exhibition Pass & Map",
      body: "Doors open at 10:00 AM. Tap below for hall directions.",
      imageLabel: "Venue Map",
      buttons: ["Open Pass", "Directions"],
      mode: "rich",
    },
  },
];

export const RCS_TIMELINE = [
  {
    step: "01",
    title: "Share your brand details",
    desc: "Provide your business name, logo, and sample use cases.",
  },
  {
    step: "02",
    title: "Brand verification and approval",
    desc: "We submit your sender profile for carrier and platform review.",
  },
  {
    step: "03",
    title: "Design messages and upload opted-in contacts",
    desc: "Build rich cards, carousels, and SMS fallback templates.",
  },
  {
    step: "04",
    title: "Test on real phones, then launch",
    desc: "Verify rendering on supported devices before sending.",
  },
];

export const RCS_FAQS = [
  {
    q: "What is RCS?",
    a: "A richer messaging standard with images, buttons and verified business profiles.",
  },
  {
    q: "Do customers need a new app?",
    a: "No. It uses a supported phone messaging app.",
  },
  {
    q: "Does it work on iPhone?",
    a: "It needs a recent iOS version and a carrier that supports it.",
  },
  {
    q: "What if a phone can't receive RCS?",
    a: "An SMS fallback can be configured.",
  },
  {
    q: "Can I message anyone?",
    a: "Send only to people who have opted in, and honor stop requests.",
  },
  {
    q: "What does it cost?",
    a: "[ADD RCS AND SMS FALLBACK PRICING]",
  },
];
