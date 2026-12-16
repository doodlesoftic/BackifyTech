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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {scenarios.items.map((item, idx) => {
            const isAccent = idx === 1;
            return (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-200 ${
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
  },
  {
    name: "Restaurants & Cafes",
    href: "/industries/restaurants",
    icon: Utensils,
    desc: "Take table requests, share menus and invite regulars back.",
    points: ["Table bookings", "Menu on request", "Quiet-day offers"],
  },
  {
    name: "Healthcare",
    href: "/industries/healthcare",
    icon: Stethoscope,
    desc: "Manage appointment requests, reminders and patient follow-ups.",
    points: ["Slot rescheduling", "Visit reminders", "Consent-first"],
  },
  {
    name: "Salons & Spas",
    href: "/industries/salons-spas",
    icon: Scissors,
    desc: "Let clients request slots, get reminders and hear about packages.",
    points: ["Slot requests", "Aftercare tips", "Rebooking nudge"],
  },
  {
    name: "Events & Exhibitions",
    href: "/industries/events-exhibitions",
    icon: CalendarDays,
    desc: "Capture stall visitors with QR codes and follow up after the event.",
    points: ["QR lead capture", "Brochure in chat", "Post-event call"],
  },
  {
    name: "Agencies",
    href: "/industries/agencies",
    icon: Briefcase,
    desc: "Offer WhatsApp, chatbot and automation projects under your brand.",
    points: ["White-label delivery", "Chatbot builds", "CRM integrations"],
  },
];

export function IndustriesSection() {
  const { industries } = HOME_CONTENT;

  return (
    <section className="bg-[#0B1B2E] py-16 lg:py-28 text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div>
          <span className="text-sm font-bold text-[#29D7A3]">
            {industries.number} INDUSTRIES
          </span>
          <h2 className="mt-2 max-w-2xl text-[clamp(30px,4vw,46px)] font-bold leading-tight tracking-tight text-white">
            Journeys shaped around how your customers buy
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Live E-Commerce WhatsApp Chat UI (Image 2 style) */}
          <div className="lg:col-span-4 flex flex-col justify-center rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-[28px] border-4 border-slate-700 bg-[#ECE5DD] shadow-2xl">
              {/* Phone Top Bar */}
              <div className="flex items-center justify-between bg-[#075E54] px-4 py-3 text-white">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#29D7A3] text-xs font-bold text-[#0B1B2E]">
                    VC
                  </div>
                  <div>
                    <p className="text-xs font-bold flex items-center gap-1">
                      VerveCart <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#29D7A3]" />
                    </p>
                    <p className="text-[10px] text-white/80">Online</p>
                  </div>
                </div>
                <span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] font-medium">
                  Sample data
                </span>
              </div>

              {/* Chat Body */}
              <div className="p-3.5 space-y-2.5">
                <div className="overflow-hidden rounded-xl bg-white shadow-sm">
                  <div className="flex h-24 items-center justify-between bg-gradient-to-r from-[#EEFBF7] to-[#EFF8FE] px-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#0F7A5A]">
                        Cart Reminder
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#0B1B2E]">
                        Linen Kurta Set
                      </p>
                      <p className="text-xs text-[#4A5A6E]">Size M &bull; Ready to ship</p>
                    </div>
                    <Store className="h-9 w-9 text-[#0F7A5A]/70" />
                  </div>
                  <div className="p-3 text-xs text-[#0B1B2E] space-y-1.5">
                    <p className="font-semibold">Hey Aarav,</p>
                    <p className="text-[#4A5A6E] leading-relaxed">
                      Your items are still reserved. Tap below to finish checkout or ask our team about sizing.
                    </p>
                  </div>
                  <div className="border-t border-[#E6ECF2] px-3 py-2.5 text-center">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B6FB5]">
                      <ExternalLink className="h-3.5 w-3.5" />
                      Complete Checkout
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Columns: 6 Industry Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {INDUSTRY_CARDS.map((ind) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={ind.name}
                  href={ind.href}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5 transition-all hover:border-[#29D7A3] hover:bg-white/[0.08]"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#29D7A3]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">
                      {ind.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {ind.desc}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-xs text-slate-300">
                    {ind.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <span className="text-[#29D7A3] font-bold">+</span>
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
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-md text-sm text-slate-300">
            BackifyTech powers consent-first messaging journeys across retail, clinics, hospitality, events and agencies.
          </p>
          <Link
            href="/industries"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#29D7A3] to-[#4FAEF0] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0B1B2E] transition-opacity hover:opacity-90"
          >
            <span>Learn more about our industries</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function IntegrationsSection() {
  const { integrations } = HOME_CONTENT;
  const icons = [Store, FileSpreadsheet, Users, Calendar];

  return (
    <section className="bg-[#F6F8FA] py-16 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-sm font-bold text-[#0F7A5A]">
              {integrations.number}
            </span>
            <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-tight text-[#0B1B2E]">
              {integrations.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
              {integrations.body}
            </p>
            <div className="mt-6">
              <Link
                href="/book-a-demo"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E6ECF2] bg-white px-6 py-2.5 text-sm font-semibold text-[#0B1B2E] transition-colors hover:bg-[#EEFBF7]"
              >
                Ask about your stack
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="card-surface relative overflow-hidden p-6 sm:p-10">
              <div className="flex flex-col items-center justify-center gap-6">
                <div className="rounded-full border border-[#29D7A3] bg-[#EEFBF7] px-5 py-2.5 text-sm font-bold text-[#0B1B2E] shadow-xs">
                  BackifyTech Hub
                </div>

                <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
                  {integrations.nodes.map((node, idx) => {
                    const Icon = icons[idx];
                    return (
                      <div
                        key={node}
                        className="flex flex-col items-center rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-4 text-center"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-[#E6ECF2] text-[#1B6FB5]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="mt-2.5 text-xs font-semibold text-[#0B1B2E]">
                          {node}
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
