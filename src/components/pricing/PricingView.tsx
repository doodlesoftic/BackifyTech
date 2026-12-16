"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ShieldCheck, Layers, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChannelIcon } from "@/components/ChannelIcon";
import { FaqAccordion } from "@/components/FaqAccordion";

const PLANS = [
  {
    name: "Starter",
    badge: "Free Onboarding Support",
    desc: "Perfect for emerging brands scaling their first conversational channels.",
    monthlyPrice: 35,
    annualPrice: 29,
    annualTotal: 348,
    annualSave: 72,
    scopeA: { val: "1", label: "Workspace" },
    scopeB: { val: "10,000", label: "Subscribers" },
    channels: ["WhatsApp", "Instagram", "Facebook"],
    channelNote: "Unified omnichannel inbox across WhatsApp, Instagram, and Facebook.",
    featuresTitle: "INCLUDED IN STARTER",
    features: [
      "0% markup on Meta official fees",
      "No-code drag & drop bot builder",
      "50 chatbot automation flows",
      "Omnichannel inbox (WA, IG, FB)",
      "Built-in CRM & contact sync",
      "Send bulk broadcast campaigns",
      "Automated drip sequences",
    ],
    featured: false,
  },
  {
    name: "Growth",
    badge: "Free Onboarding Support",
    desc: "Everything growing teams need to automate high-volume commerce.",
    monthlyPrice: 99,
    annualPrice: 79,
    annualTotal: 948,
    annualSave: 192,
    scopeA: { val: "5", label: "Workspaces" },
    scopeB: { val: "100,000", label: "Subscribers" },
    channels: ["WhatsApp", "Instagram", "Facebook"],
    channelNote: "One unified inbox for WhatsApp, Instagram, and Facebook.",
    featuresTitle: "EVERYTHING IN STARTER, PLUS",
    features: [
      "High-speed message broadcasting",
      "Unlimited chatbots & flow automation",
      "Appointment & calendar booking system",
      "Custom AI model integration",
      "Developer API access & webhooks",
      "Advanced multi-agent live routing",
      "Automated abandoned cart reminders",
    ],
    featured: true,
  },
  {
    name: "Scale",
    badge: "AI Solution Engineer Support",
    desc: "Built for large teams and custom workflows requiring bespoke SLA & infrastructure.",
    monthlyPrice: 499,
    annualPrice: 399,
    annualTotal: 4788,
    annualSave: 1200,
    scopeA: { val: "Up to 25", label: "Workspaces" },
    scopeB: { val: "Unlimited", label: "Subscribers & Contacts" },
    channels: ["WhatsApp", "Instagram", "Facebook", "RCS", "SMS", "AI Voice Call"],
    channelNote: "Unified omnichannel inbox & AI automation across all 6 channels.",
    featuresTitle: "EVERYTHING IN GROWTH, PLUS",
    features: [
      "Official RCS & bulk SMS gateway integration",
      "AI Voice Call agent with inbound/outbound calling",
      "Custom AI training on company docs",
      "Priority Meta Cloud API escalations",
      "Custom CRM & ERP integrations",
      "Dedicated account manager & SLA",
    ],
    featured: false,
  },
];

const PRICING_FAQ = [
  {
    q: "Is there a free trial?",
    a: "Ask us during your demo what we can set up for evaluation.",
  },
  {
    q: "Can I change plans?",
    a: "Yes, changes are agreed in writing with their effective date.",
  },
  {
    q: "How are Meta, carrier, and call charges handled?",
    a: "Meta, carrier and call charges are extra and itemised separately from our service fee.",
  },
];

