"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Scissors, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChannelIcon } from "@/components/ChannelIcon";

export function SalonsSpasView() {
  const [service, setService] = useState("Hair Spa");

  return (
    <>
      {/* Hero */}
      <section className="bg-[#EEFBF7]/60 pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Industries", href: "/industries" },
              { label: "Salons and Spas" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#29D7A3]/40 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
                <Scissors className="h-3.5 w-3.5" />
                BOOKING MESSAGES FOR SALONS &amp; SPAS
              </span>

              <h1 className="mt-5 text-[clamp(34px,4.5vw,56px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
                Keep the appointment book moving
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                Let clients request slots, get reminders and hear about relevant packages through WhatsApp, Instagram and SMS.
              </p>

              <div className="mt-8">
                <Link
                  href="/book-a-demo?industry=Salons%20and%20Spas"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right: Interactive Salon Slot Preview */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-[420px] rounded-2xl border border-[#E6ECF2] bg-white p-6 shadow-lg">
                <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-3">
                  <div className="flex items-center gap-2">
                    <ChannelIcon channel="instagram" className="h-5 w-5" />
                    <span className="text-xs font-bold text-[#0B1B2E]">ZenithSpa Studio</span>
                  </div>
                  <span className="text-[10px] font-medium text-[#4A5A6E]">Sample data</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Hair Spa", "Facial", "Manicure"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setService(s)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                        service === s
                          ? "bg-[#29D7A3] text-[#0B1B2E]"
                          : "border border-[#E6ECF2] bg-[#F6F8FA] text-[#4A5A6E]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <div className="mt-4 rounded-xl bg-[#EEFBF7] p-4 text-xs text-[#0B1B2E]">
                  <p className="font-bold text-[#0F7A5A]">Slot Request</p>
                  <p className="mt-1">
                    <strong>{service}</strong> is open this Saturday at 4:00 PM with Riya. Tap to confirm!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journeys */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B1B2E] sm:text-3xl">Salon Journeys</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Service list and price enquiry.",
              "Slot request and reminder.",
              "Aftercare tips.",
              "Rebooking nudge and member offers.",
            ].map((j) => (
              <div key={j} className="rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6">
                <Sparkles className="h-5 w-5 text-[#0F7A5A]" />
                <p className="mt-4 text-base font-bold text-[#0B1B2E]">{j}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {["WhatsApp", "Instagram", "SMS"].map((ch) => (
              <div
                key={ch}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-white px-4 py-2 text-sm font-semibold text-[#0B1B2E]"
              >
                <ChannelIcon channel={ch} className="h-4 w-4" />
                <span>{ch}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
