export const SAMPLE_CALL_LINES = [
  {
    time: "00:02",
    speaker: "AI",
    text: "Hello, this is an automated assistant calling from VerveCart. Is this a good time for a quick 30-second update?",
  },
  {
    time: "00:09",
    speaker: "Customer",
    text: "Yes, go ahead.",
  },
  {
    time: "00:12",
    speaker: "AI",
    text: "Thanks! You requested a callback about our studio linen collection. Would you like us to send the catalogue on WhatsApp or connect you with our team?",
  },
  {
    time: "00:21",
    speaker: "Customer",
    text: "Send it on WhatsApp, and have someone call me at 4 PM.",
  },
  {
    time: "00:26",
    speaker: "AI",
    text: "Done! I have scheduled a 4 PM callback and noted your WhatsApp preference. Have a great day.",
  },
];

export const SCENARIO_DIAL_ITEMS = [
  {
    id: "qualify",
    label: "Lead qualification",
    goal: "Confirm interest, budget, and preferred callback time.",
    transcript: "AI: Hello, this is an AI assistant from Studio Nine. Are you still looking for a 2 BHK tour this weekend?",
    nextAction: "Qualified lead assigned to Sales with summary",
  },
  {
    id: "appointment",
    label: "Appointment reminder",
    goal: "Confirm or reschedule clinic and salon visits.",
    transcript: "AI: Reminder for your appointment tomorrow at 10:30 AM. Press 1 or say confirm to keep this slot.",
    nextAction: "Calendar updated automatically",
  },
  {
    id: "order",
    label: "Order confirmation",
    goal: "Verify cash-on-delivery orders before dispatch.",
    transcript: "AI: Calling to confirm your order #1042 for dispatch today. Would you like us to ship it?",
    nextAction: "Order marked confirmed in store",
  },
  {
    id: "payment",
    label: "Payment reminder",
    goal: "Share polite due-date notices with a link option.",
    transcript: "AI: Friendly reminder that invoice #884 is due on Friday. Shall I send the payment link via SMS?",
    nextAction: "Payment link sent on SMS",
  },
  {
    id: "feedback",
    label: "Feedback",
    goal: "Collect quick post-visit ratings.",
    transcript: "AI: Thanks for visiting AuraClinic today. On a scale of 1 to 5, how was your experience?",
    nextAction: "Rating logged to team dashboard",
  },
  {
    id: "rsvp",
    label: "Event RSVP",
    goal: "Confirm attendance for webinars and exhibitions.",
    transcript: "AI: Calling from CraftExpo 2026 to confirm your pass for Saturday morning.",
    nextAction: "Pass & venue directions sent",
  },
];

export const STICKY_STAGES = [
  {
    time: "00:02 · DISCLOSE",
    title: "Greet, and say it is an AI assistant",
    desc: "Every call opens clearly so the person knows they are speaking with an automated assistant.",
  },
  {
    time: "00:08 · PERMISSION",
    title: "Confirm it is a good time to talk",
    desc: "If they are busy, the agent offers to call back later or end politely.",
  },
  {
    time: "00:14 · QUALIFY",
    title: "Ask the key questions",
    desc: "Capture city, preferred slot, or product interest in natural conversation.",
  },
  {
    time: "00:22 · ANSWER",
    title: "Answer from approved information",
    desc: "Respond to common questions using only your approved FAQ and script.",
  },
  {
    time: "00:28 · HANDOVER",
    title: "Confirm the next step and end politely",
    desc: "Log the summary, trigger a WhatsApp/SMS follow-up, or transfer to your team.",
  },
];

export const BRANCH_REPLIES = [
  {
    reply: "I'm busy",
    outcome: "Polite reschedule",
    aiResponse: "No problem at all. When would be a better time for a quick call, or shall I send a message instead?",
  },
  {
    reply: "Tell me more",
    outcome: "Approved info shared",
    aiResponse: "Sure! Our studio plans start with a 20-minute walkthrough. Would you like me to book a slot for tomorrow?",
  },
  {
    reply: "Talk to a person",
    outcome: "Live human handover",
    aiResponse: "Of course. Let me transfer you to our team now with a summary of our chat.",
  },
  {
    reply: "Don't call me again",
    outcome: "Opted out & logged",
    aiResponse: "Understood. I have marked your number as opted out and you will not receive further calls from us.",
  },
];

export const SETUP_PATH_STEPS = [
  "Define the goal and audience",
  "Write and approve the script",
  "Arrange numbers, declarations and consent records",
  "Test calls with your team",
  "Launch a small batch, review, then scale",
];

export const VOICE_FAQS = [
  {
    q: "Will people know it is AI?",
    a: "The sample script says so at the start of the call.",
  },
  {
    q: "Which languages are supported?",
    a: "[CONFIRM SUPPORTED LANGUAGES]",
  },
  {
    q: "Can it transfer to a person?",
    a: "Yes, handover can be set up for chosen situations.",
  },
  {
    q: "Are calls recorded?",
    a: "[CONFIRM RECORDING, NOTICE AND RETENTION POLICY]",
  },
  {
    q: "Can it connect to our CRM?",
    a: "[LIST SUPPORTED INTEGRATIONS]",
  },
  {
    q: "What does it cost?",
    a: "[ADD PER-MINUTE AND SETUP PRICING]",
  },
];