export function PricingView() {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EFF8FE] via-white to-[#EEFBF7] pt-10 pb-20 lg:pt-16 lg:pb-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Pricing" }]} />

          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F7A5A] shadow-xs">
              <ShieldCheck className="h-3.5 w-3.5" />
              TRANSPARENT CHANNEL &amp; CARRIER BILLING
            </span>

            <h1 className="mt-5 text-[clamp(36px,5vw,60px)] font-bold leading-[1.08] tracking-tight text-[#0B1B2E]">
              Choose the plan that fits your{" "}
              <span className="brand-gradient-text">growth</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base text-[#4A5A6E] sm:text-lg">
              Connect to official messaging channels with transparent quotes, automated flows, and omnichannel team support.
            </p>

            {/* Billing Toggle */}
            <div className="mt-8 inline-flex items-center rounded-full border border-[#E6ECF2] bg-white p-1.5 shadow-xs">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-colors ${
                  billing === "monthly"
                    ? "bg-[#0B1B2E] text-white"
                    : "text-[#4A5A6E] hover:text-[#0B1B2E]"
                }`}
              >
                Monthly Quote
              </button>
              <button
                type="button"
                onClick={() => setBilling("annual")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-colors ${
                  billing === "annual"
                    ? "bg-[#0B1B2E] text-white"
                    : "text-[#4A5A6E] hover:text-[#0B1B2E]"
                }`}
              >
                <span>Annual Quote</span>
                <span className="rounded-full bg-[#29D7A3] px-2 py-0.5 text-[10px] font-bold text-[#0B1B2E]">
                  Custom terms
                </span>
              </button>
            </div>
          </div>

          {/* 3-Column Plan Cards */}
          <div className="mx-auto mt-14 grid max-w-[1240px] grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-3xl bg-white p-7 sm:p-8 transition-all ${
                  plan.featured
                    ? "border-2 border-[#4FAEF0] shadow-[0_24px_60px_rgba(11,27,46,0.12)] lg:-translate-y-2"
                    : "border border-[#E6ECF2] shadow-sm"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[#0B1B2E] px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-[#29D7A3] shadow-md">
                    <Sparkles className="h-3 w-3" />
                    Most Popular
                  </div>
                )}

                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-2xl font-bold text-[#0B1B2E]">{plan.name}</h2>
                  <span className="rounded-full border border-[#E6ECF2] bg-[#F6F8FA] px-2.5 py-1 text-[10px] font-semibold text-[#4A5A6E]">
                    {plan.badge}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#4A5A6E]">{plan.desc}</p>

                <div className="mt-5">
                  <div className="flex items-baseline gap-1">
                    <span className="tabular-nums text-4xl font-bold text-[#0B1B2E]">
                      ${billing === "annual" ? plan.annualPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-sm text-[#4A5A6E]">/ month</span>
                  </div>
                  <p className="mt-1 text-xs text-[#4A5A6E]">
                    {billing === "annual" ? (
                      <>
                        Billed annually (${plan.annualTotal.toLocaleString()}/yr) &bull;{" "}
                        <span className="font-semibold text-[#0F7A5A]">
                          Save ${plan.annualSave}/yr
                        </span>
                      </>
                    ) : (
                      "Billed monthly"
                    )}
                  </p>
                </div>

                <Link
                  href="/book-a-demo"
                  className={`mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all ${
                    plan.featured
                      ? "bg-[#29D7A3] text-[#0B1B2E] hover:bg-[#22c493]"
                      : "bg-[#0B1B2E] text-white hover:bg-[#162d47]"
                  }`}
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                {/* 2 Scope Boxes */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-3 text-center">
                    <p className="text-sm font-bold text-[#0B1B2E]">{plan.scopeA.val}</p>
                    <p className="text-[11px] text-[#4A5A6E]">{plan.scopeA.label}</p>
                  </div>
                  <div className="rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-3 text-center">
                    <p className="text-sm font-bold text-[#0B1B2E]">{plan.scopeB.val}</p>
                    <p className="text-[11px] text-[#4A5A6E]">{plan.scopeB.label}</p>
                  </div>
                </div>

                {/* Channels */}
                <div className="mt-6 border-t border-[#E6ECF2] pt-5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#4A5A6E]">
                    Channels
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {plan.channels.map((ch) => (
                      <span
                        key={ch}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E6ECF2] bg-[#F6F8FA] px-2.5 py-1 text-[11px] font-semibold text-[#0B1B2E]"
                      >
                        <ChannelIcon channel={ch} className="h-3.5 w-3.5" />
                        <span>{ch}</span>
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-[#4A5A6E]">{plan.channelNote}</p>
                </div>

                {/* Features */}
                <div className="mt-6 border-t border-[#E6ECF2] pt-5 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#0F7A5A]">
                    {plan.featuresTitle}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-[#0B1B2E]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F7A5A]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 lg:py-24 border-t border-[#E6ECF2]">
        <div className="mx-auto max-w-[840px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold text-[#0B1B2E] sm:text-3xl">
            Pricing FAQ
          </h2>
          <FaqAccordion items={PRICING_FAQ} />
        </div>
      </section>
    </>
  );
}
