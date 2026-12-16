"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  PhoneCall,
  Play,
  Pause,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  SAMPLE_CALL_LINES,
  SCENARIO_DIAL_ITEMS,
  STICKY_STAGES,
  BRANCH_REPLIES,
  SETUP_PATH_STEPS,
  VOICE_FAQS,
} from "@/data/aiCalling";

export function AiCallingView() {
  const [playing, setPlaying] = useState(false);
  const [lineIdx, setLineIdx] = useState(0);
  const [activeScenario, setActiveScenario] = useState(0);
  const [activeBranch, setActiveBranch] = useState(0);
  const [scriptGoal, setScriptGoal] = useState("Lead follow-up");
  const [scriptBiz, setScriptBiz] = useState("BackifyTech Store");
  const [scriptLang, setScriptLang] = useState<"English" | "Hindi" | "Punjabi">("English");

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setLineIdx((prev) => {
        if (prev + 1 >= SAMPLE_CALL_LINES.length) {
          setPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [playing]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: VOICE_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const scriptOpening =
    scriptLang === "English"
      ? `Hello, this is an automated assistant calling from ${scriptBiz || "our team"} regarding ${scriptGoal.toLowerCase()}. Is this a good time to talk?`
      : scriptLang === "Hindi"
      ? `Namaste, main ${scriptBiz || "team"} ki taraf se ek automated assistant bol raha hoon. Kya abhi baat karne ka sahi samay hai?`
      : `Sat Sri Akal, main ${scriptBiz || "team"} vallon ik automated assistant bol riha haan. Ki hun gal karan da sahi sama hai?`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* S1. CALL HERO (Centered) */}
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "AI Calling" },
            ]}
          />

          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-[#EFF8FE] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
              <PhoneCall className="h-3.5 w-3.5" />
              AI VOICE CALLING
            </span>

            <h1 className="mt-6 text-[clamp(36px,5vw,60px)] font-bold leading-[1.08] tracking-tight text-[#0B1B2E]">
              Calls that talk, listen and{" "}
              <span className="brand-gradient-text">pass it on.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
              Use an AI voice agent for lead follow-up, reminders and confirmations, with handover to your team when needed.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-a-demo"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
              >
                <PhoneCall className="h-4 w-4 transition-transform group-hover:-rotate-12" />
                <span>Book a Demo</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setLineIdx(0);
                  setPlaying(true);
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E6ECF2] bg-white px-6 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#F6F8FA]"
              >
                <Play className="h-4 w-4 text-[#1B6FB5]" />
                <span>Hear a sample</span>
              </button>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-5 text-xs font-medium text-[#4A5A6E]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                Consent-based calling
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                Human handover
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                Call summaries
              </span>
            </div>
          </div>

          {/* CallPlayer with WaveLine */}
          <div className="mx-auto mt-12 max-w-[780px] rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6ECF2] pb-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause sample call" : "Play sample call"}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#4FAEF0] text-[#0B1B2E] transition-transform hover:scale-105"
                >
                  {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                </button>
                <div>
                  <p className="text-sm font-bold text-[#0B1B2E]">Sample Call Transcript</p>
                  <p className="tabular-nums text-xs text-[#4A5A6E]">
                    {SAMPLE_CALL_LINES[lineIdx].time} / 00:26 &bull; Sample data
                  </p>
                </div>
              </div>

              {/* WaveLine */}
              <div className="flex items-center gap-1 h-7" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => (
                  <span
                    key={bar}
                    className={`w-1 rounded-full bg-[#4FAEF0] transition-all ${
                      playing ? "animate-wave-bar h-full" : "h-2 opacity-50"
                    }`}
                    style={{ animationDelay: `${bar * 110}ms` }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {SAMPLE_CALL_LINES.map((l, idx) => {
                const isAi = l.speaker === "AI";
                const active = idx === lineIdx;
                return (
                  <button
                    key={l.time}
                    type="button"
                    onClick={() => setLineIdx(idx)}
                    className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition-all ${
                      active
                        ? "bg-white shadow-xs ring-1 ring-[#4FAEF0]"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <span className="tabular-nums text-xs font-bold text-[#4A5A6E] pt-0.5">
                      {l.time}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        isAi
                          ? "bg-[#EFF8FE] text-[#1B6FB5]"
                          : "bg-[#EEFBF7] text-[#0F7A5A]"
                      }`}
                    >
                      {l.speaker}
                    </span>
                    <span className="text-sm text-[#0B1B2E]">{l.text}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* S2. SCENARIO DIAL */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
              What should the call get done?
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {SCENARIO_DIAL_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveScenario(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    activeScenario === idx
                      ? "bg-[#29D7A3] text-[#0B1B2E]"
                      : "border border-[#E6ECF2] bg-white text-[#4A5A6E]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-[820px] rounded-2xl border border-[#E6ECF2] bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
              Goal
            </p>
            <p className="mt-1 text-base font-bold text-[#0B1B2E]">
              {SCENARIO_DIAL_ITEMS[activeScenario].goal}
            </p>
            <div className="mt-4 rounded-xl bg-[#EFF8FE] p-4 text-sm text-[#0B1B2E]">
              {SCENARIO_DIAL_ITEMS[activeScenario].transcript}
            </div>
            <p className="mt-4 text-xs font-semibold text-[#0F7A5A]">
              Next action: {SCENARIO_DIAL_ITEMS[activeScenario].nextAction} (Sample data)
            </p>
          </div>
        </div>
      </section>

      {/* S3. STICKY CONVERSATION */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
            Inside one call
          </h2>
          <div className="space-y-4">
            {STICKY_STAGES.map((st) => (
              <div
                key={st.time}
                className="flex flex-col gap-2 rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6 sm:flex-row sm:items-center sm:gap-8"
              >
                <span className="shrink-0 tabular-nums text-xs font-bold text-[#1B6FB5]">
                  {st.time}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#0B1B2E]">{st.title}</h3>
                  <p className="mt-1 text-sm text-[#4A5A6E]">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S4. BRANCH EXPLORER */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
            Real people go off script.
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {BRANCH_REPLIES.map((b, idx) => (
              <button
                key={b.reply}
                type="button"
                onClick={() => setActiveBranch(idx)}
                className={`rounded-full px-4 py-2 text-xs font-bold ${
                  activeBranch === idx
                    ? "bg-[#4FAEF0] text-[#0B1B2E]"
                    : "border border-[#E6ECF2] bg-white text-[#4A5A6E]"
                }`}
              >
                &ldquo;{b.reply}&rdquo;
              </button>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-[#E6ECF2] bg-white p-6 text-left">
            <span className="rounded-full bg-[#EEFBF7] px-3 py-1 text-xs font-bold text-[#0F7A5A]">
              {BRANCH_REPLIES[activeBranch].outcome}
            </span>
            <p className="mt-4 text-base text-[#0B1B2E]">
              {BRANCH_REPLIES[activeBranch].aiResponse}
            </p>
          </div>
        </div>
      </section>

      {/* S5. HANDOFF PANEL & OUTCOME BOARD */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
            Your team gets the context.
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1B2E]">
                  <UserCheck className="h-4 w-4 text-[#0F7A5A]" />
                  Human Handover Summary
                </span>
                <span className="text-[10px] text-[#4A5A6E]">Sample data</span>
              </div>
              <p className="mt-4 text-sm text-[#4A5A6E]">
                Caller: Aarav Mehta &bull; Topic: Studio Linen Catalogue &bull; Requested callback at 4:00 PM.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#0B1B2E]">Outcome Tag &amp; Next Step</span>
                <span className="text-[10px] text-[#4A5A6E]">Sample data</span>
              </div>
              <p className="mt-4 text-sm font-semibold text-[#0F7A5A]">
                Tag: Callback Scheduled &rarr; WhatsApp catalogue sent automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* S6. SCRIPT BUILDER */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Preview your opening line
          </h2>
          <div className="mt-8 rounded-2xl border border-[#E6ECF2] bg-white p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <input
                type="text"
                value={scriptBiz}
                onChange={(e) => setScriptBiz(e.target.value)}
                aria-label="Business name"
                className="rounded-xl border border-[#E6ECF2] px-3.5 py-2 text-sm text-[#0B1B2E]"
              />
              <select
                value={scriptGoal}
                onChange={(e) => setScriptGoal(e.target.value)}
                aria-label="Call goal"
                className="rounded-xl border border-[#E6ECF2] px-3.5 py-2 text-sm text-[#0B1B2E]"
              >
                <option>Lead follow-up</option>
                <option>Appointment reminder</option>
                <option>Order confirmation</option>
              </select>
              <select
                value={scriptLang}
                onChange={(e) => setScriptLang(e.target.value as "English" | "Hindi" | "Punjabi")}
                aria-label="Language"
                className="rounded-xl border border-[#E6ECF2] px-3.5 py-2 text-sm text-[#0B1B2E]"
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Punjabi</option>
              </select>
            </div>
            <div className="rounded-xl bg-[#EFF8FE] p-4 text-sm text-[#0B1B2E]">
              {scriptOpening}
            </div>
            <p className="text-xs text-[#4A5A6E]">Preview only. No real calls are placed.</p>
          </div>
        </div>
      </section>

      {/* S7. COMPLIANCE RAIL (The one dark section) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#29D7A3]">
            <ShieldCheck className="h-4 w-4" />
            <span>Responsible Calling</span>
          </div>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold">
            Call the right people, the right way.
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 text-sm text-slate-300">
            <li className="rounded-xl border border-white/15 bg-white/5 p-5">
              Consent and DND checks before outbound calling.
            </li>
            <li className="rounded-xl border border-white/15 bg-white/5 p-5">
              Automated (AI) calling declared to the telecom operator.
            </li>
            <li className="rounded-xl border border-white/15 bg-white/5 p-5">
              Designated number series: 140 for promotional; 1600 or 1601 for service and transactional calls, as eligible.
            </li>
            <li className="rounded-xl border border-white/15 bg-white/5 p-5">
              Opt-out honoured and records kept.
            </li>
          </ul>
          <p className="mt-6 text-xs text-slate-400">
            Rules are being phased in. Confirm current requirements with your telecom provider before launch.
          </p>
        </div>
      </section>

      {/* S8. SETUP PATH */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Five steps to launch
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
            {SETUP_PATH_STEPS.map((step, i) => (
              <div key={step} className="rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
                <span className="text-xs font-bold text-[#0F7A5A]">0{i + 1}</span>
                <p className="mt-2 text-sm font-bold text-[#0B1B2E]">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S9. VOICE FAQ */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Frequently asked questions
          </h2>
          <FaqAccordion items={VOICE_FAQS} />
        </div>
      </section>

      {/* S10. CALLBACK CTA */}
      <section className="bg-white py-16 lg:py-24 border-t border-[#E6ECF2]">
        <div className="mx-auto max-w-[800px] px-4 text-center">
          <h2 className="text-[clamp(30px,4vw,46px)] font-bold text-[#0B1B2E]">
            Hear how your first call could sound.
          </h2>
          <div className="mt-8">
            <Link
              href="/book-a-demo"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#29D7A3] px-8 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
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
