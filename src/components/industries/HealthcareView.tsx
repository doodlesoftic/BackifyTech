"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Stethoscope, ShieldCheck, Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChannelIcon } from "@/components/ChannelIcon";

export function HealthcareView() {
  const [slot, setSlot] = useState("Thu 10:30 AM");

  return (
    <>
      {/* Hero */}
      <section className="bg-[#EFF8FE]/60 pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Industries", href: "/industries" },
              { label: "Healthcare" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#4FAEF0]/40 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
                <Stethoscope className="h-3.5 w-3.5" />
                PATIENT MESSAGING FOR CLINICS
              </span>

              <h1 className="mt-5 text-[clamp(34px,4.5vw,56px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
                Clearer communication before and after the visit
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                Front desks spend the day repeating timings, and missed appointments leave gaps. Automate appointment requests, reminders and follow-ups with consent-based messaging.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/book-a-demo?industry=Healthcare"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right: Interactive Clinic Reschedule Card */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-[420px] rounded-2xl border border-[#E6ECF2] bg-white p-6 shadow-lg">
                <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-3">
                  <div className="flex items-center gap-2">
                    <ChannelIcon channel="whatsapp" className="h-5 w-5" />
                    <span className="text-xs font-bold text-[#0B1B2E]">AuraClinic Desk</span>
                  </div>
                  <span className="text-[10px] font-medium text-[#4A5A6E]">Sample data</span>
                </div>

                <div className="mt-4 rounded-xl bg-[#EFF8FE] p-4 text-xs text-[#0B1B2E]">
                  <p className="font-bold text-[#1B6FB5]">Visit Reminder</p>
                  <p className="mt-1">
                    Your visit with Dr. Mehta is set for <strong>{slot}</strong>. Need another time?
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Thu 10:30 AM", "Fri 4:00 PM", "Sat 11:00 AM"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        slot === s
                          ? "border-[#29D7A3] bg-[#EEFBF7] text-[#0F7A5A]"
                          : "border-[#E6ECF2] bg-white text-[#4A5A6E]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journeys */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B1B2E] sm:text-3xl">Patient Journeys</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Appointment requests & rescheduling",
                desc: "Patients pick or move a slot in chat without waiting on a phone queue.",
              },
              {
                title: "Visit reminders & preparation notes",
                desc: "Send clinic timings, location pins, and basic prep instructions ahead of the visit.",
              },
              {
                title: "Follow-up & feedback messages",
                desc: "Check in politely after the appointment and collect feedback.",
              },
            ].map((j) => (
              <div key={j.title} className="rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6">
                <Calendar className="h-5 w-5 text-[#1B6FB5]" />
                <h3 className="mt-4 text-lg font-bold text-[#0B1B2E]">{j.title}</h3>
                <p className="mt-2 text-sm text-[#4A5A6E]">{j.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {["WhatsApp", "SMS", "AI Voice Call"].map((ch) => (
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

      {/* Dark Compliance Section */}
      <section className="bg-[#0B1B2E] py-16 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#29D7A3]">
            <ShieldCheck className="h-4 w-4" />
            <span>Care with patient data</span>
          </div>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            Collect only what is needed, limit staff access and avoid sensitive details in promotional messages. Automated chat must not give diagnosis or emergency advice. Messaging platform policies restrict some health content.
          </p>
        </div>
      </section>
    </>
  );
}
