"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Bot,
  Inbox,
  BarChart3,
  Download,
  ExternalLink,
  Target,
  MousePointerClick,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChannelIcon } from "@/components/ChannelIcon";
import { FaqAccordion } from "@/components/FaqAccordion";

type FilterTab = "All" | "Get Leads" | "Sell" | "Support";

const TOP_AUTOMATIONS: {
  id: number;
  title: string;
  triggerAction: string;
  benefit: string;
  tab: Exclude<FilterTab, "All">;
  badge?: string;
}[] = [
  {
    id: 1,
    title: "Comment to Messenger",
    triggerAction: "Keyword comment -> private reply",
    benefit: "Reply privately to Page post comments while interest is fresh.",
    tab: "Get Leads",
    badge: "Most popular",
  },
  {
    id: 2,
    title: "Ad lead qualifier",
    triggerAction: "Ad message -> questions and routing",
    benefit: "Qualify Click-to-Messenger ad leads before handing over.",
    tab: "Get Leads",
    badge: "Top pick",
  },
  {
    id: 3,
    title: "Welcome menu",
    triggerAction: "New chat -> Get Started and quick options",
    benefit: "Give visitors clear tap-to-choose options right away.",
    tab: "Support",
  },
  {
    id: 4,
    title: "FAQ replies",
    triggerAction: "Common question -> instant answer",
    benefit: "Answer pricing, timings, and location questions 24/7.",
    tab: "Support",
  },
  {
    id: 5,
    title: "Product finder",
    triggerAction: "Choose category -> product links",
    benefit: "Guide shoppers to the right item on your website.",
    tab: "Sell",
  },
  {
    id: 6,
    title: "Appointment request",
    triggerAction: '"Book" -> collect date and time',
    benefit: "Capture preferred visit slots without phone tag.",
    tab: "Sell",
  },
  {
    id: 7,
    title: "Link and QR entry",
    triggerAction: "m.me link or QR scan -> tailored flow",
    benefit: "Start specific Messenger flows from flyers or web buttons.",
    tab: "Get Leads",
  },
  {
    id: 8,
    title: "Human handover",
    triggerAction: '"Talk to a person" -> assign to agent',
    benefit: "Route complex questions to your team with full history.",
    tab: "Support",
  },
];

