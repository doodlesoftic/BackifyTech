"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bell, Utensils, CheckCircle2, ArrowRight, Moon, Award } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  RUSH_HOURS,
  SAMPLE_MENU,
  OUTLET_TYPES,
  CHANNEL_MENU,
  OPENING_PLAN,
  HOUSE_FAQS,
} from "@/data/restaurant";

export function RestaurantAutomationView() {
  const [rushIdx, setRushIdx] = useState(2);
  const [partySize, setPartySize] = useState(4);
  const [timeSlot, setTimeSlot] = useState("8:00 PM");
  const [orderStatus, setOrderStatus] = useState<"New" | "Preparing" | "Ready">("Preparing");
  const [outletIdx, setOutletIdx] = useState(0);
  const [bookingsIn, setBookingsIn] = useState("");
  const [noShowIn, setNoShowIn] = useState("");
  const [billIn, setBillIn] = useState("");
  const [reductionIn, setReductionIn] = useState("");

  const bNum = Number(bookingsIn);
  const nsNum = Number(noShowIn);
  const billNum = Number(billIn);
  const redNum = Number(reductionIn);
  const validCalc =
    bookingsIn.trim() !== "" &&
    noShowIn.trim() !== "" &&
    billIn.trim() !== "" &&
    reductionIn.trim() !== "" &&
    bNum >= 0 &&
    nsNum >= 0 &&
    nsNum <= 100 &&
    billNum >= 0 &&
    redNum >= 0 &&
    redNum <= 100;

  const savedEstimate = validCalc
    ? Math.round(bNum * (nsNum / 100) * (redNum / 100) * billNum)
    : 0;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOUSE_FAQS.map((f) => ({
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

      {/* S1. SERVICE HERO */}
      <section className="bg-[#FAF8F4] pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Restaurant and Cafe Automation" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#E6ECF2] bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
                <Utensils className="h-3.5 w-3.5" />
                FOR RESTAURANTS AND CAFES
              </span>

              <h1 className="mt-5 text-[clamp(36px,4.8vw,58px)] font-bold leading-[1.08] tracking-tight text-[#0B1B2E]">
                Full tables. Fewer missed messages.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                Automate reservations, order updates and guest follow-ups on WhatsApp, SMS and AI calls, while your team looks after the floor.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/book-a-demo"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
                >
                  <Bell className="h-4 w-4" />
                  <span>Book a Demo</span>
                </Link>
                <a
                  href="#booking-sim"
                  className="inline-flex min-h-[48px] items-center rounded-xl border border-[#E6ECF2] bg-white px-6 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#F6F8FA]"
                >
                  Try a booking
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-5 text-xs font-medium text-[#4A5A6E]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  Table booking
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  Order updates
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  Staff handover
                </span>
              </div>
            </div>

            {/* Right: Floor Plan & Incoming Requests */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-[460px] rounded-[20px] border border-[#E6ECF2] bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-3 text-xs">
                  <span className="font-bold text-[#0B1B2E]">Live Floor Plan (Sample data)</span>
                  <span className="text-[#0F7A5A] font-semibold">Evening Service</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
                  {[
                    { id: "T1", status: "Seated" },
                    { id: "T2", status: "Reserved" },
                    { id: "T3", status: "Free" },
                    { id: "T4", status: "Reserved" },
                    { id: "T5", status: "Free" },
                    { id: "T6", status: "Seated" },
                  ].map((t) => (
                    <div
                      key={t.id}
                      className={`rounded-xl border p-3 ${
                        t.status === "Reserved"
                          ? "border-[#29D7A3] bg-[#EEFBF7]"
                          : t.status === "Seated"
                          ? "border-[#4FAEF0] bg-[#EFF8FE]"
                          : "border-[#E6ECF2] bg-[#FAF8F4]"
                      }`}
                    >
                      <p className="font-bold text-[#0B1B2E]">{t.id}</p>
                      <p className="text-[10px] text-[#4A5A6E]">{t.status}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S2. RUSH HOUR TIMELINE */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
            FIRST COURSE &middot; RUSH HOURS
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
            A busy day, hour by hour.
          </h2>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {RUSH_HOURS.map((rh, idx) => (
              <button
                key={rh.time}
                type="button"
                onClick={() => setRushIdx(idx)}
                className={`rounded-xl px-4 py-2 text-xs font-bold ${
                  rushIdx === idx
                    ? "bg-[#29D7A3] text-[#0B1B2E]"
                    : "border border-[#E6ECF2] bg-[#FAF8F4] text-[#4A5A6E]"
                }`}
              >
                {rh.time} &bull; {rh.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 text-left md:grid-cols-2 rounded-[20px] border border-[#E6ECF2] bg-[#FAF8F4] p-6">
            <div className="rounded-xl bg-white p-5 border border-[#E6ECF2]">
              <p className="text-xs font-bold uppercase text-[#4A5A6E]">The Problem</p>
              <p className="mt-2 text-sm font-medium text-[#0B1B2E]">{RUSH_HOURS[rushIdx].problem}</p>
            </div>
            <div className="rounded-xl bg-[#EEFBF7] p-5 border border-[#29D7A3]/40">
              <p className="text-xs font-bold uppercase text-[#0F7A5A]">Automated Response</p>
              <p className="mt-2 text-sm font-medium text-[#0B1B2E]">{RUSH_HOURS[rushIdx].fix}</p>
            </div>
          </div>
        </div>
      </section>

      {/* S3. BOOKING SIMULATOR */}
      <section id="booking-sim" className="bg-[#FAF8F4] py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
            SECOND COURSE &middot; RESERVATIONS
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
            Book a table in the chat.
          </h2>

          <div className="mt-8 rounded-[20px] border border-[#E6ECF2] bg-white p-6 sm:p-8 text-left">
            <div className="flex flex-wrap gap-4 justify-between items-center">
              <div className="flex gap-2">
                {[2, 4, 6].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPartySize(n)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                      partySize === n ? "bg-[#29D7A3] text-[#0B1B2E]" : "bg-[#FAF8F4] text-[#4A5A6E]"
                    }`}
                  >
                    {n} Guests
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                {["7:30 PM", "8:00 PM", "9:00 PM"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeSlot(t)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                      timeSlot === t ? "bg-[#4FAEF0] text-[#0B1B2E]" : "bg-[#FAF8F4] text-[#4A5A6E]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div aria-live="polite" className="mt-6 rounded-xl bg-[#EEFBF7] p-4 text-sm text-[#0B1B2E]">
              <strong>Demo only:</strong> Table for {partySize} at {timeSlot} confirmed! Reminder scheduled 2 hours before arrival.
            </div>
          </div>
        </div>
      </section>

      {/* S4. MENU CHAT & ORDER SLIP */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
            Order, confirm, track.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[20px] border border-[#E6ECF2] bg-[#FAF8F4] p-6">
              <p className="text-xs font-bold uppercase text-[#4A5A6E]">Sample Menu (Sample data)</p>
              <div className="mt-4 space-y-3">
                {SAMPLE_MENU.map((m) => (
                  <div key={m.id} className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#0B1B2E]">{m.name}</span>
                    <span className="tabular-nums font-bold text-[#0F7A5A]">&#8377;{m.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border border-[#E6ECF2] bg-[#FAF8F4] p-6">
              <p className="text-xs font-bold uppercase text-[#4A5A6E]">Order Slip #204</p>
              <div className="mt-4 flex gap-2">
                {(["New", "Preparing", "Ready"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setOrderStatus(s)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                      orderStatus === s ? "bg-[#29D7A3] text-[#0B1B2E]" : "bg-white text-[#4A5A6E]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs text-[#0B1B2E]">
                Status: <strong>{orderStatus}</strong> &bull; Guest receives automatic pickup/dispatch alert.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* S5. GUEST RETURN & S6. CHANNEL MENU & S7. OUTLET SWITCHER */}
      <section className="bg-[#FAF8F4] py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-[20px] border border-[#E6ECF2] bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F7A5A]">
                <Award className="h-4 w-4" /> Guest Loyalty &amp; Reviews
              </span>
              <p className="mt-2 text-sm text-[#4A5A6E]">
                Visit stamps and birthday offers sent only with consent. Every guest gets the same public review link, and unhappy guests can reach the manager privately.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0B1B2E]">Channel Menu</h2>
            <div className="mt-6 space-y-3">
              {CHANNEL_MENU.map((c) => (
                <Link
                  key={c.name}
                  href={c.href}
                  className="flex items-center justify-between rounded-xl border border-[#E6ECF2] bg-white p-4 hover:border-[#29D7A3]"
                >
                  <span className="font-bold text-[#0B1B2E]">{c.name}</span>
                  <span className="text-sm text-[#4A5A6E]">{c.use}</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0B1B2E]">By Outlet Type</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {OUTLET_TYPES.map((o, i) => (
                <button
                  key={o.name}
                  type="button"
                  onClick={() => setOutletIdx(i)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold ${
                    outletIdx === i ? "bg-[#4FAEF0] text-[#0B1B2E]" : "bg-white text-[#4A5A6E] border border-[#E6ECF2]"
                  }`}
                >
                  {o.name}
                </button>
              ))}
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {OUTLET_TYPES[outletIdx].items.map((it) => (
                <li key={it} className="rounded-xl border border-[#E6ECF2] bg-white p-4 text-sm font-semibold text-[#0B1B2E]">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* S8. EVENING SERVICE (The one dark section) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#29D7A3]">
            <Moon className="h-4 w-4" /> Evening Service
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold">
            Closed for the night. Still answering.
          </h2>
          <p className="mt-4 text-sm text-slate-300 sm:text-base">
            Answers routine questions on hours, location, parking and party bookings overnight. Allergy or special diet questions go straight to a staff member, never answered by guesswork.
          </p>
        </div>
      </section>

      {/* S9. NO-SHOW CALCULATOR */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B1B2E]">Estimate no-show savings</h2>
          <p className="mt-1 text-xs text-[#4A5A6E]">
            Formula: bookings &times; no-show rate &times; assumed reduction &times; average bill.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <input type="number" min={0} placeholder="Monthly bookings" value={bookingsIn} onChange={(e) => setBookingsIn(e.target.value)} className="rounded-xl border border-[#E6ECF2] px-3 py-2 text-sm" />
            <input type="number" min={0} max={100} placeholder="No-show rate (%)" value={noShowIn} onChange={(e) => setNoShowIn(e.target.value)} className="rounded-xl border border-[#E6ECF2] px-3 py-2 text-sm" />
            <input type="number" min={0} placeholder="Avg bill (INR)" value={billIn} onChange={(e) => setBillIn(e.target.value)} className="rounded-xl border border-[#E6ECF2] px-3 py-2 text-sm" />
            <input type="number" min={0} max={100} placeholder="Reduction (%)" value={reductionIn} onChange={(e) => setReductionIn(e.target.value)} className="rounded-xl border border-[#E6ECF2] px-3 py-2 text-sm" />
          </div>
          {validCalc && (
            <div className="mt-5 rounded-xl border border-[#29D7A3] bg-[#EEFBF7] p-4">
              <p className="tabular-nums text-xl font-bold text-[#0B1B2E]">&#8377;{savedEstimate.toLocaleString("en-IN")} / month</p>
              <p className="text-xs text-[#0F7A5A]">Your estimate, not a promise.</p>
            </div>
          )}
        </div>
      </section>

      {/* S10. OPENING PLAN & S11. HOUSE FAQ */}
      <section className="bg-[#FAF8F4] py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="mb-6 text-2xl font-bold text-[#0B1B2E]">Opening Plan</h2>
            <div className="space-y-2.5">
              {OPENING_PLAN.map((step, i) => (
                <div key={step} className="rounded-xl border border-[#E6ECF2] bg-white p-4 text-sm font-semibold text-[#0B1B2E]">
                  <span className="text-[#0F7A5A] mr-3">0{i + 1}</span>
                  {step}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-6 text-2xl font-bold text-[#0B1B2E]">House FAQ</h2>
            <FaqAccordion items={HOUSE_FAQS} />
          </div>
        </div>
      </section>

      {/* S12. RESERVE CTA */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[760px] px-4 text-center">
          <div className="rounded-[20px] border border-[#E6ECF2] bg-[#FAF8F4] p-8 sm:p-12">
            <h2 className="text-[clamp(28px,4vw,42px)] font-bold text-[#0B1B2E]">
              Save a table for your demo.
            </h2>
            <div className="mt-6">
              <Link
                href="/book-a-demo"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#29D7A3] px-8 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
              >
                <Bell className="h-4 w-4" />
                <span>Book a Demo</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
