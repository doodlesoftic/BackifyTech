"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Phone,
  MapPin,
  ExternalLink,
  SlidersHorizontal,
  AlertCircle,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RcsPhone } from "@/components/rcs/RcsPhone";
import {
  RCS_USE_CASES,
  RCS_TIMELINE,
  RCS_FAQS,
  type RcsMessageData,
} from "@/data/rcs";

export function RcsMessagingView() {
  const [morphPct, setMorphPct] = useState(65);
  const [builderMode, setBuilderMode] = useState<"text" | "rich" | "carousel">("rich");
  const [builderTitle, setBuilderTitle] = useState("Weekend Studio Edit — 20% Off");
  const [builderReplies, setBuilderReplies] = useState<string[]>([
    "Shop Now",
    "View Sizes",
  ]);
  const [activeIndustry, setActiveIndustry] = useState(0);

  const toggleReply = (label: string) => {
    setBuilderReplies((prev) =>
      prev.includes(label)
        ? prev.filter((r) => r !== label)
        : prev.length < 4
        ? [...prev, label]
        : prev
    );
  };

  const builderData: RcsMessageData = {
    brand: "BackifyTech Demo",
    title: builderTitle || "Weekend Studio Edit",
    body: "Tap a button below to explore the collection or speak with our team.",
    imageLabel: "Branded Rich Card",
    buttons: builderReplies,
    mode: builderMode,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: RCS_FAQS.map((f) => ({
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

      {/* S1. SIGNAL HERO (Centered, Sky-to-Mint mesh + Signal Rings) */}
      <section className="relative overflow-hidden bg-[#F4F9FF] pt-10 pb-20 lg:pt-16 lg:pb-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: "radial-gradient(#4FAEF0 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #4FAEF0 0%, transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute top-24 right-1/4 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #29D7A3 0%, transparent 70%)" }}
        />

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "RCS Messaging" },
            ]}
          />

          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#4FAEF0]/40 bg-white px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1B6FB5]">
              RCS BUSINESS MESSAGING
            </span>

            <h1 className="mt-6 text-[clamp(36px,5vw,62px)] font-bold leading-[1.08] tracking-tight text-[#0B1B2E]">
              Your SMS inbox,{" "}
              <span className="brand-gradient-text">now with your brand on it.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
              Send verified, image-rich messages with tappable buttons to your opted-in customers, right in their phone&apos;s messaging app.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-a-demo"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#4FAEF0] px-7 py-3 text-base font-semibold text-[#0B1B2E] transition-all hover:bg-[#3b9ee3]"
              >
                <span>Book a Demo</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#rcs-builder"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#E6ECF2] bg-white px-6 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#F6F8FA]"
              >
                Try the preview
              </a>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-5 text-xs font-medium text-[#4A5A6E]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#1B6FB5]" />
                Verified sender
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#1B6FB5]" />
                Rich cards and buttons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#1B6FB5]" />
                SMS fallback
              </span>
            </div>
          </div>

          {/* Center RcsPhone with Signal Rings */}
          <div className="relative mx-auto mt-14 max-w-[420px]">
            <div className="pointer-events-none absolute inset-0 -m-6 rounded-full border border-[#4FAEF0]/25" />
            <div className="pointer-events-none absolute inset-0 -m-12 rounded-full border border-[#29D7A3]/20" />
            <RcsPhone data={RCS_USE_CASES[0].message} />
          </div>
        </div>
      </section>

      {/* S2. MESSAGE MORPH (Before/After SMS -> RCS) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
              01 / MESSAGE UPGRADE
            </span>
            <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
              Drag to see <span className="brand-gradient-text">the upgrade.</span>
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-[840px] rounded-3xl border border-[#E6ECF2] bg-[#F4F9FF] p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-4">
              <span className="text-xs font-bold text-[#4A5A6E]">Plain SMS</span>
              <input
                type="range"
                min={0}
                max={100}
                value={morphPct}
                onChange={(e) => setMorphPct(Number(e.target.value))}
                aria-label="Compare plain SMS and branded RCS"
                className="h-2 flex-1 cursor-pointer accent-[#4FAEF0]"
              />
              <span className="text-xs font-bold text-[#1B6FB5]">Branded RCS</span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div
                className={`rounded-2xl border border-[#E6ECF2] bg-white p-5 transition-opacity ${
                  morphPct > 70 ? "opacity-50" : "opacity-100"
                }`}
              >
                <p className="font-mono text-[10px] font-bold uppercase text-[#4A5A6E]">
                  Before: Plain SMS (Sample data)
                </p>
                <p className="mt-3 rounded-xl bg-[#F6F8FA] p-3.5 text-xs leading-relaxed text-[#4A5A6E]">
                  VM-SHOP: Weekend sale 20% off. Visit https://example.com/sale/ref=sms123
                </p>
              </div>

              <div
                className={`rounded-2xl border border-[#4FAEF0] bg-white p-5 shadow-md transition-opacity ${
                  morphPct < 30 ? "opacity-50" : "opacity-100"
                }`}
              >
                <p className="font-mono text-[10px] font-bold uppercase text-[#1B6FB5]">
                  After: Verified RCS (Sample data)
                </p>
                <div className="mt-3 rounded-xl border border-[#E6ECF2] bg-[#F4F9FF] p-3.5 text-xs">
                  <p className="font-bold text-[#0B1B2E]">VerveCart &bull; Verified</p>
                  <p className="mt-1 text-[#4A5A6E]">Weekend Studio Edit — 20% Off</p>
                  <div className="mt-2.5 flex gap-2">
                    <span className="rounded-lg bg-[#4FAEF0] px-3 py-1 text-[11px] font-bold text-[#0B1B2E]">
                      Shop Now
                    </span>
                    <span className="rounded-lg border border-[#E6ECF2] bg-white px-3 py-1 text-[11px] font-semibold text-[#0B1B2E]">
                      View Sizes
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S3. BENTO GRID: What you can send */}
      <section className="bg-[#F4F9FF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
            02 / CAPABILITIES
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
            What you can send with RCS
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
            <div className="md:col-span-3 rounded-3xl border border-[#E6ECF2] bg-white p-6">
              <ShieldCheck className="h-6 w-6 text-[#1B6FB5]" />
              <h3 className="mt-4 text-lg font-bold text-[#0B1B2E]">Verified brand profile</h3>
              <p className="mt-1.5 text-sm text-[#4A5A6E]">
                Display your business name, logo, and verification tick, subject to review.
              </p>
            </div>

            <div className="md:col-span-3 rounded-3xl border border-[#E6ECF2] bg-white p-6">
              <Sparkles className="h-6 w-6 text-[#0F7A5A]" />
              <h3 className="mt-4 text-lg font-bold text-[#0B1B2E]">Rich card</h3>
              <p className="mt-1.5 text-sm text-[#4A5A6E]">
                Combine high-resolution product images, titles, and descriptions in one card.
              </p>
            </div>

            <div className="md:col-span-4 rounded-3xl border border-[#E6ECF2] bg-white p-6">
              <SlidersHorizontal className="h-6 w-6 text-[#1B6FB5]" />
              <h3 className="mt-4 text-lg font-bold text-[#0B1B2E]">Swipeable product carousel</h3>
              <p className="mt-1.5 text-sm text-[#4A5A6E]">
                Let customers swipe through multiple products or offers without leaving their messaging app.
              </p>
            </div>

            <div className="md:col-span-2 rounded-3xl border border-[#E6ECF2] bg-white p-6">
              <h3 className="text-lg font-bold text-[#0B1B2E]">Suggested replies</h3>
              <p className="mt-1.5 text-sm text-[#4A5A6E]">
                Up to 4 tap-to-reply chips that guide the conversation.
              </p>
            </div>

            <div className="md:col-span-3 rounded-3xl border border-[#E6ECF2] bg-white p-6">
              <div className="flex gap-2 text-[#1B6FB5]">
                <ExternalLink className="h-5 w-5" />
                <Phone className="h-5 w-5" />
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0B1B2E]">Action buttons</h3>
              <p className="mt-1.5 text-sm text-[#4A5A6E]">
                Buttons to open a link, dial your team, or view your store location.
              </p>
            </div>

            <div className="md:col-span-3 rounded-3xl border border-[#E6ECF2] bg-white p-6">
              <h3 className="text-lg font-bold text-[#0B1B2E]">Delivery and read status</h3>
              <p className="mt-1.5 text-sm text-[#4A5A6E]">
                Track delivery and interaction reporting where supported by the handset and network.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* S4. CAMPAIGN BUILDER (Interactive) */}
      <section id="rcs-builder" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
              03 / INTERACTIVE BUILDER
            </span>
            <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
              Build a message. <span className="brand-gradient-text">See it instantly.</span>
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-[1040px] rounded-3xl border border-[#E6ECF2] bg-[#F4F9FF] p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5A6E] mb-2">
                    Message format
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["text", "rich", "carousel"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setBuilderMode(m)}
                        className={`rounded-xl border px-3 py-2 text-xs font-bold capitalize ${
                          builderMode === m
                            ? "border-[#4FAEF0] bg-[#4FAEF0] text-[#0B1B2E]"
                            : "border-[#E6ECF2] bg-white text-[#4A5A6E]"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="rcs-headline" className="block text-xs font-bold uppercase tracking-wider text-[#4A5A6E] mb-2">
                    Headline
                  </label>
                  <input
                    id="rcs-headline"
                    type="text"
                    value={builderTitle}
                    onChange={(e) => setBuilderTitle(e.target.value)}
                    className="w-full rounded-xl border border-[#E6ECF2] bg-white px-4 py-2.5 text-sm text-[#0B1B2E] focus:border-[#4FAEF0] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#4A5A6E] mb-2">
                    Suggested replies (up to 4)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {["Shop Now", "View Sizes", "Call Store", "Track Order"].map((chip) => {
                      const selected = builderReplies.includes(chip);
                      return (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => toggleReply(chip)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                            selected
                              ? "border-[#29D7A3] bg-[#29D7A3] text-[#0B1B2E]"
                              : "border-[#E6ECF2] bg-white text-[#4A5A6E]"
                          }`}
                        >
                          {chip}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <RcsPhone data={builderData} label="Preview only" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S5. USE CASE SWITCHER */}
      <section className="bg-[#F4F9FF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
              04 / USE CASES
            </span>
            <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
              Built for every industry
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {RCS_USE_CASES.map((uc, idx) => (
                <button
                  key={uc.industry}
                  type="button"
                  onClick={() => setActiveIndustry(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    activeIndustry === idx
                      ? "bg-[#4FAEF0] text-[#0B1B2E]"
                      : "border border-[#E6ECF2] bg-white text-[#4A5A6E]"
                  }`}
                >
                  {uc.industry}
                </button>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-10 grid max-w-[920px] grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E6ECF2] bg-white p-6">
              <p className="font-mono text-xs font-bold uppercase text-[#1B6FB5]">
                {RCS_USE_CASES[activeIndustry].industry}
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#0B1B2E]">
                {RCS_USE_CASES[activeIndustry].goal}
              </h3>
              <p className="mt-3 text-sm text-[#4A5A6E]">
                Every message includes an automatic SMS fallback for handsets or networks that do not support RCS.
              </p>
            </div>
            <div>
              <RcsPhone data={RCS_USE_CASES[activeIndustry].message} />
            </div>
          </div>
        </div>
      </section>

      {/* S6. FALLBACK ROUTER (The one dark section) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#4FAEF0]">
            05 / FALLBACK ROUTING
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold">
            Not RCS-ready? <span className="text-[#29D7A3]">The message still has a route.</span>
          </h2>

          <div className="mx-auto mt-12 grid max-w-[960px] grid-cols-1 items-center gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <p className="font-mono text-xs text-[#4FAEF0]">STEP 1</p>
              <p className="mt-2 text-base font-bold">Opted-in contact list</p>
            </div>
            <div className="rounded-2xl border border-[#4FAEF0]/50 bg-[#4FAEF0]/10 p-6">
              <p className="font-mono text-xs text-[#4FAEF0]">STEP 2</p>
              <p className="mt-2 text-base font-bold">Capability check</p>
            </div>
            <div className="space-y-3">
              <div className="rounded-2xl border border-[#29D7A3]/50 bg-[#29D7A3]/15 p-4">
                <p className="text-xs font-bold text-[#29D7A3]">RCS Available &rarr; Rich Card</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                <p className="text-xs font-bold text-slate-200">Not Available &rarr; SMS Fallback</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S7. REACH NOTICE */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 rounded-2xl border border-[#4FAEF0]/40 bg-[#EFF8FE] p-6">
            <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#1B6FB5]" />
            <div className="space-y-1.5 text-sm text-[#0B1B2E]">
              <p className="font-semibold">
                RCS reach depends on the phone, messaging app, settings and mobile network.
              </p>
              <p className="text-[#4A5A6E]">
                On iPhone in India, support varies by carrier. We plan SMS fallback for those who can&apos;t receive RCS.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* S8. LAUNCH TIMELINE */}
      <section className="bg-[#F4F9FF] py-16 lg:py-24">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
            06 / LAUNCH TIMELINE
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            From brand check to first campaign
          </h2>

          <div className="mt-10 space-y-4">
            {RCS_TIMELINE.map((t) => (
              <div key={t.step} className="flex items-start gap-4 rounded-2xl border border-[#E6ECF2] bg-white p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4FAEF0] text-xs font-bold text-[#0B1B2E]">
                  {t.step}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#0B1B2E]">{t.title}</h3>
                  <p className="mt-1 text-sm text-[#4A5A6E]">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#4A5A6E]">
            Approval time depends on the carrier and provider.
          </p>
        </div>
      </section>

      {/* S9. FAQ COLUMNS */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Frequently asked questions
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {RCS_FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-[#E6ECF2] bg-[#F4F9FF] p-6">
                <h3 className="text-base font-bold text-[#0B1B2E]">{f.q}</h3>
                <p className="mt-2 text-sm text-[#4A5A6E]">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S10. SIGNAL CTA */}
      <section className="bg-gradient-to-br from-[#EFF8FE] via-white to-[#EEFBF7] py-16 lg:py-24 border-t border-[#E6ECF2]">
        <div className="mx-auto max-w-[800px] px-4 text-center">
          <h2 className="text-[clamp(30px,4vw,46px)] font-bold text-[#0B1B2E]">
            Put your brand name in the inbox.
          </h2>
          <div className="mt-8">
            <Link
              href="/book-a-demo"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#4FAEF0] px-8 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#3b9ee3]"
            >
              <span>Book a Demo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
