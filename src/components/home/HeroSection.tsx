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
    const t1 = setTimeout(() => setStep(1), 500);
    const t2 = setTimeout(() => setStep(2), 1200);
    const t3 = setTimeout(() => setStep(3), 1900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#0B1B2E] pt-12 pb-20 lg:pt-20 lg:pb-28 text-white">
      {/* Subtle mint & sky background glows */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #29D7A3 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/6 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #4FAEF0 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#29D7A3] backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#29D7A3]" />
              {hero.eyebrow}
            </div>

            <h1 className="mt-6 text-[clamp(38px,5vw,62px)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
              {hero.h1Start}
              <span className="bg-gradient-to-r from-[#29D7A3] to-[#4FAEF0] bg-clip-text text-transparent">
                {hero.h1Gradient}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {hero.body}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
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

          {/* Right Omnichannel Concept: WhatsApp + Instagram + Facebook */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[500px] space-y-4">
              {/* Top Row: Instagram & Facebook Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Instagram Concept */}
                <div
                  className={`rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all duration-500 ${
                    step >= 1 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <ChannelIcon channel="instagram" className="h-5 w-5" />
                      <span className="text-xs font-bold text-white">Instagram</span>
                    </div>
                    <span className="text-[10px] text-slate-300">Sample data</span>
                  </div>
                  <div className="rounded-xl bg-white/10 px-3 py-2 text-xs text-slate-200">
                    Comment: <span className="font-semibold text-white">&ldquo;PRICE&rdquo;</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#29D7A3]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Auto-DM sent with catalogue</span>
                  </div>
                </div>

                {/* Facebook Messenger Concept */}
                <div
                  className={`rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all duration-500 ${
                    step >= 2 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <ChannelIcon channel="facebook" className="h-5 w-5" />
                      <span className="text-xs font-bold text-white">Facebook</span>
                    </div>
                    <span className="text-[10px] text-slate-300">Sample data</span>
                  </div>
                  <div className="rounded-xl bg-white/10 px-3 py-2 text-xs text-slate-200">
                    Ad click &rarr; <span className="font-semibold text-white">Messenger</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#4FAEF0]">
                    <span>Lead qualified in 3 taps</span>
                  </div>
                </div>
              </div>

              {/* Bottom Main Card: WhatsApp Conversation */}
              <div
                className={`rounded-2xl border border-white/15 bg-white p-5 text-[#0B1B2E] shadow-[0_20px_50px_rgba(0,0,0,0.35)] transition-all duration-500 ${
                  step >= 1 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                <div className="mb-3 flex items-center justify-between border-b border-[#E6ECF2] pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <ChannelIcon channel="whatsapp" className="h-5 w-5" />
                    <div>
                      <p className="text-xs font-bold text-[#0B1B2E]">
                        WhatsApp Business
                      </p>
                      <p className="text-[10px] text-[#0F7A5A]">
                        Unified Team Inbox
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#F6F8FA] px-2.5 py-0.5 text-[10px] font-medium text-[#4A5A6E]">
                    Sample data
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-[#F6F8FA] px-3.5 py-2.5 text-[#0B1B2E]">
                    Hi! I saw your reel on Instagram. Can I book a slot for tomorrow?
                  </div>

                  <div
                    className={`ml-auto max-w-[88%] rounded-xl rounded-tr-sm bg-[#EEFBF7] px-3.5 py-2.5 text-[#0B1B2E] transition-all duration-500 ${
                      step >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                    }`}
                  >
                    <p>Yes! Tomorrow at 11:00 AM or 4:00 PM is open. Which works best?</p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#0F7A5A]">
                      <span>11:12 AM</span>
                      <CheckCheck className="h-3.5 w-3.5 text-[#1B6FB5]" />
                    </div>
                  </div>

                  <div
                    className={`max-w-[75%] rounded-xl rounded-tl-sm bg-[#EFF8FE] px-3.5 py-2.5 text-[#0B1B2E] transition-all duration-500 ${
                      step >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                    }`}
                  >
                    11:00 AM works great — confirmed!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
