"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCheck, ArrowRight, Sparkles, Megaphone, TrendingUp, BarChart3, Send } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { HOME_CONTENT } from "@/data/home";
import { ChannelIcon } from "@/components/ChannelIcon";

const HERO_CHANNELS = ["WhatsApp", "Instagram", "Facebook"] as const;

export function HeroSection() {
  const { hero } = HOME_CONTENT;
  const [step, setStep] = useState(0);
  const [channelIdx, setChannelIdx] = useState(0);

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
    const cycle = setInterval(() => {
      setChannelIdx((prev) => (prev + 1) % HERO_CHANNELS.length);
    }, 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearInterval(cycle);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#0B1B2E] pt-16 pb-20 lg:pt-24 lg:pb-28 text-white">
      {/* Stylized Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 85%)",
        }}
      />

      {/* Subtle mint & sky background glows */}
      <div
        className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #29D7A3 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute top-20 right-1/4 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #4FAEF0 0%, transparent 70%)" }}
      />

      {/* Floating Digital Marketing & Social Media Icons (outer margins, never overlapping text) */}
      <div className="pointer-events-none hidden xl:block">
        <div className="animate-float-slow absolute left-8 top-16 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg">
          <ChannelIcon channel="whatsapp" className="h-6 w-6" />
        </div>
        <div className="animate-float-delayed absolute left-24 top-48 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg">
          <Megaphone className="h-5 w-5 text-[#29D7A3]" />
        </div>
        <div className="animate-float-slow absolute left-10 bottom-28 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg">
          <ChannelIcon channel="facebook" className="h-5 w-5" />
        </div>

        <div className="animate-float-delayed absolute right-8 top-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg">
          <ChannelIcon channel="instagram" className="h-6 w-6" />
        </div>
        <div className="animate-float-slow absolute right-24 top-52 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg">
          <TrendingUp className="h-5 w-5 text-[#4FAEF0]" />
        </div>
        <div className="animate-float-delayed absolute right-10 bottom-32 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg">
          <BarChart3 className="h-5 w-5 text-[#29D7A3]" />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header Content */}
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-[#29D7A3] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#29D7A3]" />
            {hero.eyebrow}
          </div>

          <h1 className="mt-6 text-[clamp(36px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-white">
            Automate{" "}
            <span className="relative inline-flex min-w-[190px] justify-center align-baseline sm:min-w-[260px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO_CHANNELS[channelIdx]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="inline-block bg-gradient-to-r from-[#29D7A3] to-[#4FAEF0] bg-clip-text text-transparent"
                >
                  {HERO_CHANNELS[channelIdx]}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            conversations that convert
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {hero.body}
          </p>

          {/* Trust Badges */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white px-4 py-2 text-xs font-semibold text-[#0B1B2E] shadow-sm">
              <ChannelIcon channel="whatsapp" className="h-4 w-4" />
              <span>Powered by Official WhatsApp Business API</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white px-4 py-2 text-xs font-semibold text-[#0B1B2E] shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-[#0081FB]" aria-hidden="true">
                <path
                  d="M6.5 16.5c-2.2 0-3.5-1.7-3.5-4.1 0-2.7 1.7-4.9 4-4.9 1.9 0 3.3 1.4 5 4.2 1.7-2.8 3.1-4.2 5-4.2 2.3 0 4 2.2 4 4.9 0 2.4-1.3 4.1-3.5 4.1-1.7 0-3-1.1-4.5-3.4l-1-1.6-1 1.6c-1.5 2.3-2.8 3.4-4.5 3.4Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Meta Business Partners</span>
            </div>
          </div>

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
        <div className="mx-auto mt-14 max-w-[1120px] rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-6 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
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
