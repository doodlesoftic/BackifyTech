"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCheck, ArrowRight, Sparkles } from "lucide-react";
import { HOME_CONTENT } from "@/data/home";
import { ChannelIcon } from "@/components/ChannelIcon";

export function HeroSection() {
  const { hero } = HOME_CONTENT;
  const [step, setStep] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setStep(3);
      return;
    }
    const t1 = setTimeout(() => setStep(1), 400);
    const t2 = setTimeout(() => setStep(2), 1000);
    const t3 = setTimeout(() => setStep(3), 1600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#0B1B2E] pt-14 pb-20 lg:pt-20 lg:pb-28 text-white">
      {/* Subtle mint & sky background glows */}
      <div
        className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #29D7A3 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute top-20 right-1/4 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #4FAEF0 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header Content */}
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-[#29D7A3] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#29D7A3]" />
            {hero.eyebrow}
          </div>

          <h1 className="mt-6 text-[clamp(38px,5.2vw,66px)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
            {hero.h1Start}
            <span className="bg-gradient-to-r from-[#29D7A3] to-[#4FAEF0] bg-clip-text text-transparent">
              {hero.h1Gradient}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {hero.body}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book-a-demo"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] transition-all hover:bg-[#22c493] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#29D7A3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B2E]"
            >
              {hero.primaryCta}
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4FAEF0]"
            >
              {hero.secondaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Centered 3-Channel Unified Workspace Preview */}
        <div className="mx-auto mt-14 max-w-[1040px] rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-6 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#29D7A3]" />
              <span className="text-xs font-semibold text-white">
                BackifyTech Omnichannel Workspace
              </span>
            </div>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-slate-300">
              Sample data
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Channel 1: WhatsApp */}
            <div
              className={`rounded-xl bg-white p-4 text-[#0B1B2E] transition-all duration-500 ${
                step >= 1 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-2.5">
                <div className="flex items-center gap-2">
                  <ChannelIcon channel="whatsapp" className="h-5 w-5" />
                  <span className="text-xs font-bold">WhatsApp</span>
                </div>
                <span className="rounded-full bg-[#EEFBF7] px-2 py-0.5 text-[10px] font-semibold text-[#0F7A5A]">
                  Active
                </span>
              </div>
              <div className="mt-3 space-y-2 text-xs">
                <div className="rounded-lg bg-[#F6F8FA] px-3 py-2 text-[#0B1B2E]">
                  Is the linen kurta set in stock?
                </div>
                <div className="ml-auto rounded-lg bg-[#EEFBF7] px-3 py-2 text-[#0B1B2E]">
                  <p>Yes! Ready to ship today.</p>
                  <div className="mt-1 flex justify-end">
                    <CheckCheck className="h-3.5 w-3.5 text-[#1B6FB5]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Channel 2: Instagram */}
            <div
              className={`rounded-xl bg-white p-4 text-[#0B1B2E] transition-all duration-500 ${
                step >= 2 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-2.5">
                <div className="flex items-center gap-2">
                  <ChannelIcon channel="instagram" className="h-5 w-5" />
                  <span className="text-xs font-bold">Instagram</span>
                </div>
                <span className="rounded-full bg-[#EFF8FE] px-2 py-0.5 text-[10px] font-semibold text-[#1B6FB5]">
                  DM Auto
                </span>
              </div>
              <div className="mt-3 space-y-2 text-xs">
                <div className="rounded-lg bg-[#F6F8FA] px-3 py-2 text-[#0B1B2E]">
                  Comment on Reel: <span className="font-semibold">&ldquo;MENU&rdquo;</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-[#EFF8FE] px-3 py-2 text-[#1B6FB5] font-medium">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>Sent menu &amp; booking link to DM</span>
                </div>
              </div>
            </div>

            {/* Channel 3: Facebook Messenger */}
            <div
              className={`rounded-xl bg-white p-4 text-[#0B1B2E] transition-all duration-500 ${
                step >= 3 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-2.5">
                <div className="flex items-center gap-2">
                  <ChannelIcon channel="facebook" className="h-5 w-5" />
                  <span className="text-xs font-bold">Facebook</span>
                </div>
                <span className="rounded-full bg-[#EFF8FE] px-2 py-0.5 text-[10px] font-semibold text-[#1B6FB5]">
                  Messenger
                </span>
              </div>
              <div className="mt-3 space-y-2 text-xs">
                <div className="rounded-lg bg-[#F6F8FA] px-3 py-2 text-[#0B1B2E]">
                  Ad Click &rarr; Consultation enquiry
                </div>
                <div className="rounded-lg bg-[#EEFBF7] px-3 py-2 text-[#0F7A5A] font-medium">
                  Qualified &amp; routed to team inbox
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