const FB_TOOLKIT_TABS = [
  {
    id: "comment",
    label: "Comment automation",
    desc: "Send a private Messenger reply when someone comments a keyword on your Page post.",
    icon: MessageCircle,
    previewTitle: "Page Post Keyword: PRICE",
    previewBody: "Sent product details and store link via Messenger.",
    previewCta: "View offer",
    stats: [
      { label: "Comments", value: "940" },
      { label: "Replies", value: "915" },
      { label: "Clicks", value: "380" },
    ],
  },
  {
    id: "chatbot",
    label: "Chatbot flows",
    desc: "Ask 2 or 3 qualifying questions and recommend the right product or slot.",
    icon: Bot,
    previewTitle: "Qualification Flow",
    previewBody: "Collected city, budget, and preferred callback time.",
    previewCta: "Open lead",
    stats: [
      { label: "Started", value: "780" },
      { label: "Completed", value: "640" },
      { label: "Qualified", value: "290" },
    ],
  },
  {
    id: "ads",
    label: "Ad lead capture",
    desc: "Connect Click-to-Messenger ads to instant greeting and qualification flows.",
    icon: Target,
    previewTitle: "Click-to-Messenger Ad",
    previewBody: "Ad tap -> 3 quick questions -> routed to Sales.",
    previewCta: "View ad flow",
    stats: [
      { label: "Ad taps", value: "1,620" },
      { label: "Chats", value: "1,140" },
      { label: "Leads", value: "430" },
    ],
  },
  {
    id: "inbox",
    label: "Team inbox",
    desc: "Assign Page chats to Sales or Support without sharing your Facebook login.",
    icon: Inbox,
    previewTitle: "Shared Inbox • 3 agents online",
    previewBody: "Assigned to Neha (Sales) • Full history preserved.",
    previewCta: "Reply now",
    stats: [
      { label: "Open", value: "22" },
      { label: "Assigned", value: "20" },
      { label: "Resolved", value: "265" },
    ],
  },
  {
    id: "crm",
    label: "Lead CRM and export",
    desc: "Tag every qualified lead and export to your spreadsheet or CRM.",
    icon: Download,
    previewTitle: "Lead Export • Ready",
    previewBody: "430 qualified Messenger leads synced to Google Sheets.",
    previewCta: "Export CSV",
    stats: [
      { label: "Contacts", value: "1,420" },
      { label: "Tagged", value: "1,290" },
      { label: "Synced", value: "100%" },
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    desc: "See which Page posts and ads start the most qualified conversations.",
    icon: BarChart3,
    previewTitle: "Top Entry: Click-to-Messenger",
    previewBody: "54% of qualified leads this week came from ad-to-chat.",
    previewCta: "View report",
    stats: [
      { label: "Chats", value: "1,980" },
      { label: "Qualified", value: "720" },
      { label: "Booked", value: "215" },
    ],
  },
];

const FB_FAQS = [
  {
    q: "Does it work on my personal profile?",
    a: "No. It works with a Facebook Page.",
  },
  {
    q: "Can I broadcast offers to everyone who messaged me?",
    a: "Not freely. Promotions are allowed within the messaging window. Outside it, Meta limits you to specific paid or opt-in options, which vary by country.",
  },
  {
    q: "How long can I reply?",
    a: "Usually 24 hours after the person's last action. Chats started from a Click-to-Messenger ad may allow up to 7 days.",
  },
  {
    q: "Can I message someone who commented?",
    a: "You can send one private reply within 7 days. The chat continues if they respond.",
  },
  {
    q: "Is it official?",
    a: "Yes, it uses Meta's Messenger Platform and never asks for your password.",
  },
  {
    q: "Do I need a developer?",
    a: "No. We handle setup.",
  },
  {
    q: "How is it billed?",
    a: "[ADD PRICING DETAILS]",
  },
];

export function FacebookMessengerView() {
  const [filter, setFilter] = useState<FilterTab>("All");
  const [simEntry, setSimEntry] = useState<"Comment" | "Ad" | "QR code">("Ad");
  const [simGoal, setSimGoal] = useState<"lead" | "visit">("lead");
  const [activeTab, setActiveTab] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || paused) return;

    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % FB_TOOLKIT_TABS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const filteredAutomations =
    filter === "All"
      ? TOP_AUTOMATIONS
      : TOP_AUTOMATIONS.filter((a) => a.tab === filter);

  const currentTab = FB_TOOLKIT_TABS[activeTab];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FB_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* S2. HERO (White) */}
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Facebook Messenger" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-[#EFF8FE] px-3.5 py-1.5 text-xs font-semibold text-[#1B6FB5]">
                <ChannelIcon channel="facebook" className="h-4 w-4" />
                <span>FACEBOOK MESSENGER AUTOMATION</span>
              </div>

              <h1 className="mt-5 text-[clamp(36px,4.8vw,58px)] font-bold leading-[1.08] tracking-tight text-[#0B1B2E]">
                Your Facebook Page, <span className="brand-gradient-text">replying and selling</span> while you&apos;re busy.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                Answer comments, ad enquiries and Messenger chats in seconds, capture the lead and pass it to your team.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/book-a-demo"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] transition-all hover:bg-[#22c493]"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#E6ECF2] bg-white px-6 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#F6F8FA]"
                >
                  See plans
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-5 text-xs font-medium text-[#4A5A6E]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  Official Meta API
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  No password sharing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  No coding required
                </span>
              </div>
            </div>

            {/* Right: Dark Visual Card with Messenger Phone + Shop Owner Photo + Floating Chips */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[540px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1B2E] via-[#0F2942] to-[#0B1B2E] p-6 sm:p-8 shadow-[0_24px_60px_rgba(11,27,46,0.2)]">
                <div
                  className="pointer-events-none absolute -top-16 -left-16 h-64 w-64 rounded-full opacity-35 blur-3xl"
                  style={{ background: "radial-gradient(circle, #29D7A3 0%, transparent 70%)" }}
                />
                <div
                  className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full opacity-30 blur-3xl"
                  style={{ background: "radial-gradient(circle, #4FAEF0 0%, transparent 70%)" }}
                />

                <div className="relative flex flex-col sm:block sm:min-h-[460px]">
                  <div className="hidden sm:block absolute right-0 top-6 w-[60%] aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 shadow-xl">
                    <Image
                      src="/images/home/hero.webp"
                      alt="Indian shop owner checking a phone at the counter"
                      fill
                      sizes="340px"
                      className="object-cover"
                    />
                  </div>

                  <div className="animate-float-slow relative sm:absolute sm:left-24 sm:top-0 z-30 mb-4 sm:mb-0 rounded-xl border border-white/20 bg-[#0B1B2E]/90 px-3.5 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md">
                    <span className="text-[#4FAEF0]">New enquiry:</span> &ldquo;PRICE&rdquo;{" "}
                    <span className="text-[9px] text-slate-400 ml-1">Sample data</span>
                  </div>

                  <div className="relative z-20 mx-auto sm:mx-0 sm:mt-8 w-full max-w-[285px] overflow-hidden rounded-[34px] border-[5px] border-[#0B1B2E] bg-white text-[#0B1B2E] shadow-2xl">
                    <div className="flex items-center justify-between bg-[#0084FF] px-4 pt-2 pb-1 text-[10px] font-semibold text-white">
                      <span>9:41</span>
                      <div className="h-3 w-14 rounded-full bg-[#0B1B2E]" />
                      <span>5G</span>
                    </div>

                    <div className="flex items-center justify-between border-b border-[#E6ECF2] bg-[#0084FF] px-3.5 py-2.5 text-white">
                      <div className="flex items-center gap-2">
                        <ChannelIcon channel="facebook" className="h-5 w-5" />
                        <span className="text-[11px] font-bold">BackifyTech Page</span>
                      </div>
                      <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded">Sample data</span>
                    </div>

                    <div className="p-3 space-y-2.5 text-[11px]">
                      <div className="rounded-xl bg-[#F6F8FA] p-2.5">
                        <p className="text-[10px] font-bold text-[#0084FF]">Page Post Comment</p>
                        <p className="mt-1">
                          <span className="font-bold">Rohan K:</span> PRICE please!
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#0084FF]/30 bg-[#EFF8FE] p-2.5">
                        <p className="text-[10px] font-bold text-[#1B6FB5]">Messenger Reply</p>
                        <p className="mt-1 text-[#0B1B2E]">
                          Hi Rohan! Here is the offer and quick details you asked for.
                        </p>
                        <div className="mt-2 rounded-lg bg-[#0084FF] px-2.5 py-1.5 text-center font-semibold text-white">
                          View offer
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="animate-float-delayed hidden sm:block absolute right-0 top-52 z-30 rounded-xl border border-white/20 bg-[#0B1B2E]/90 px-3.5 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md">
                    Reply sent <span className="text-[#29D7A3]">in 2s</span>
                  </div>

                  <div className="animate-float-slow hidden sm:block absolute right-2 bottom-2 z-30 rounded-xl border border-white/20 bg-[#0B1B2E]/90 px-3.5 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md">
                    Lead assigned <span className="text-[9px] font-normal text-slate-400">Sample data</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* S3. PROOF STRIP (4 columns) */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6 lg:grid-cols-4">
            {[
              { title: "Official API", sub: "Built on Meta's platform" },
              { title: "1 inbox", sub: "Every Page chat together" },
              { title: "24x7", sub: "Instant first reply" },
              { title: "No coding", sub: "We set up your flows" },
            ].map((stat) => (
              <div key={stat.title} className="text-center">
                <p className="text-xl font-bold text-[#0B1B2E] sm:text-2xl">{stat.title}</p>
                <p className="mt-1 text-xs text-[#4A5A6E]">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S4. AD TO CHAT (Dark) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#29D7A3]">
              Ad to Chat
            </span>
            <h2 className="mt-4 text-[clamp(30px,4vw,44px)] font-bold leading-tight">
              One tap on your ad. <span className="text-[#29D7A3]">A conversation starts.</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl bg-white p-6 text-[#0B1B2E] shadow-xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  {["Facebook ad", 'Tap "Send message"', "Qualifying questions", "Lead saved", "Agent assigned"].map(
                    (s, i) => (
                      <React.Fragment key={s}>
                        <span className="rounded-lg bg-[#EFF8FE] px-2.5 py-1 text-[#1B6FB5]">
                          {s}
                        </span>
                        {i < 4 && <span className="text-[#4A5A6E]">&rarr;</span>}
                      </React.Fragment>
                    )
                  )}
                </div>
              </div>

              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Ask budget, city or product interest</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Route hot leads to Sales</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Export leads to your spreadsheet or CRM</span>
                </li>
              </ul>

              <p className="text-xs text-slate-400">
                Ad spend is billed by Meta separately.
              </p>
            </div>

            {/* Right: 3 tilted phones on desktop, 1 on mobile */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="flex items-center justify-center gap-3">
                <div className="hidden sm:block w-[160px] -rotate-6 rounded-2xl border-4 border-white/20 bg-white p-3 text-[#0B1B2E] shadow-xl">
                  <p className="text-[10px] font-bold text-[#0084FF]">Facebook Ad</p>
                  <p className="mt-2 text-[10px] text-[#4A5A6E]">Tap &ldquo;Send message&rdquo;</p>
                </div>
                <div className="w-[210px] sm:w-[180px] z-10 -translate-y-2 rounded-2xl border-4 border-[#29D7A3] bg-white p-3.5 text-[#0B1B2E] shadow-2xl">
                  <p className="text-[10px] font-bold text-[#0F7A5A]">Quick Questions</p>
                  <p className="mt-2 text-[11px] font-medium">Which city are you in?</p>
                  <div className="mt-2 rounded bg-[#EFF8FE] p-1.5 text-center text-[10px] font-bold text-[#1B6FB5]">
                    Mumbai &bull; Delhi &bull; Pune
                  </div>
                </div>
                <div className="hidden sm:block w-[160px] rotate-6 rounded-2xl border-4 border-white/20 bg-white p-3 text-[#0B1B2E] shadow-xl">
                  <p className="text-[10px] font-bold text-[#0F7A5A]">Confirmed</p>
                  <p className="mt-2 text-[10px] text-[#4A5A6E]">Assigned to Sales team</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S5. TOP MESSENGER AUTOMATIONS (White) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#EEFBF7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0F7A5A]">
                Top Automations
              </span>
              <h2 className="mt-3 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
                The automations <span className="brand-gradient-text">busy Pages</span> switch on first.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "Get Leads", "Sell", "Support"] as FilterTab[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilter(t)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    filter === t
                      ? "bg-[#29D7A3] text-[#0B1B2E]"
                      : "border border-[#E6ECF2] bg-white text-[#4A5A6E] hover:bg-[#F6F8FA]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredAutomations.map((item) => (
              <div
                key={item.id}
                className="card-surface flex flex-col justify-between p-5 transition-all hover:border-[#29D7A3]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF8FE] text-[#0084FF]">
                      <ChannelIcon channel="facebook" className="h-4 w-4" />
                    </div>
                    {item.badge && (
                      <span className="rounded-full bg-[#EEFBF7] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F7A5A]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0B1B2E]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5A6E]">{item.benefit}</p>
                </div>
                <div className="mt-4 border-t border-[#E6ECF2] pt-3 text-[11px] font-semibold text-[#1B6FB5]">
                  {item.triggerAction}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S6. FLOW SIMULATOR (White section, dark panel) */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
              Pick an entry point. <span className="brand-gradient-text">Watch the flow.</span>
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-[1100px] rounded-3xl bg-[#0B1B2E] p-6 sm:p-10 text-white shadow-2xl">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Entry point
                  </p>
                  <div className="flex gap-2">
                    {(["Comment", "Ad", "QR code"] as const).map((entry) => (
                      <button
                        key={entry}
                        type="button"
                        onClick={() => setSimEntry(entry)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                          simEntry === entry
                            ? "bg-[#29D7A3] text-[#0B1B2E]"
                            : "bg-white/10 text-white hover:bg-white/15"
                        }`}
                      >
                        {entry}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Goal
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSimGoal("lead")}
                      className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                        simGoal === "lead"
                          ? "bg-[#4FAEF0] text-[#0B1B2E]"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      Get lead
                    </button>
                    <button
                      type="button"
                      onClick={() => setSimGoal("visit")}
                      className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                        simGoal === "visit"
                          ? "bg-[#4FAEF0] text-[#0B1B2E]"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      Book visit
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2">
                  {[
                    { label: "Chats", val: "1,420" },
                    { label: "Qualified", val: "680" },
                    { label: "Leads", val: "430" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl bg-white/5 p-3 text-center border border-white/10">
                      <p className="text-[10px] text-slate-400">{s.label}</p>
                      <p className="text-base font-bold text-white">{s.val}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400">Sample data</p>
              </div>

              <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="w-full max-w-sm rounded-2xl bg-white p-5 text-[#0B1B2E] shadow-xl">
                  <p className="text-[10px] font-bold uppercase text-[#0084FF]">
                    Entry: {simEntry}
                  </p>
                  <p className="mt-2 text-sm font-medium">
                    {simGoal === "lead"
                      ? "Thanks for reaching out! Share your phone number and we will send the details."
                      : "Great! Pick a preferred day and time for your visit."}
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#EFF8FE] py-2 text-xs font-bold text-[#1B6FB5]">
                    <MousePointerClick className="h-3.5 w-3.5" />
                    <span>{simGoal === "lead" ? "Save lead to CRM" : "Confirm visit slot"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S7. TEAM INBOX (Dark) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-[clamp(30px,4vw,44px)] font-bold leading-tight">
                One Page. <span className="text-[#4FAEF0]">Your whole team replies.</span>
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Chats assigned to Sales or Support</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Tags, notes and history</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>No shared Facebook password</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link
                  href="/book-a-demo"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#29D7A3] px-6 py-3 text-sm font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
                >
                  Bring my team into one inbox <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white p-6 text-[#0B1B2E] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-3">
                  <div className="flex items-center gap-2">
                    <ChannelIcon channel="facebook" className="h-5 w-5" />
                    <span className="text-xs font-bold">Messenger Shared Inbox</span>
                  </div>
                  <span className="text-[10px] font-semibold text-[#0F7A5A]">Sample data</span>
                </div>
                <div className="mt-4 divide-y divide-[#E6ECF2] text-xs">
                  {[
                    { name: "Rohan Kapoor", msg: "Interested in the starter package", tag: "Neha • Sales" },
                    { name: "Priya Nair", msg: "Where is your Pune branch?", tag: "Amit • Support" },
                    { name: "Karan Verma", msg: "Booked slot for Friday 11 AM", tag: "Confirmed" },
                  ].map((c) => (
                    <div key={c.name} className="flex items-center justify-between py-3">
                      <div>
                        <p className="font-bold">{c.name}</p>
                        <p className="text-[#4A5A6E]">{c.msg}</p>
                      </div>
                      <span className="rounded-full bg-[#EFF8FE] px-2.5 py-1 text-[10px] font-semibold text-[#1B6FB5]">
                        {c.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S8. FULL TOOLKIT (White) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
              More than auto-replies. <span className="brand-gradient-text">A full Messenger toolkit.</span>
            </h2>
          </div>

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="card-surface mx-auto mt-12 max-w-[1100px] p-5 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-2">
                {FB_TOOLKIT_TABS.map((tab, idx) => {
                  const Icon = tab.icon;
                  const active = idx === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-[#29D7A3] bg-[#EEFBF7]"
                          : "border-transparent hover:bg-[#F6F8FA]"
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                          active
                            ? "border-[#29D7A3] bg-[#29D7A3] text-[#0B1B2E]"
                            : "border-[#E6ECF2] bg-[#F6F8FA] text-[#4A5A6E]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-[#0B1B2E]">{tab.label}</p>
                        {active && (
                          <>
                            <p className="mt-1 text-xs leading-relaxed text-[#4A5A6E]">{tab.desc}</p>
                            <div className="mt-2.5 h-0.5 w-full overflow-hidden rounded-full bg-[#E6ECF2]">
                              <div className="h-full w-full bg-[#29D7A3]" />
                            </div>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 relative flex flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1B2E] via-[#0F2942] to-[#0B1B2E] p-6 sm:p-8">
                <div className="relative z-10 rounded-xl border border-white/15 bg-white p-5 shadow-lg">
                  <p className="text-xs font-bold text-[#0084FF]">{currentTab.previewTitle}</p>
                  <p className="mt-2 text-sm font-medium text-[#0B1B2E]">{currentTab.previewBody}</p>
                  <div className="mt-3 border-t border-[#E6ECF2] pt-2.5 text-center text-xs font-semibold text-[#1B6FB5]">
                    {currentTab.previewCta}
                  </div>
                </div>
                <div className="relative z-10 mt-4 grid grid-cols-3 gap-3">
                  {currentTab.stats.map((s) => (
                    <div key={s.label} className="rounded-xl border border-white/15 bg-white p-3 text-center shadow-md">
                      <p className="text-[11px] text-[#4A5A6E]">{s.label}</p>
                      <p className="mt-0.5 text-lg font-bold text-[#0B1B2E]">{s.value}</p>
                    </div>
                  ))}
                </div>
                <p className="relative z-10 mt-3 text-center text-[10px] font-medium text-slate-300">
                  Sample data
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S9. HOW IT WORKS (Dark) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(30px,4vw,44px)] font-bold">
              Go live in <span className="text-[#29D7A3]">3 simple steps.</span>
            </h2>
          </div>

          <div className="mx-auto mt-12 max-w-[1040px] rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                { step: "1", title: "Connect your Facebook Page", desc: "Authorize your Page via Meta's official Messenger Platform." },
                { step: "2", title: "Build your flows", desc: "We build your replies and qualification flows with you." },
                { step: "3", title: "Launch", desc: "Publish your post or ad and watch chats arrive." },
              ].map((s) => (
                <div key={s.step}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#29D7A3] text-sm font-bold text-[#0B1B2E]">
                    {s.step}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-300">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/book-a-demo"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
            >
              Book a Demo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* S10. CROSS-CHANNEL STRIP (White) */}
      <section className="border-b border-[#E6ECF2] bg-[#F6F8FA] py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm font-medium text-[#0B1B2E] sm:text-base">
            One team, every chat channel.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link
              href="/services/whatsapp-marketing"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F7A5A] hover:underline"
            >
              WhatsApp Marketing <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services/instagram-automation"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B6FB5] hover:underline"
            >
              Instagram Automation <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* S11. FAQ ACCORDION (White) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Before you buy
          </h2>
          <FaqAccordion items={FB_FAQS} />
          <div className="mt-10 text-center">
            <Link
              href="/book-a-demo"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
            >
              Get started today <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
