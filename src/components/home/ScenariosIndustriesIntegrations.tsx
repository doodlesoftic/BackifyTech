"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Store, FileSpreadsheet, Users, Calendar, QrCode, Building2, Utensils, Stethoscope, Scissors, CalendarDays, Briefcase, ExternalLink } from "lucide-react";
import { HOME_CONTENT } from "@/data/home";
import { FaqAccordion } from "@/components/FaqAccordion";

export function ScenariosSection() {
  const { scenarios } = HOME_CONTENT;

  return (
    <section className="bg-[#F6F8FA] py-16 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold text-[#0F7A5A]">
            {scenarios.number}
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-tight text-[#0B1B2E]">
            {scenarios.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {scenarios.items.map((item, idx) => {
            const isAccent = idx === 1;
            return (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-2xl border p-4 transition-all duration-200 ${
                  isAccent
                    ? "border-[#0F7A5A]/30 bg-gradient-to-br from-[#0B1B2E] via-[#0F3B3E] to-[#0F7A5A] text-white shadow-[0_12px_32px_rgba(11,27,46,0.14)]"
                    : "card-surface"
                }`}
              >
                {isAccent && (
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(#29D7A3 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                    }}
                  />
                )}

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E6ECF2]/40 bg-white">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                  {item.id === "expo" && (
                    <div className="absolute right-[19%] top-[44%] flex h-14 w-14 items-center justify-center rounded-lg border border-[#E6ECF2] bg-white/95 shadow-sm">
                      <QrCode className="h-10 w-10 text-[#0B1B2E]" />
                    </div>
                  )}
                  {/* Chat overlay */}
                  <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#E6ECF2] bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between text-[10px] text-[#4A5A6E] mb-0.5">
                      <span className="font-semibold text-[#0F7A5A]">BackifyTech Flow</span>
                      <span>Sample data</span>
                    </div>
                    <p className="text-xs font-medium text-[#0B1B2E]">
                      {item.chatBubble}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-5">
                  <h3
                    className={`text-lg font-bold ${
                      isAccent ? "text-white" : "text-[#0B1B2E]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isAccent ? "text-white/85" : "text-[#4A5A6E]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const INDUSTRY_CARDS = [
  {
    name: "Ecommerce",
    href: "/industries/ecommerce",
    icon: Store,
    desc: "Recover abandoned carts, share order updates and bring buyers back.",
    points: ["Cart reminders", "Order tracking", "COD to prepaid"],
    chat: {
      brand: "VerveCart",
      initials: "VC",
      tag: "Cart Reminder",
      title: "Linen Kurta Set",
      subtitle: "Size M • Ready to ship",
      greeting: "Hey Aarav,",
      body: "Your items are still reserved. Tap below to finish checkout or ask our team about sizing.",
      cta: "Complete Checkout",
    },
  },
  {
    name: "Restaurants & Cafes",
    href: "/industries/restaurants",
    icon: Utensils,
    desc: "Take table requests, share menus and invite regulars back.",
    points: ["Table bookings", "Menu on request", "Quiet-day offers"],
    chat: {
      brand: "BistroNine",
      initials: "BN",
      tag: "Table Booking",
      title: "Table for 2 • 8:00 PM",
      subtitle: "Indoor seating • Tomorrow",
      greeting: "Hi Meera,",
      body: "Your table request is ready! Tap below to confirm your reservation or view today's specials.",
      cta: "Confirm Table",
    },
  },
  {
    name: "Healthcare",
    href: "/industries/healthcare",
    icon: Stethoscope,
    desc: "Manage appointment requests, reminders and patient follow-ups.",
    points: ["Slot rescheduling", "Visit reminders", "Consent-first"],
    chat: {
      brand: "AuraClinic",
      initials: "AC",
      tag: "Visit Reminder",
      title: "Dr. Mehta • 10:30 AM",
      subtitle: "Thursday • Room 4",
      greeting: "Hello Rohan,",
      body: "Reminder for your upcoming clinic visit. Need to pick another time? Tap below without calling.",
      cta: "Reschedule Slot",
    },
  },
  {
    name: "Salons & Spas",
    href: "/industries/salons-spas",
    icon: Scissors,
    desc: "Let clients request slots, get reminders and hear about packages.",
    points: ["Slot requests", "Aftercare tips", "Rebooking nudge"],
    chat: {
      brand: "ZenithSpa",
      initials: "ZS",
      tag: "Slot Request",
      title: "Hair Spa • Sat 4:00 PM",
      subtitle: "Stylist: Riya • 45 mins",
      greeting: "Hi Ananya,",
      body: "Your Saturday slot is held for 15 minutes. Tap below to lock it in.",
      cta: "Confirm Booking",
    },
  },
  {
    name: "Events & Exhibitions",
    href: "/industries/events-exhibitions",
    icon: CalendarDays,
    desc: "Capture stall visitors with QR codes and follow up after the event.",
    points: ["QR lead capture", "Brochure in chat", "Post-event call"],
    chat: {
      brand: "CraftExpo",
      initials: "CE",
      tag: "Stall Follow-up",
      title: "2026 Product Catalogue",
      subtitle: "PDF Brochure • 2.4 MB",
      greeting: "Thanks for visiting!",
      body: "Here is the catalogue you scanned at Stall B12. Want to book a quick call next week?",
      cta: "Download Brochure",
    },
  },
  {
    name: "Agencies",
    href: "/industries/agencies",
    icon: Briefcase,
    desc: "Offer WhatsApp, chatbot and automation projects under your brand.",
    points: ["White-label delivery", "Chatbot builds", "CRM integrations"],
    chat: {
      brand: "PulseDigital",
      initials: "PD",
      tag: "Client Handover",
      title: "New Lead Qualified",
      subtitle: "Client: NovaRetail",
      greeting: "Team update,",
      body: "30+ enquiries captured from today's Click-to-WhatsApp campaign. View details in the inbox.",
      cta: "Open Shared Inbox",
    },
  },
];

export function IndustriesSection() {
  const { industries } = HOME_CONTENT;
  const [activeIdx, setActiveIdx] = React.useState(0);

  React.useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % INDUSTRY_CARDS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const activeInd = INDUSTRY_CARDS[activeIdx];
  const ActiveIcon = activeInd.icon;

  return (
    <section className="bg-white py-16 lg:py-28 text-[#0B1B2E]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div>
          <span className="text-sm font-bold text-[#0F7A5A]">
            {industries.number} INDUSTRIES
          </span>
          <h2 className="mt-2 max-w-2xl text-[clamp(30px,4vw,46px)] font-bold leading-tight tracking-tight text-[#0B1B2E]">
            Journeys shaped around how your customers buy
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Crisp White-Stage Phone Mockup with Dynamic Industry Templates */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6">
            <div className="w-full max-w-[330px] overflow-hidden rounded-[36px] border-[6px] border-[#0B1B2E] bg-[#ECE5DD] shadow-[0_24px_60px_rgba(11,27,46,0.16)]">
              {/* Phone Notch */}
              <div className="flex justify-center bg-[#075E54] pt-2">
                <div className="h-3.5 w-20 rounded-full bg-[#0B1B2E]" />
              </div>

              {/* WhatsApp Header */}
              <div className="flex items-center justify-between bg-[#075E54] px-4 py-3 text-white">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#29D7A3] text-xs font-bold text-[#0B1B2E]">
                    {activeInd.chat.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold flex items-center gap-1">
                      {activeInd.chat.brand}{" "}
                      <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#29D7A3]" />
                    </p>
                    <p className="text-[10px] text-white/80">Online</p>
                  </div>
                </div>
                <span className="rounded bg-white/15 px-2 py-0.5 text-[9px] font-medium">
                  Sample data
                </span>
              </div>

              {/* Chat Body */}
              <div className="min-h-[300px] p-4 flex flex-col justify-between space-y-3">
                <div className="overflow-hidden rounded-2xl bg-white shadow-sm border border-[#E6ECF2]">
                  <div className="flex h-24 items-center justify-between bg-gradient-to-r from-[#EEFBF7] to-[#EFF8FE] px-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#0F7A5A]">
                        {activeInd.chat.tag}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#0B1B2E]">
                        {activeInd.chat.title}
                      </p>
                      <p className="text-xs text-[#4A5A6E]">
                        {activeInd.chat.subtitle}
                      </p>
                    </div>
                    <ActiveIcon className="h-9 w-9 text-[#0F7A5A]/80 shrink-0" />
                  </div>
                  <div className="p-3.5 text-xs text-[#0B1B2E] space-y-1.5">
                    <p className="font-semibold">{activeInd.chat.greeting}</p>
                    <p className="text-[#4A5A6E] leading-relaxed">
                      {activeInd.chat.body}
                    </p>
                  </div>
                  <div className="border-t border-[#E6ECF2] px-3 py-2.5 text-center">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B6FB5]">
                      <ExternalLink className="h-3.5 w-3.5" />
                      {activeInd.chat.cta}
                    </span>
                  </div>
                </div>

                {/* Bottom Input Bar */}
                <div className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[11px] text-[#4A5A6E] shadow-xs">
                  <span>Type a message...</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Columns: 6 Industry Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {INDUSTRY_CARDS.map((ind, idx) => {
              const Icon = ind.icon;
              const isActive = idx === activeIdx;
              return (
                <Link
                  key={ind.name}
                  href={ind.href}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                    isActive
                      ? "border-[#29D7A3] bg-[#EEFBF7]/50 shadow-[0_12px_32px_rgba(11,27,46,0.06)]"
                      : "border-[#E6ECF2] bg-white hover:border-[#29D7A3]"
                  }`}
                >
                  <div>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? "border-[#29D7A3] bg-[#29D7A3] text-[#0B1B2E]"
                          : "border-[#E6ECF2] bg-[#F6F8FA] text-[#0F7A5A]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0B1B2E]">
                      {ind.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4A5A6E]">
                      {ind.desc}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-1.5 border-t border-[#E6ECF2] pt-4 text-xs text-[#4A5A6E]">
                    {ind.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <span className="text-[#0F7A5A] font-bold">+</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E6ECF2] pt-8 sm:flex-row sm:items-center">
          <p className="max-w-md text-sm text-[#4A5A6E]">
            BackifyTech powers consent-first messaging journeys across retail, clinics, hospitality, events and agencies.
          </p>
          <Link
            href="/industries"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#29D7A3] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0B1B2E] transition-colors hover:bg-[#22c493]"
          >
            <span>Learn more about our industries</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const INTEGRATION_NODES = [
  {
    name: "Online Store",
    examples: "Shopify & WooCommerce",
    icon: Store,
    color: "text-[#29D7A3]",
  },
  {
    name: "Spreadsheet",
    examples: "Google Sheets & CSV",
    icon: FileSpreadsheet,
    color: "text-[#4FAEF0]",
  },
  {
    name: "CRM",
    examples: "HubSpot, Zoho & Leads",
    icon: Users,
    color: "text-[#29D7A3]",
  },
  {
    name: "Booking System",
    examples: "Calendars & Clinic Desks",
    icon: Calendar,
    color: "text-[#4FAEF0]",
  },
];

export function IntegrationsSection() {
  const { integrations } = HOME_CONTENT;

  return (
    <section className="relative overflow-hidden bg-[#0B1B2E] py-16 lg:py-28 text-white">
      <div
        className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #29D7A3 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-sm font-bold text-[#29D7A3]">
              {integrations.number} INTEGRATIONS
            </span>
            <h2 className="mt-2 text-[clamp(30px,4vw,46px)] font-bold leading-tight tracking-tight text-white">
              {integrations.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {integrations.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-slate-300">
              <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
                Two-way order &amp; lead sync
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
                Confirmed during your demo
              </span>
            </div>
            <div className="mt-8">
              <Link
                href="/book-a-demo"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#29D7A3] px-6 py-3 text-sm font-semibold text-[#0B1B2E] transition-colors hover:bg-[#22c493]"
              >
                <span>Ask about your stack</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-10 backdrop-blur-md">
              <div className="flex flex-col items-center justify-center gap-8">
                {/* Center Hub */}
                <div className="relative flex items-center gap-2.5 rounded-full border border-[#29D7A3]/60 bg-[#29D7A3]/15 px-6 py-3 text-sm font-bold text-white shadow-[0_0_30px_rgba(41,215,163,0.2)]">
                  <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#29D7A3]" />
                  <span>BackifyTech Hub</span>
                </div>

                {/* 4 Animated Integration Nodes */}
                <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {INTEGRATION_NODES.map((node, idx) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.name}
                        className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#29D7A3]/60 hover:bg-white/10"
                      >
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#0B1B2E] ${node.color} ${
                            idx % 2 === 0 ? "animate-float-slow" : "animate-float-delayed"
                          }`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="mt-3.5 text-sm font-bold text-white">
                          {node.name}
                        </span>
                        <span className="mt-1 text-[11px] text-slate-300">
                          {node.examples}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const EXTENDED_HOME_FAQS = [
  ...HOME_CONTENT.faq.items,
  {
    q: "How fast can we launch our first WhatsApp or Instagram flow?",
    a: "Most teams go live within a few days once business verification and message templates are approved. We handle the flow setup and testing with you.",
  },
  {
    q: "Can we connect BackifyTech to Shopify, WooCommerce, or Google Sheets?",
    a: "Yes. We plan integrations with your online store, spreadsheet, CRM, or booking system and confirm the exact setup during your demo.",
  },
  {
    q: "What happens if a customer replies outside business hours?",
    a: "Automated flows answer common questions, capture booking or order details, and queue the conversation in your shared inbox for your team.",
  },
];

export function HomeFaqSection() {
  const { faq } = HOME_CONTENT;
  return (
    <section className="bg-white py-16 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
              {faq.number} FAQ &mdash; Clear Answers
            </span>
            <h2 className="mt-2 text-[clamp(30px,4vw,46px)] font-bold leading-tight tracking-tight text-[#0B1B2E]">
              Questions deserve clear answers.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#4A5A6E]">
            Everything you need to know about channels, consent, human handover, and pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Transparent Flow Diagram (no background) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[440px]">
              <Image
                src="/images/home/faq-flow.png"
                alt="Automated WhatsApp shopping, rating, and support journey flow"
                width={440}
                height={660}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          {/* Right: 7 Numbered FAQ Cards */}
          <div className="lg:col-span-7">
            <FaqAccordion items={EXTENDED_HOME_FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
