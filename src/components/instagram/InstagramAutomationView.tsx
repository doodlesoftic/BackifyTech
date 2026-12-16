"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Heart,
  Send,
  Users,
  Bot,
  Inbox,
  BarChart3,
  Download,
  ExternalLink,
  Play,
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
    title: "Comment to DM",
    triggerAction: "Keyword comment -> private reply with link",
    benefit: "Reply to reel and post comments while interest is highest.",
    tab: "Get Leads",
    badge: "Most popular",
  },
  {
    id: 2,
    title: "Story reply flow",
    triggerAction: "Story reply -> offer or coupon",
    benefit: "Turn quick story reactions into product clicks.",
    tab: "Sell",
    badge: "Top pick",
  },
  {
    id: 3,
    title: "Story mention thank-you",
    triggerAction: "Customer tags you -> thank-you DM",
    benefit: "Acknowledge every brand mention automatically.",
    tab: "Support",
  },
  {
    id: 4,
    title: "Welcome FAQs",
    triggerAction: "New chat opened -> up to 4 tap-to-ask questions",
    benefit: "Answer price, timing, and location without typing.",
    tab: "Support",
  },
  {
    id: 5,
    title: "Lead capture",
    triggerAction: "DM keyword -> ask name, phone, email in chat",
    benefit: "Collect structured lead details inside DMs.",
    tab: "Get Leads",
  },
  {
    id: 6,
    title: "Click-to-DM ad flow",
    triggerAction: "Ad tap -> qualify and route",
    benefit: "Qualify ad leads before handing over to sales.",
    tab: "Get Leads",
  },
  {
    id: 7,
    title: "Live comment reply",
    triggerAction: "Comment during Live -> instant DM",
    benefit: "Send links to viewers while you stay on camera.",
    tab: "Sell",
  },
  {
    id: 8,
    title: "Human handover",
    triggerAction: '"Talk to a person" -> assign to agent',
    benefit: "Route complex questions to your team with context.",
    tab: "Support",
  },
];

