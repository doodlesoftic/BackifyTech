"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  CheckCheck,
  ArrowRight,
  Send,
  Users,
  Bot,
  Inbox,
  ShoppingCart,
  Target,
  CreditCard,
  Megaphone,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChannelIcon } from "@/components/ChannelIcon";
import { FaqAccordion } from "@/components/FaqAccordion";

const TOOLKIT_TABS = [
  {
    id: "broadcast",
    label: "Broadcast to your full list",
    desc: "Send offers to every opted-in customer, schedule campaigns and retarget who clicked.",
    icon: Megaphone,
    previewTitle: "Weekend Sale • broadcast",
    previewBody: "Hi {{name}}, flat 20% off this weekend",
    previewCta: "Shop now",
    stats: [
      { label: "Sent", value: "4,820" },
      { label: "Read", value: "3,910" },
      { label: "Clicked", value: "640" },
    ],
  },
  {
    id: "chatbot",
    label: "Chatbot flows",
    desc: "Answer FAQs, qualify leads and collect booking details 24/7 without manual effort.",
    icon: Bot,
    previewTitle: "Booking Flow • automated",
    previewBody: "Which day works best for your visit?",
    previewCta: "Pick a slot",
    stats: [
      { label: "Started", value: "1,240" },
      { label: "Completed", value: "980" },
      { label: "Handed over", value: "145" },
    ],
  },
  {
    id: "inbox",
    label: "Team inbox",
    desc: "Bring sales, support and accounts onto one WhatsApp number with clear ownership.",
    icon: Inbox,
    previewTitle: "Shared Inbox • 3 agents online",
    previewBody: "Assigned to Sales • Full order history attached",
    previewCta: "Reply now",
    stats: [
      { label: "Open", value: "28" },
      { label: "Assigned", value: "24" },
      { label: "Resolved", value: "312" },
    ],
  },
  {
    id: "cart",
    label: "Cart recovery",
    desc: "Nudge shoppers who left items behind with a polite reminder and 1-tap checkout link.",
    icon: ShoppingCart,
    previewTitle: "Cart Reminder • 2h delay",
    previewBody: "Your Linen Kurta Set is still reserved for you.",
    previewCta: "Complete order",
    stats: [
      { label: "Reminded", value: "860" },
      { label: "Opened", value: "790" },
      { label: "Recovered", value: "194" },
    ],
  },
  {
    id: "ads",
    label: "Click-to-WhatsApp ads",
    desc: "Turn Instagram and Facebook ad clicks directly into qualified WhatsApp conversations.",
    icon: Target,
    previewTitle: "Ad-to-Chat • Meta",
    previewBody: "Thanks for tapping our ad! What are you looking for?",
    previewCta: "View catalogue",
    stats: [
      { label: "Clicks", value: "2,150" },
      { label: "Chats", value: "1,420" },
      { label: "Qualified", value: "510" },
    ],
  },
  {
    id: "payments",
    label: "Payments in chat",
    desc: "Share payment links for cash-on-delivery confirmation or instant prepaid checkout.",
    icon: CreditCard,
    previewTitle: "Payment Link • Order #1042",
    previewBody: "Pay securely via UPI or card to confirm dispatch.",
    previewCta: "Pay now",
    stats: [
      { label: "Links sent", value: "640" },
      { label: "Paid", value: "485" },
      { label: "Confirmed", value: "485" },
    ],
  },
];

const WHATSAPP_FAQS = [
  {
    q: "What is the WhatsApp Business API?",
    a: "It is the official WhatsApp Business Platform for growing businesses to send approved templates, run automated chat flows, and manage replies in a shared team inbox.",
  },
  {
    q: "How is it different from the free WhatsApp Business app?",
    a: "The free app is built for one phone. The official Business Platform lets your whole team reply from one number, run scheduled broadcasts to opted-in lists, and connect to your store or CRM.",
  },
  {
    q: "How many messages can I send in a day?",
    a: "Meta sets a daily messaging limit for new numbers that scales up automatically as you send relevant, high-quality messages to opted-in customers.",
  },
  {
    q: "Do I need a developer to set it up?",
    a: "No. BackifyTech guides you through business verification, template approval, and your first automated flows with no coding required.",
  },
  {
    q: "What does each message cost?",
    a: "Meta applies per-conversation or per-message charges based on message category and recipient country. We show these transparently and separately from our service fee.",
  },
  {
    q: "How is the plan billed?",
    a: "Your BackifyTech plan is sized to your channels and volume, and agreed in writing before you launch.",
  },
];

