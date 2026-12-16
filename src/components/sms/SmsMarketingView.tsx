"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, AlertTriangle } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  countSmsSegments,
  SMS_TICKETS,
  SMS_TYPE_LANES,
  SMS_DLT_STEPS,
  SMS_LEDGER,
  SMS_VS_RCS,
  SMS_FAQS,
} from "@/data/sms";

export function SmsMarketingView() {
  const [smsText, setSmsText] = useState(
    "Hi Aarav, your order #1042 is out for delivery. Track it at https://example.com"
  );
  const [varName, setVarName] = useState("Aarav");
  const [varOrder, setVarOrder] = useState("#1042");
  const [selectedHeaderPart, setSelectedHeaderPart] = useState<"prefix" | "id" | "suffix">("id");

  const seg = countSmsSegments(smsText);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SMS_FAQS.map((f) => ({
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

      {/* S1. DISPATCH HERO */}
      <section className="border-b border-[#E6ECF2] bg-[#FAF9F6] pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "SMS Messaging" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-lg border border-[#E6ECF2] bg-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
                BUSINESS SMS
              </span>

              <h1 className="mt-5 text-[clamp(36px,4.8vw,58px)] font-bold leading-[1.08] tracking-tight text-[#0B1B2E]">
                Short message. Straight to the phone.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                Send OTPs, order updates and offers through registered sender IDs and approved templates.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/book-a-demo"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#29D7A3] px-6 py-3 text-sm font-bold text-[#0B1B2E] hover:bg-[#22c493]"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#segment-counter"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[#0B1B2E] bg-white px-6 py-3 text-sm font-bold text-[#0B1B2E] hover:bg-[#F6F8FA]"
                >
                  Count my message
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-5 text-xs font-medium text-[#4A5A6E]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  No app needed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  Works on basic phones
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  DLT setup support
                </span>
              </div>
            </div>

            {/* Right: MessageTicket stream along dashed route line */}
            <div className="lg:col-span-6">
              <div className="relative space-y-4 border-l-2 border-dashed border-[#29D7A3] pl-6">
                {SMS_TICKETS.map((t) => (
                  <div
                    key={t.senderId}
                    className="rounded-lg border border-[#E6ECF2] bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6ECF2] pb-2 font-mono text-[11px]">
                      <span className="font-bold text-[#0B1B2E]">
                        {t.senderId} &bull; {t.type}
                      </span>
                      <span className="rounded bg-[#EEFBF7] px-2 py-0.5 font-semibold text-[#0F7A5A]">
                        {t.status} (Sample data)
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm text-[#0B1B2E]">{t.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S2. TYPE LANES */}
      <section className="border-b border-[#E6ECF2] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
            [01] &middot; MESSAGE CATEGORIES
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Three jobs. Three lanes.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SMS_TYPE_LANES.map((lane) => (
              <div
                key={lane.code}
                className="rounded-lg border border-[#E6ECF2] bg-[#FAF9F6] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#1B6FB5]">
                  {lane.code}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#0B1B2E]">{lane.name}</h3>
                <p className="mt-2 text-sm text-[#4A5A6E]">{lane.desc}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 font-mono text-xs text-[#4A5A6E]">
            Final category is decided by the registered template.
          </p>
        </div>
      </section>

      {/* S3. SEGMENT COUNTER */}
      <section id="segment-counter" className="border-b border-[#E6ECF2] bg-[#FAF9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
            [02] &middot; SEGMENT COUNTER
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Know the length before you send.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <textarea
                value={smsText}
                onChange={(e) => setSmsText(e.target.value)}
                rows={4}
                aria-label="SMS message text"
                className="w-full rounded-lg border border-[#E6ECF2] bg-white p-4 font-mono text-sm text-[#0B1B2E] focus:border-[#0F7A5A] focus:outline-none"
              />
              <p className="mt-2 font-mono text-xs text-[#4A5A6E]">
                Preview only; nothing is sent or stored.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-[#E6ECF2] bg-white p-4">
                <p className="font-mono text-[11px] text-[#4A5A6E]">Encoding</p>
                <p className="mt-1 text-lg font-bold text-[#0B1B2E]">{seg.encoding}</p>
              </div>
              <div className="rounded-lg border border-[#E6ECF2] bg-white p-4">
                <p className="font-mono text-[11px] text-[#4A5A6E]">Characters</p>
                <p className="mt-1 text-lg font-bold text-[#0B1B2E]">{seg.characters}</p>
              </div>
              <div className="rounded-lg border border-[#E6ECF2] bg-white p-4">
                <p className="font-mono text-[11px] text-[#4A5A6E]">SMS Parts</p>
                <p className="mt-1 text-lg font-bold text-[#0F7A5A]">{seg.parts}</p>
              </div>
              <div className="col-span-3 rounded-lg border border-[#E6ECF2] bg-white p-4 text-xs text-[#4A5A6E]">
                GSM-7: 160 chars (153 when split). Unicode (Hindi, Punjabi, emoji): 70 chars (67 when split).
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S4. TEMPLATE FILLER & HEADER DECODER */}
      <section className="border-b border-[#E6ECF2] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
            [03] &middot; TEMPLATES &amp; SENDER ID
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Approved text, your details.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Template Filler */}
            <div className="rounded-lg border border-[#E6ECF2] bg-[#FAF9F6] p-6">
              <p className="font-mono text-xs font-bold text-[#4A5A6E]">
                TEMPLATE VARIABLES (Sample data)
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={varName}
                  onChange={(e) => setVarName(e.target.value)}
                  aria-label="Customer name variable"
                  className="rounded-lg border border-[#E6ECF2] bg-white px-3 py-2 text-sm text-[#0B1B2E]"
                />
                <input
                  type="text"
                  value={varOrder}
                  onChange={(e) => setVarOrder(e.target.value)}
                  aria-label="Order ID variable"
                  className="rounded-lg border border-[#E6ECF2] bg-white px-3 py-2 text-sm text-[#0B1B2E]"
                />
              </div>
              <div className="mt-4 rounded-lg border border-[#E6ECF2] bg-white p-4 font-mono text-sm text-[#0B1B2E]">
                Hi <span className="bg-[#EEFBF7] px-1 font-bold text-[#0F7A5A]">{varName || "{#var#}"}</span>, your order{" "}
                <span className="bg-[#EEFBF7] px-1 font-bold text-[#0F7A5A]">{varOrder || "{#var#}"}</span> is out for delivery.
              </div>
            </div>

            {/* Header Decoder */}
            <div className="rounded-lg border border-[#E6ECF2] bg-[#FAF9F6] p-6">
              <p className="font-mono text-xs font-bold text-[#4A5A6E]">
                SAMPLE SENDER ID DECODER (Sample data)
              </p>
              <div className="mt-4 flex items-center gap-1 font-mono text-xl font-bold">
                <button
                  type="button"
                  onClick={() => setSelectedHeaderPart("prefix")}
                  className={`rounded-lg border px-3 py-2 ${
                    selectedHeaderPart === "prefix"
                      ? "border-[#29D7A3] bg-[#EEFBF7]"
                      : "border-[#E6ECF2] bg-white"
                  }`}
                >
                  XY
                </button>
                <span>-</span>
                <button
                  type="button"
                  onClick={() => setSelectedHeaderPart("id")}
                  className={`rounded-lg border px-3 py-2 ${
                    selectedHeaderPart === "id"
                      ? "border-[#29D7A3] bg-[#EEFBF7]"
                      : "border-[#E6ECF2] bg-white"
                  }`}
                >
                  BKFYTC
                </button>
                <span>-</span>
                <button
                  type="button"
                  onClick={() => setSelectedHeaderPart("suffix")}
                  className={`rounded-lg border px-3 py-2 ${
                    selectedHeaderPart === "suffix"
                      ? "border-[#29D7A3] bg-[#EEFBF7]"
                      : "border-[#E6ECF2] bg-white"
                  }`}
                >
                  S
                </button>
              </div>
              <p className="mt-4 text-sm text-[#4A5A6E]">
                {selectedHeaderPart === "prefix" && "Operator & telecom circle code."}
                {selectedHeaderPart === "id" && "6-character registered business sender ID."}
                {selectedHeaderPart === "suffix" && "Category suffix: S (Service), T (Transactional), P (Promotional)."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* S5. DLT CHECKLIST */}
      <section className="border-b border-[#E6ECF2] bg-[#FAF9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
            [04] &middot; DLT REGISTRATION
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Five steps to go live in India
          </h2>

          <div className="mt-8 divide-y divide-[#E6ECF2] rounded-lg border border-[#E6ECF2] bg-white">
            {SMS_DLT_STEPS.map((step, i) => (
              <div key={step} className="flex items-center gap-4 p-4 sm:p-5">
                <span className="font-mono text-xs font-bold text-[#0F7A5A]">
                  0{i + 1}
                </span>
                <span className="text-sm font-semibold text-[#0B1B2E] sm:text-base">
                  {step}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-xs text-[#4A5A6E]">
            Fees and approval times depend on the operator&apos;s DLT platform.
          </p>
        </div>
      </section>

      {/* S6. ROUTE TRACKER (The one dark section) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#29D7A3]">
            [05] &middot; DISPATCH ROUTE
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,42px)] font-bold">
            From your system to their screen.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-5">
            {[
              "Submitted",
              "Template & consent check",
              "Operator",
              "Handset",
              "Delivery report",
            ].map((node, i) => (
              <div
                key={node}
                className="rounded-lg border border-white/15 bg-white/5 p-4 font-mono text-xs"
              >
                <span className="text-[#29D7A3]">0{i + 1}</span>
                <p className="mt-1 font-bold text-white">{node}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-lg border border-amber-400/40 bg-amber-400/10 p-4 font-mono text-xs text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>Sample rejected ticket: &ldquo;Text does not match approved template&rdquo;</span>
          </div>
        </div>
      </section>

      {/* S7. USE CASE LEDGER */}
      <section className="border-b border-[#E6ECF2] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
            [06] &middot; USE CASE LEDGER
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Sample messages by industry
          </h2>

          <div className="mt-8 overflow-x-auto rounded-lg border border-[#E6ECF2]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E6ECF2] bg-[#FAF9F6] font-mono text-xs uppercase text-[#4A5A6E]">
                <tr>
                  <th className="px-5 py-3.5">Industry</th>
                  <th className="px-5 py-3.5">Type</th>
                  <th className="px-5 py-3.5">Sample message</th>
                  <th className="px-5 py-3.5">Goal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6ECF2]">
                {SMS_LEDGER.map((row) => (
                  <tr key={row.industry}>
                    <td className="px-5 py-4 font-bold text-[#0B1B2E]">{row.industry}</td>
                    <td className="px-5 py-4 font-mono text-xs text-[#1B6FB5]">{row.type}</td>
                    <td className="px-5 py-4 font-mono text-xs text-[#4A5A6E]">{row.message}</td>
                    <td className="px-5 py-4 text-[#0B1B2E]">{row.goal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* S8. CHANNEL TABLE */}
      <section className="border-b border-[#E6ECF2] bg-[#FAF9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
                [07] &middot; COMPARISON
              </span>
              <h2 className="mt-2 text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
                SMS or RCS? Choose by the job.
              </h2>
            </div>
            <Link
              href="/services/rcs-messaging"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B6FB5] hover:underline"
            >
              Explore RCS Messaging <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 overflow-x-auto rounded-lg border border-[#E6ECF2] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E6ECF2] bg-[#FAF9F6] font-mono text-xs uppercase text-[#4A5A6E]">
                <tr>
                  <th className="px-5 py-3.5">Feature</th>
                  <th className="px-5 py-3.5">SMS</th>
                  <th className="px-5 py-3.5">RCS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6ECF2]">
                {SMS_VS_RCS.map((r) => (
                  <tr key={r.feature}>
                    <td className="px-5 py-4 font-bold text-[#0B1B2E]">{r.feature}</td>
                    <td className="px-5 py-4 text-[#4A5A6E]">{r.sms}</td>
                    <td className="px-5 py-4 text-[#0B1B2E]">{r.rcs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* S9. FAQ INDEX */}
      <section className="border-b border-[#E6ECF2] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Frequently asked questions
          </h2>
          <FaqAccordion items={SMS_FAQS} />
        </div>
      </section>

      {/* S10. DISPATCH CTA */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-dashed border-[#0B1B2E]/30 bg-white p-8 sm:p-12 text-center">
            <h2 className="text-[clamp(28px,4vw,42px)] font-bold text-[#0B1B2E]">
              Ready to send your first approved message?
            </h2>
            <div className="mt-6">
              <Link
                href="/book-a-demo"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#29D7A3] px-7 py-3 text-sm font-bold text-[#0B1B2E] hover:bg-[#22c493]"
              >
                <span>Book a Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