const IG_TOOLKIT_TABS = [
  {
    id: "comment",
    label: "Comment automation",
    desc: "Trigger a public reply and a private DM whenever someone comments your chosen keyword.",
    icon: MessageCircle,
    previewTitle: "Reel Keyword: PRICE",
    previewBody: "Sent product link + size guide to @ananya_m in 2 seconds.",
    previewCta: "View product",
    stats: [
      { label: "Comments", value: "1,240" },
      { label: "DMs sent", value: "1,210" },
      { label: "Link taps", value: "490" },
    ],
  },
  {
    id: "chatbot",
    label: "DM chatbot flows",
    desc: "Guide followers through quick questions on budget, city, or preferred slot.",
    icon: Bot,
    previewTitle: "Qualification Flow",
    previewBody: "Collected name, city, and product interest in 3 taps.",
    previewCta: "Open lead",
    stats: [
      { label: "Started", value: "860" },
      { label: "Completed", value: "710" },
      { label: "Qualified", value: "320" },
    ],
  },
  {
    id: "story",
    label: "Story automation",
    desc: "Thank people for story mentions and reply to story reactions with your booking link.",
    icon: Sparkles,
    previewTitle: "Story Mention Reply",
    previewBody: "Thanks for tagging us! Here is your 10% welcome code.",
    previewCta: "Claim offer",
    stats: [
      { label: "Mentions", value: "340" },
      { label: "Replies", value: "335" },
      { label: "Clicks", value: "148" },
    ],
  },
  {
    id: "inbox",
    label: "Team inbox",
    desc: "Let Sales and Support reply from one shared inbox without sharing your Instagram password.",
    icon: Inbox,
    previewTitle: "Shared Inbox • 3 agents online",
    previewBody: "Assigned to Neha (Sales) • Full DM history visible.",
    previewCta: "Reply now",
    stats: [
      { label: "Open", value: "19" },
      { label: "Assigned", value: "17" },
      { label: "Resolved", value: "284" },
    ],
  },
  {
    id: "crm",
    label: "Lead CRM and export",
    desc: "Save every responder with tags and export leads to your spreadsheet or CRM.",
    icon: Download,
    previewTitle: "Lead Export • Ready",
    previewBody: "320 qualified Instagram leads synced to Google Sheets.",
    previewCta: "Export CSV",
    stats: [
      { label: "Contacts", value: "1,840" },
      { label: "Tagged", value: "1,620" },
      { label: "Synced", value: "100%" },
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    desc: "Track which Reels, keywords, and story replies bring the most enquiries.",
    icon: BarChart3,
    previewTitle: "Top Keyword: MENU",
    previewBody: "42% of this week's table enquiries started from 2 Reels.",
    previewCta: "View report",
    stats: [
      { label: "Triggers", value: "2,410" },
      { label: "Replies", value: "2,380" },
      { label: "Enquiries", value: "615" },
    ],
  },
];

const IG_FAQS = [
  {
    q: "Is Instagram automation safe for my account?",
    a: "We use Meta's official API and never ask for your password. You still need to follow Meta's messaging rules.",
  },
  {
    q: "Which accounts work?",
    a: "Instagram Business or Creator accounts, not personal ones.",
  },
  {
    q: "Can I DM all my followers?",
    a: "No. The person has to interact first, for example by commenting or messaging.",
  },
  {
    q: "Can I auto-DM new followers?",
    a: "No. Meta's API does not offer this.",
  },
  {
    q: "How long can I reply?",
    a: "A comment gets one private reply within 7 days. After a person messages you, the standard window is 24 hours.",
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

export function InstagramAutomationView() {
  const [filter, setFilter] = useState<FilterTab>("All");
  const [simKeyword, setSimKeyword] = useState<"PRICE" | "LINK" | "BOOK">("PRICE");
  const [simType, setSimType] = useState<"product" | "booking">("product");
  const [activeTab, setActiveTab] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || paused) return;

    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % IG_TOOLKIT_TABS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const filteredAutomations =
    filter === "All"
      ? TOP_AUTOMATIONS
      : TOP_AUTOMATIONS.filter((a) => a.tab === filter);

  const currentTab = IG_TOOLKIT_TABS[activeTab];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: IG_FAQS.map((f) => ({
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
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Instagram Automation" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-[#EFF8FE] px-3.5 py-1.5 text-xs font-semibold text-[#1B6FB5]">
                <ChannelIcon channel="instagram" className="h-4 w-4" />
                <span>INSTAGRAM AUTOMATION</span>
              </div>

              <h1 className="mt-5 text-[clamp(36px,4.8vw,58px)] font-bold leading-[1.08] tracking-tight text-[#0B1B2E]">
                Turn every <span className="brand-gradient-text">comment</span> into a conversation. Automatically.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                When someone comments, replies to your story or sends a DM, reply in seconds with the link, price or answer they asked for, then hand over to your team.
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

            {/* Right: Dark Visual Card with Reel Phone + Boutique Photo + Floating Chips */}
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
                  {/* Boutique Owner Photo (Right) */}
                  <div className="hidden sm:block absolute right-0 top-6 w-[60%] aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 shadow-xl">
                    <Image
                      src="/images/home/hero.webp"
                      alt="Indian boutique owner filming an Instagram Reel"
                      fill
                      sizes="340px"
                      className="object-cover"
                    />
                  </div>

                  {/* Floating Chip 1 */}
                  <div className="animate-float-slow relative sm:absolute sm:left-24 sm:top-0 z-30 mb-4 sm:mb-0 rounded-xl border border-white/20 bg-[#0B1B2E]/90 px-3.5 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md">
                    <span className="text-[#29D7A3]">Comment received:</span> &ldquo;PRICE&rdquo;{" "}
                    <span className="text-[9px] text-slate-400 ml-1">Sample data</span>
                  </div>

                  {/* Phone Frame (Left) */}
                  <div className="relative z-20 mx-auto sm:mx-0 sm:mt-8 w-full max-w-[285px] overflow-hidden rounded-[34px] border-[5px] border-[#0B1B2E] bg-white text-[#0B1B2E] shadow-2xl">
                    <div className="flex items-center justify-between bg-[#0B1B2E] px-4 pt-2 pb-1 text-[10px] font-semibold text-white">
                      <span>9:41</span>
                      <div className="h-3 w-14 rounded-full bg-black" />
                      <span>5G</span>
                    </div>

                    {/* Instagram Header */}
                    <div className="flex items-center justify-between border-b border-[#E6ECF2] px-3.5 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-0.5">
                          <div className="h-6 w-6 rounded-full bg-white p-0.5 flex items-center justify-center text-[9px] font-bold">
                            KS
                          </div>
                        </div>
                        <span className="text-[11px] font-bold">kalastudio.in</span>
                      </div>
                      <span className="text-[8px] text-[#4A5A6E]">Sample data</span>
                    </div>

                    <div className="p-3 space-y-2.5 text-[11px]">
                      {/* Reel Comment */}
                      <div className="rounded-xl bg-[#F6F8FA] p-2.5">
                        <div className="flex items-center justify-between text-[10px] text-[#4A5A6E] mb-1">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0B1B2E]">
                            <Play className="h-3 w-3 text-[#DD2A7B]" /> Reel Comment
                          </span>
                          <Heart className="h-3 w-3 text-[#DD2A7B]" />
                        </div>
                        <p>
                          <span className="font-bold">@priya_r:</span> PRICE please!
                        </p>
                      </div>

                      {/* Automated DM */}
                      <div className="rounded-xl border border-[#29D7A3]/40 bg-[#EEFBF7] p-2.5">
                        <p className="text-[10px] font-bold text-[#0F7A5A]">Automated DM sent</p>
                        <p className="mt-1 text-[#0B1B2E]">
                          Hi Priya! Here is the linen kurta link and size guide.
                        </p>
                        <div className="mt-2 rounded-lg bg-white px-2.5 py-1.5 text-center font-semibold text-[#1B6FB5] border border-[#E6ECF2]">
                          View product &rarr;
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Chip 2 */}
                  <div className="animate-float-delayed hidden sm:block absolute right-0 top-52 z-30 rounded-xl border border-white/20 bg-[#0B1B2E]/90 px-3.5 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md">
                    DM sent <span className="text-[#29D7A3]">in 2s</span>
                  </div>

                  {/* Floating Chip 3 */}
                  <div className="animate-float-slow hidden sm:block absolute right-2 bottom-2 z-30 rounded-xl border border-white/20 bg-[#0B1B2E]/90 px-3.5 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md">
                    New lead saved <span className="text-[9px] font-normal text-slate-400">Sample data</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* S3. PROOF STRIP (4 columns) */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6 lg:grid-cols-4">
            {[
              { title: "Official API", sub: "Built on Meta's platform" },
              { title: "1 keyword", sub: "Starts the whole flow" },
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

      {/* S4. COMMENT-TO-DM (Dark) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#29D7A3]">
              Comment to DM
            </span>
            <h2 className="mt-4 text-[clamp(30px,4vw,44px)] font-bold leading-tight">
              One keyword. <span className="text-[#29D7A3]">Every commenter</span> gets your reply.
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Ask followers to comment a word. We send each of them a private reply with what you promised.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl bg-white p-6 text-[#0B1B2E] shadow-xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  {["Post", "Keyword", "Public reply", "Private DM"].map((s, i) => (
                    <React.Fragment key={s}>
                      <span className="rounded-lg bg-[#EEFBF7] px-2.5 py-1 text-[#0F7A5A]">
                        {s}
                      </span>
                      {i < 3 && <span className="text-[#4A5A6E]">&rarr;</span>}
                    </React.Fragment>
                  ))}
                </div>

                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4A5A6E]">
                    Trigger keywords
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {["PRICE", "LINK", "MENU", "BOOK"].map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full border border-[#29D7A3] bg-[#EEFBF7] px-3.5 py-1 text-xs font-bold text-[#0B1B2E]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Choose one post, the next post or all posts</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Vary public replies so comments stay natural</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Save every responder as a lead</span>
                </li>
              </ul>
            </div>

            {/* Right: 3 tilted phones on desktop, 1 on mobile */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="flex items-center justify-center gap-3">
                <div className="hidden sm:block w-[160px] -rotate-6 rounded-2xl border-4 border-white/20 bg-white p-3 text-[#0B1B2E] shadow-xl">
                  <p className="text-[10px] font-bold text-[#DD2A7B]">Reel Comments</p>
                  <p className="mt-2 text-[10px] text-[#4A5A6E]">@neha: PRICE</p>
                  <p className="mt-1 text-[10px] text-[#0F7A5A]">Replied: Sent to DM!</p>
                </div>
                <div className="w-[210px] sm:w-[180px] z-10 -translate-y-2 rounded-2xl border-4 border-[#29D7A3] bg-white p-3.5 text-[#0B1B2E] shadow-2xl">
                  <p className="text-[10px] font-bold text-[#0F7A5A]">DM Inbox</p>
                  <p className="mt-2 text-[11px] font-medium">
                    Hi Neha! Here is the link you asked for.
                  </p>
                  <div className="mt-2 rounded bg-[#EEFBF7] p-1.5 text-center text-[10px] font-bold text-[#0F7A5A]">
                    View product
                  </div>
                </div>
                <div className="hidden sm:block w-[160px] rotate-6 rounded-2xl border-4 border-white/20 bg-white p-3 text-[#0B1B2E] shadow-xl">
                  <p className="text-[10px] font-bold text-[#1B6FB5]">Product Page</p>
                  <p className="mt-2 text-[10px] text-[#4A5A6E]">Opens seller website</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S5. TOP INSTAGRAM AUTOMATIONS (White) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#EEFBF7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0F7A5A]">
                Top Automations
              </span>
              <h2 className="mt-3 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
                The automations <span className="brand-gradient-text">growing brands</span> switch on first.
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
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEFBF7] text-[#0F7A5A]">
                      <ChannelIcon channel="instagram" className="h-4 w-4" />
                    </div>
                    {item.badge && (
                      <span className="rounded-full bg-[#EFF8FE] px-2.5 py-0.5 text-[10px] font-semibold text-[#1B6FB5]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0B1B2E]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5A6E]">{item.benefit}</p>
                </div>
                <div className="mt-4 border-t border-[#E6ECF2] pt-3 text-[11px] font-semibold text-[#0F7A5A]">
                  {item.triggerAction}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S6. FLOW SIMULATOR (White section, dark panel) */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
              Type a comment. <span className="brand-gradient-text">Watch the reply.</span>
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-[1100px] rounded-3xl bg-[#0B1B2E] p-6 sm:p-10 text-white shadow-2xl">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Pick a keyword
                  </p>
                  <div className="flex gap-2">
                    {(["PRICE", "LINK", "BOOK"] as const).map((kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => setSimKeyword(kw)}
                        className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                          simKeyword === kw
                            ? "bg-[#29D7A3] text-[#0B1B2E]"
                            : "bg-white/10 text-white hover:bg-white/15"
                        }`}
                      >
                        {kw}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Reply type
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSimType("product")}
                      className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                        simType === "product"
                          ? "bg-[#4FAEF0] text-[#0B1B2E]"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      Product link
                    </button>
                    <button
                      type="button"
                      onClick={() => setSimType("booking")}
                      className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                        simType === "booking"
                          ? "bg-[#4FAEF0] text-[#0B1B2E]"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      Booking slot
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2">
                  {[
                    { label: "Comments", val: "1,240" },
                    { label: "DMs sent", val: "1,210" },
                    { label: "Leads", val: "490" },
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
                  <p className="text-[10px] font-bold uppercase text-[#0F7A5A]">
                    Triggered by: {simKeyword}
                  </p>
                  <p className="mt-2 text-sm font-medium">
                    {simType === "product"
                      ? "Hi! Here is the product page and sizing details you asked for."
                      : "Hi! Tap below to pick a time slot that works for you."}
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#EEFBF7] py-2 text-xs font-bold text-[#0F7A5A]">
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{simType === "product" ? "Open product page" : "Pick a booking slot"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S7. TEAM INBOX (Dark) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-[clamp(30px,4vw,44px)] font-bold leading-tight">
                One Instagram account. <span className="text-[#4FAEF0]">Your whole team replies.</span>
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Shared inbox without sharing the password</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Assign chats to Sales or Support</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span>Tags, notes and history</span>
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
                    <ChannelIcon channel="instagram" className="h-5 w-5" />
                    <span className="text-xs font-bold">Instagram Shared Inbox</span>
                  </div>
                  <span className="text-[10px] font-semibold text-[#0F7A5A]">Sample data</span>
                </div>
                <div className="mt-4 divide-y divide-[#E6ECF2] text-xs">
                  {[
                    { name: "@ananya_m", msg: "Is Cash on Delivery available?", tag: "Neha • Sales" },
                    { name: "@rohan_k", msg: "Can I change my delivery address?", tag: "Amit • Support" },
                    { name: "@meera_s", msg: "Thanks, booked for Saturday!", tag: "Resolved" },
                  ].map((c) => (
                    <div key={c.name} className="flex items-center justify-between py-3">
                      <div>
                        <p className="font-bold">{c.name}</p>
                        <p className="text-[#4A5A6E]">{c.msg}</p>
                      </div>
                      <span className="rounded-full bg-[#EEFBF7] px-2.5 py-1 text-[10px] font-semibold text-[#0F7A5A]">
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
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
              Not just auto-replies. <span className="brand-gradient-text">A full Instagram toolkit.</span>
            </h2>
          </div>

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="card-surface mx-auto mt-12 max-w-[1100px] p-5 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-2">
                {IG_TOOLKIT_TABS.map((tab, idx) => {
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
                  <p className="text-xs font-bold text-[#0F7A5A]">{currentTab.previewTitle}</p>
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
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(30px,4vw,44px)] font-bold">
              Go live in <span className="text-[#29D7A3]">3 simple steps.</span>
            </h2>
          </div>

          <div className="mx-auto mt-12 max-w-[1040px] rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                { step: "1", title: "Connect", desc: "Log in with your Instagram Business or Creator account." },
                { step: "2", title: "Build", desc: "We set up keywords, replies and flows with you." },
                { step: "3", title: "Launch", desc: "Publish your post and watch leads arrive." },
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
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm font-medium text-[#0B1B2E] sm:text-base">
            Continue the conversation on WhatsApp when the customer shares their number and opts in.
          </p>
          <Link
            href="/services/whatsapp-marketing"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0F7A5A] hover:underline"
          >
            Explore WhatsApp Marketing <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* S11. FAQ ACCORDION (White) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Before you buy
          </h2>
          <FaqAccordion items={IG_FAQS} />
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