export function WhatsAppMarketingView() {
  const [activeTab, setActiveTab] = useState(0);
  const [msgType, setMsgType] = useState<"marketing" | "utility">("marketing");
  const currentTab = TOOLKIT_TABS[activeTab];

  React.useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % TOOLKIT_TABS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* 1. HERO (White Theme) */}
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "WhatsApp Marketing" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-[#EEFBF7] px-3.5 py-1.5 text-xs font-semibold text-[#0F7A5A]">
                <ChannelIcon channel="whatsapp" className="h-4 w-4" />
                <span>WHATSAPP MARKETING</span>
              </div>

              <h1 className="mt-5 text-[clamp(36px,4.8vw,58px)] font-bold leading-[1.08] tracking-tight text-[#0B1B2E]">
                WhatsApp marketing that reaches{" "}
                <span className="brand-gradient-text">every customer.</span> In one click.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                Send offers, launches and reminders to your opted-in list. See who read and clicked, then follow up from one shared inbox.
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
                  Official Business Platform
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  Template approval support
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  No coding required
                </span>
              </div>
            </div>

            {/* Right: Overlapping Studio Photo + Phone Chat Mockup + Floating Cards */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[540px] overflow-hidden rounded-3xl border border-[#0B1B2E]/10 bg-gradient-to-br from-[#0B1B2E] via-[#0F2942] to-[#0B1B2E] p-6 sm:p-8 shadow-[0_24px_60px_rgba(11,27,46,0.2)]">
                <div
                  className="pointer-events-none absolute -top-16 -left-16 h-64 w-64 rounded-full opacity-35 blur-3xl"
                  style={{ background: "radial-gradient(circle, #29D7A3 0%, transparent 70%)" }}
                />
                <div
                  className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full opacity-30 blur-3xl"
                  style={{ background: "radial-gradient(circle, #4FAEF0 0%, transparent 70%)" }}
                />

                <div className="relative flex flex-col sm:block sm:min-h-[470px]">
                  {/* Background Studio Photo (Right) */}
                  <div className="hidden sm:block absolute right-0 top-6 w-[62%] aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 shadow-xl">
                    <Image
                      src="/images/home/hero.webp"
                      alt="Small business owner checking orders on her phone"
                      fill
                      sizes="340px"
                      className="object-cover"
                    />
                  </div>

                  {/* Glowing WhatsApp Badge (Top Right) */}
                  <div className="hidden sm:flex absolute -right-1 top-1 z-30 h-14 w-14 items-center justify-center rounded-full bg-[#25D366]/25 ring-4 ring-[#25D366]/20 backdrop-blur-md">
                    <ChannelIcon channel="whatsapp" className="h-8 w-8" />
                  </div>

                  {/* Floating Broadcast Card (Top Center) */}
                  <div className="animate-float-slow relative sm:absolute sm:left-24 sm:top-0 z-30 mb-4 sm:mb-0 rounded-xl border border-white/20 bg-[#0B1B2E]/90 px-4 py-2.5 text-white shadow-xl backdrop-blur-md">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-300">
                      BROADCAST &bull; WEEKEND SALE
                    </p>
                    <p className="mt-0.5 text-xs font-bold">
                      Sent to <span className="text-[#29D7A3]">4,820</span> customers
                    </p>
                    <div className="mt-1.5 h-1 w-full rounded-full bg-white/15">
                      <div className="h-1 w-4/5 rounded-full bg-[#29D7A3]" />
                    </div>
                  </div>

                  {/* Phone Frame (Left) */}
                  <div className="relative z-20 mx-auto sm:mx-0 sm:mt-8 w-full max-w-[285px] overflow-hidden rounded-[34px] border-[5px] border-[#0B1B2E] bg-[#ECE5DD] shadow-2xl">
                    <div className="flex items-center justify-between bg-[#075E54] px-4 pt-2 pb-1 text-[10px] font-semibold text-white">
                      <span>9:41</span>
                      <div className="h-3 w-14 rounded-full bg-[#0B1B2E]" />
                      <span>5G</span>
                    </div>
                    <div className="flex items-center justify-between bg-[#075E54] px-3.5 py-2 text-white">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#29D7A3] text-[10px] font-bold text-[#0B1B2E]">
                          BT
                        </div>
                        <div>
                          <p className="text-[11px] font-bold flex items-center gap-1">
                            BackifyTech Store{" "}
                            <span className="inline-block h-2 w-2 rounded-full bg-[#29D7A3]" />
                          </p>
                          <p className="text-[9px] text-white/80">Business account</p>
                        </div>
                      </div>
                      <span className="text-[8px] bg-white/15 px-1.5 py-0.5 rounded">Sample</span>
                    </div>

                    <div className="p-3 space-y-2 text-[11px]">
                      <div className="overflow-hidden rounded-xl bg-white shadow-xs">
                        {/* Coral Kurta Suit Product Graphic */}
                        <div className="flex h-28 items-center justify-center bg-[#F5EFE6]">
                          <svg viewBox="0 0 120 110" className="h-24 w-24" aria-hidden="true">
                            {/* Hanger */}
                            <path d="M60 12 C60 8, 65 8, 65 12 C65 15, 60 16, 60 19 L34 30 L86 30 Z" fill="none" stroke="#8C6239" strokeWidth="2.5" strokeLinejoin="round" />
                            {/* Kurta */}
                            <path d="M40 30 L26 46 L34 52 L42 42 L42 92 L78 92 L78 42 L86 52 L94 46 L80 30 Z" fill="#E85D75" />
                            {/* Embroidery */}
                            <rect x="55" y="34" width="10" height="26" rx="2" fill="#F9D57E" fillOpacity="0.85" />
                            <path d="M42 87 H78" stroke="#F9D57E" strokeWidth="2.5" />
                          </svg>
                        </div>
                        <div className="p-2.5">
                          <p className="font-semibold text-[#0B1B2E]">
                            Weekend Sale is live! Flat 20% off on new kurtas, today only.
                          </p>
                          <div className="mt-2 border-t border-[#E6ECF2] pt-1.5 text-center font-semibold text-[#1B6FB5]">
                            View offer
                          </div>
                        </div>
                      </div>

                      <div className="ml-auto w-fit rounded-xl rounded-tr-sm bg-[#DCF8C6] px-2.5 py-1.5 text-[#0B1B2E]">
                        Coral one in M please
                      </div>

                      <div className="rounded-xl bg-white p-2.5 shadow-xs">
                        <p className="text-[#0B1B2E]">Done! Here is your payment link</p>
                        <div className="mt-1.5 border-t border-[#E6ECF2] pt-1.5 text-center font-semibold text-[#1B6FB5]">
                          Pay &#8377;1,199
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Team Inbox Pill (Middle Right) */}
                  <div className="animate-float-delayed hidden sm:block absolute right-0 top-56 z-30 rounded-xl border border-white/20 bg-[#0B1B2E]/90 px-3.5 py-2.5 text-white shadow-xl backdrop-blur-md">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-300">
                      TEAM INBOX
                    </p>
                    <p className="text-xs font-bold">
                      <span className="text-[#29D7A3]">12</span> new replies
                    </p>
                  </div>

                  {/* Floating New Order Pill (Bottom Right) */}
                  <div className="animate-float-slow hidden sm:flex absolute right-2 bottom-2 z-30 items-center gap-3 rounded-xl border border-white/20 bg-[#0B1B2E]/90 px-4 py-2.5 text-white shadow-xl backdrop-blur-md">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#29D7A3]/20 text-xs font-bold text-[#29D7A3]">
                      &#8377;
                    </div>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-300">
                        NEW ORDER &bull; PAID VIA UPI
                      </p>
                      <p className="text-sm font-bold text-white">&#8377;1,199 <span className="text-[9px] font-normal text-slate-400">Sample data</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 4-Stat Bar */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6 lg:grid-cols-4">
            {[
              { title: "Official API", sub: "Verified business sender" },
              { title: "1 click", sub: "Message your opted-in list" },
              { title: "24x7", sub: "Automated replies while you sleep" },
              { title: "No coding", sub: "Setup & templates handled" },
            ].map((stat) => (
              <div key={stat.title} className="text-center">
                <p className="text-xl font-bold text-[#0B1B2E] sm:text-2xl">{stat.title}</p>
                <p className="mt-1 text-xs text-[#4A5A6E]">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ONE CLICK BROADCAST (Dark Section #1) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#29D7A3]">
              One Click Broadcast
            </span>
            <h2 className="mt-4 text-[clamp(30px,4vw,44px)] font-bold leading-tight">
              One click. <span className="text-[#29D7A3]">Every customer</span> gets your message.
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Upload your opted-in contacts once. Hit send, and every customer gets your offer on WhatsApp with their own name on it.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl bg-white p-6 text-[#0B1B2E] shadow-xl">
                {/* 3-Step Progress */}
                <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold text-[#4A5A6E]">
                  <span className="inline-flex items-center gap-1 text-[#0F7A5A]">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#29D7A3] text-[9px] font-bold text-[#0B1B2E]">&#10003;</span>
                    Audience
                  </span>
                  <div className="h-px flex-1 bg-[#E6ECF2]" />
                  <span className="inline-flex items-center gap-1 text-[#0F7A5A]">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#29D7A3] text-[9px] font-bold text-[#0B1B2E]">&#10003;</span>
                    Message
                  </span>
                  <div className="h-px flex-1 bg-[#E6ECF2]" />
                  <span className="inline-flex items-center gap-1 text-[#0B1B2E]">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0B1B2E] text-[9px] font-bold text-white">3</span>
                    Send
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-3 text-xs">
                  <span className="font-bold">New broadcast: Weekend Sale</span>
                  <span className="rounded-full bg-[#EEFBF7] px-2.5 py-0.5 font-semibold text-[#0F7A5A]">
                    3 message styles
                  </span>
                </div>

                <div className="mt-3 divide-y divide-[#E6ECF2] text-xs">
                  {[
                    { name: "Riya Sharma", tag: "Repeat buyer", phone: "+91 98XXX XX10" },
                    { name: "Arjun Mehta", tag: "Pune", phone: "+91 99XXX XX42" },
                    { name: "Neha Kapoor", tag: "VIP", phone: "+91 97XXX XX08" },
                    { name: "Vikram Singh", tag: "New lead", phone: "+91 90XXX XX77" },
                    { name: "+ 4,816 more", tag: "All customers", phone: "" },
                  ].map((c) => (
                    <div
                      key={c.name}
                      className="flex items-center justify-between py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-4 w-4 items-center justify-center rounded bg-[#29D7A3] text-[10px] font-bold text-[#0B1B2E]">
                          &#10003;
                        </span>
                        <span className="font-semibold">{c.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#EEFBF7] px-2 py-0.5 text-[10px] font-medium text-[#0F7A5A]">
                          {c.tag}
                        </span>
                        {c.phone && (
                          <span className="hidden sm:inline text-[11px] text-[#4A5A6E]">
                            {c.phone}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E6ECF2] pt-4">
                  <span className="text-xs font-semibold text-[#4A5A6E]">
                    Audience: <strong className="text-[#0B1B2E]">4,820</strong> contacts
                  </span>
                  <div className="relative">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0B1B2E] px-2.5 py-1 text-[10px] font-semibold text-white shadow-md">
                      Tap to send
                    </div>
                    <span className="inline-flex animate-pulse items-center gap-1.5 rounded-xl bg-[#29D7A3] px-5 py-2 text-xs font-bold text-[#0B1B2E] shadow-md transition-transform hover:scale-105">
                      <Send className="h-3.5 w-3.5" />
                      Send now
                    </span>
                  </div>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span><strong className="text-white">Upload once.</strong> Excel, CSV or connect your store and Google Sheets.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span><strong className="text-white">Send rich messages.</strong> Images, coupon codes, buttons and payment links.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span><strong className="text-white">See who read and clicked.</strong> Retarget them in the next send.</span>
                </li>
              </ul>
            </div>

            {/* Right: 3 Fanned Phone Mockups */}
            <div className="lg:col-span-6 flex items-center justify-center py-4">
              <div className="flex items-center justify-center -space-x-4 sm:-space-x-2">
                {[
                  { name: "Riya", tilt: "-rotate-6 translate-y-3" },
                  { name: "Arjun", tilt: "z-10 -translate-y-3 scale-105" },
                  { name: "Neha", tilt: "rotate-6 translate-y-3" },
                ].map((p) => (
                  <div
                    key={p.name}
                    className={`w-[140px] sm:w-[175px] overflow-hidden rounded-[26px] border-[4px] border-[#0B1B2E] bg-[#ECE5DD] text-[#0B1B2E] shadow-2xl transition-transform ${p.tilt}`}
                  >
                    <div className="flex items-center justify-between bg-white px-3 pt-2 pb-1 text-[8px] font-bold">
                      <span>9:41</span>
                      <div className="h-2.5 w-10 rounded-full bg-[#0B1B2E]" />
                      <span>5G</span>
                    </div>
                    <div className="flex items-center gap-1.5 border-b border-[#E6ECF2] bg-white px-2.5 py-2">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#29D7A3] text-[8px] font-bold text-[#0B1B2E]">
                        BT
                      </div>
                      <div className="truncate">
                        <p className="text-[9px] font-bold">BackifyTech</p>
                        <p className="text-[7px] text-[#4A5A6E]">Business account</p>
                      </div>
                    </div>
                    <div className="flex h-44 sm:h-52 flex-col items-center justify-between p-2.5 text-center">
                      <span className="rounded bg-white/80 px-2 py-0.5 text-[7px] font-medium text-[#4A5A6E]">
                        Today
                      </span>
                      <div className="rounded-lg bg-white px-2.5 py-2 text-[8px] text-[#4A5A6E] shadow-xs">
                        Waiting for your send...
                      </div>
                      <div className="h-5 w-full rounded-full bg-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LAUNCH CONTROL (White Theme) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#EEFBF7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0F7A5A]">
              Launch Control
            </span>
            <h2 className="mt-4 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
              Press one button. <span className="brand-gradient-text">Reach every customer.</span>
            </h2>
            <p className="mt-3 text-sm text-[#4A5A6E] sm:text-base">
              Pick your audience segment and message category. Review estimated Meta charges before you launch.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-[1100px] overflow-hidden rounded-3xl border border-[#29D7A3]/25 bg-gradient-to-br from-[#0B1B2E] via-[#0B2E2B] to-[#0B1B2E] p-6 sm:p-10 text-white shadow-[0_24px_60px_rgba(11,27,46,0.2)]">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Customers on your list
                  </p>
                  <p className="mt-1 text-3xl font-bold text-white">5,000</p>
                  <div className="mt-2.5 h-2 w-full rounded-full bg-white/15">
                    <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-[#29D7A3] to-[#4FAEF0]" />
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Message Type
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setMsgType("marketing")}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        msgType === "marketing"
                          ? "border-[#29D7A3] bg-[#29D7A3] text-[#0B1B2E]"
                          : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      Marketing offer
                    </button>
                    <button
                      type="button"
                      onClick={() => setMsgType("utility")}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        msgType === "utility"
                          ? "border-[#29D7A3] bg-[#29D7A3] text-[#0B1B2E]"
                          : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      Order update
                    </button>
                  </div>
                </div>

                <Link
                  href="/book-a-demo"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#29D7A3] px-5 py-2.5 text-sm font-bold text-[#0B1B2E] hover:bg-[#22c493]"
                >
                  Launch broadcast <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                    <p className="text-[10px] text-slate-300">Sent</p>
                    <p className="mt-0.5 text-lg font-bold text-white">5,000</p>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                    <p className="text-[10px] text-slate-300">Meta charge</p>
                    <p className="mt-0.5 text-sm font-bold text-[#29D7A3]">Sample data</p>
                  </div>
                </div>
              </div>

              {/* Right: Circular Radial Network with Profile Icon Nodes */}
              <div className="lg:col-span-7 relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0B1B2E]/60 p-6">
                <div className="absolute left-4 top-4 font-mono text-[10px] text-[#29D7A3]/80">
                  <p>BROADCAST // WEEKEND_SALE</p>
                  <p>STATUS: {msgType === "marketing" ? "SENT TO 5,000" : "UTILITY READY"}</p>
                </div>

                {/* Radial SVG Lines */}
                <svg viewBox="0 0 300 300" className="h-64 w-64 sm:h-72 sm:w-72" aria-hidden="true">
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => {
                    const rad = (deg * Math.PI) / 180;
                    const r = idx % 2 === 0 ? 120 : 88;
                    const x2 = 150 + r * Math.cos(rad);
                    const y2 = 150 + r * Math.sin(rad);
                    return (
                      <g key={deg}>
                        <line
                          x1="150"
                          y1="150"
                          x2={x2}
                          y2={y2}
                          stroke="#29D7A3"
                          strokeOpacity="0.3"
                          strokeWidth="1.2"
                        />
                        <circle
                          cx={x2}
                          cy={y2}
                          r="11"
                          fill="#0B1B2E"
                          stroke={idx % 2 === 0 ? "#29D7A3" : "#4FAEF0"}
                          strokeWidth="1.5"
                        />
                        <circle cx={x2} cy={y2 - 2} r="3" fill="#FFFFFF" fillOpacity="0.85" />
                        <path
                          d={`M ${x2 - 5} ${y2 + 5} Q ${x2} ${y2 + 1} ${x2 + 5} ${y2 + 5}`}
                          stroke="#FFFFFF"
                          strokeOpacity="0.85"
                          strokeWidth="1.5"
                          fill="none"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Center Glowing WhatsApp Hub */}
                <div className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-[#29D7A3]/25 ring-4 ring-[#29D7A3]/30 shadow-[0_0_40px_rgba(41,215,163,0.45)]">
                  <ChannelIcon channel="whatsapp" className="h-8 w-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TEAM INBOX (Dark Section #2) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#29D7A3]">
                Team Inbox
              </span>
              <h2 className="mt-4 text-[clamp(30px,4vw,44px)] font-bold leading-tight">
                One WhatsApp number. <span className="text-[#4FAEF0]">Your whole team replies.</span>
              </h2>
              <p className="mt-4 text-base text-slate-300">
                No more passing one phone around. Every customer chat comes into one shared inbox, and each chat goes to the right person.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span><strong className="text-white">Everyone logs in.</strong> Sales, support and accounts reply from the same number.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span><strong className="text-white">Chats get assigned.</strong> Each chat has one owner, so no customer is missed.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29D7A3]" />
                  <span><strong className="text-white">Full history stays.</strong> Tags, notes and past orders sit next to every chat.</span>
                </li>
              </ul>

              <div className="mt-8">
                <Link
                  href="/book-a-demo"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#29D7A3] px-6 py-3 text-sm font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
                >
                  Bring my team on one number <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white p-6 text-[#0B1B2E] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-3">
                  <div className="flex items-center gap-2.5">
                    <ChannelIcon channel="whatsapp" className="h-5 w-5" />
                    <div>
                      <p className="text-xs font-bold">Your business number</p>
                      <p className="text-[10px] text-[#4A5A6E]">Shared team inbox</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#EEFBF7] px-2.5 py-1 text-[10px] font-semibold text-[#0F7A5A]">
                    3 agents online &bull; Sample data
                  </span>
                </div>

                <div className="mt-4 divide-y divide-[#E6ECF2] text-xs">
                  {[
                    { initials: "RS", name: "Riya Sharma", msg: "Do you have this in size M?", owner: "Neha • Sales", bg: "bg-[#EEFBF7] text-[#0F7A5A]" },
                    { initials: "AM", name: "Arjun Mehta", msg: "My order has not arrived yet", owner: "Amit • Support", bg: "bg-[#EFF8FE] text-[#1B6FB5]" },
                    { initials: "SR", name: "Sunrise Retail", msg: "Please send the GST invoice", owner: "Pooja • Accounts", bg: "bg-[#F6F8FA] text-[#0B1B2E]" },
                  ].map((row) => (
                    <div key={row.name} className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1B2E] text-[11px] font-bold text-white">
                          {row.initials}
                        </div>
                        <div>
                          <p className="font-bold">{row.name}</p>
                          <p className="text-[#4A5A6E]">{row.msg}</p>
                        </div>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${row.bg}`}>
                        {row.owner}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FULL WHATSAPP TOOLKIT (White Theme) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#EEFBF7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0F7A5A]">
              Everything in one place
            </span>
            <h2 className="mt-4 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
              Not just an API. <span className="brand-gradient-text">A full WhatsApp toolkit.</span>
            </h2>
          </div>

          <div className="card-surface mx-auto mt-12 max-w-[1100px] p-5 sm:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-2">
                {TOOLKIT_TABS.map((tab, idx) => {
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
                <div
                  className="pointer-events-none absolute -top-12 right-0 h-56 w-56 rounded-full opacity-30 blur-3xl"
                  style={{ background: "radial-gradient(circle, #29D7A3 0%, transparent 70%)" }}
                />
                <div
                  className="pointer-events-none absolute -bottom-12 left-0 h-56 w-56 rounded-full opacity-25 blur-3xl"
                  style={{ background: "radial-gradient(circle, #4FAEF0 0%, transparent 70%)" }}
                />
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

      {/* 6. GO LIVE IN 3 SIMPLE STEPS (Dark Section #3) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#29D7A3]">
              How it works
            </span>
            <h2 className="mt-4 text-[clamp(30px,4vw,44px)] font-bold">
              Go live in <span className="text-[#29D7A3]">3 simple steps.</span>
            </h2>
          </div>

          <div className="mx-auto mt-12 max-w-[1040px] rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-10">
            <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="hidden md:block absolute top-5 left-10 right-10 border-t-2 border-dashed border-[#29D7A3]/40" />
              {[
                { step: "1", tag: "Day 1", title: "Pick your plan", desc: "Choose the channels and monthly volume that fit your business." },
                { step: "2", tag: "Onboarding call", title: "We set it up with you", desc: "Our team connects your WhatsApp Business Platform and templates." },
                { step: "3", tag: "Right after setup", title: "Send your first offer", desc: "Upload opted-in contacts, pick an approved template, and hit send." },
              ].map((s) => (
                <div key={s.step} className="relative z-10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#29D7A3] text-sm font-bold text-[#0B1B2E]">
                    {s.step}
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#29D7A3]">
                    {s.tag}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-300">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-[#29D7A3]/40 bg-[#29D7A3]/10 px-4 py-3 text-sm font-medium text-[#29D7A3]">
              &#10003; That is it. You are selling on WhatsApp.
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

      {/* 7. BEFORE YOU BUY FAQ (White Theme) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Before you buy
          </h2>
          <FaqAccordion items={WHATSAPP_FAQS} />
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
