"use client";

import React, { useEffect, useRef, useState } from "react";
import { QrCode, GitBranch, ShoppingBag, Inbox } from "lucide-react";
import { HOME_CONTENT } from "@/data/home";

export function WhatYouCanDoSection() {
  const { whatYouCanDo } = HOME_CONTENT;
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveNode((n) => (n + 1) % 3);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#F6F8FA] py-16 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold text-[#0F7A5A]">
            {whatYouCanDo.number}
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-tight text-[#0B1B2E]">
            {whatYouCanDo.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Capture */}
          <div className="card-surface flex flex-col p-6 sm:p-8 transition-all hover:border-[#29D7A3]">
            <div className="relative rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEFBF7] text-[#0F7A5A] border border-[#29D7A3]/30">
                    <QrCode className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0B1B2E]">QR &amp; Ad Entry</p>
                    <p className="text-[11px] text-[#4A5A6E]">Sample data</p>
                  </div>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0F7A5A] border border-[#E6ECF2]">
                  Opt-in recorded
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Instagram Reel", "Click-to-Chat Ad", "Website QR"].map((src) => (
                  <span
                    key={src}
                    className="rounded-lg border border-[#E6ECF2] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0B1B2E]"
                  >
                    {src}
                  </span>
                ))}
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-[#0B1B2E]">
              {whatYouCanDo.items[0].title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A6E] sm:text-base">
              {whatYouCanDo.items[0].description}
            </p>
            <p className="mt-3 text-xs font-semibold text-[#0F7A5A]">
              Every entry logs consent automatically before any broadcast.
            </p>
          </div>

          {/* Engage */}
          <div className="card-surface flex flex-col p-6 sm:p-8 transition-all hover:border-[#29D7A3]">
            <div className="relative rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
              <div className="flex items-center justify-between gap-2">
                {["Trigger", "Wait 2h", "Follow-up"].map((label, idx) => (
                  <React.Fragment key={label}>
                    <div
                      className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors duration-300 ${
                        activeNode === idx
                          ? "border-[#29D7A3] bg-[#EEFBF7] text-[#0B1B2E]"
                          : "border-[#E6ECF2] bg-white text-[#4A5A6E]"
                      }`}
                    >
                      <GitBranch className="h-3.5 w-3.5 text-[#0F7A5A]" />
                      <span>{label}</span>
                    </div>
                    {idx < 2 && <div className="h-0.5 flex-1 bg-[#29D7A3]/40" />}
                  </React.Fragment>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] text-[#4A5A6E]">
                <span>Segmented by opens, clicks &amp; replies</span>
                <span className="font-semibold text-[#1B6FB5]">Sample data</span>
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-[#0B1B2E]">
              {whatYouCanDo.items[1].title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A6E] sm:text-base">
              {whatYouCanDo.items[1].description}
            </p>
            <p className="mt-3 text-xs font-semibold text-[#0F7A5A]">
              Send relevant follow-ups across WhatsApp, RCS, and SMS.
            </p>
          </div>

          {/* Convert */}
          <div className="card-surface flex flex-col p-6 sm:p-8 transition-all hover:border-[#29D7A3]">
            <div className="rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF8FE] text-[#1B6FB5] border border-[#4FAEF0]/30">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0B1B2E]">Checkout Card</p>
                    <p className="text-[11px] text-[#4A5A6E]">Sample data</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#29D7A3] px-3.5 py-1.5 text-xs font-semibold text-[#0B1B2E]">
                  Pay &amp; Confirm
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-lg border border-[#E6ECF2] bg-white px-3 py-2 text-xs">
                <span className="font-medium text-[#0B1B2E]">Linen Kurta Set &bull; Size M</span>
                <span className="font-bold text-[#0F7A5A]">1-tap link</span>
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-[#0B1B2E]">
              {whatYouCanDo.items[2].title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A6E] sm:text-base">
              {whatYouCanDo.items[2].description}
            </p>
            <p className="mt-3 text-xs font-semibold text-[#1B6FB5]">
              Recover abandoned carts and confirm bookings inside the chat.
            </p>
          </div>

          {/* Support */}
          <div className="card-surface flex flex-col p-6 sm:p-8 transition-all hover:border-[#29D7A3]">
            <div className="rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEFBF7] text-[#0F7A5A] border border-[#29D7A3]/30">
                    <Inbox className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0B1B2E]">Shared Inbox</p>
                    <p className="text-[11px] text-[#4A5A6E]">Bot &rarr; Team handover</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#EFF8FE] px-3 py-1 text-xs font-semibold text-[#1B6FB5]">
                  Assigned
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-lg border border-[#E6ECF2] bg-white px-3 py-2 text-xs">
                <span className="text-[#4A5A6E]">Full chat history preserved</span>
                <span className="font-semibold text-[#0B1B2E]">0s context loss</span>
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-[#0B1B2E]">
              {whatYouCanDo.items[3].title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A6E] sm:text-base">
              {whatYouCanDo.items[3].description}
            </p>
            <p className="mt-3 text-xs font-semibold text-[#0F7A5A]">
              Route complex questions to the right team member instantly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const { howItWorks } = HOME_CONTENT;
  const sectionRef = useRef<HTMLElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#0B1B2E] py-16 lg:py-28 text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold text-[#29D7A3]">
            {howItWorks.number}
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-tight text-white">
            {howItWorks.heading}
          </h2>
        </div>

        <div className="relative mt-14">
          {/* Connecting line on desktop */}
          <div className="hidden lg:block absolute top-6 left-6 right-6 h-0.5 bg-white/15">
            <div
              className={`h-full bg-gradient-to-r from-[#29D7A3] to-[#4FAEF0] transition-all duration-1000 ease-out ${
                filled ? "w-full" : "w-0"
              }`}
            />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.steps.map((s) => (
              <div key={s.step} className="relative">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#29D7A3] bg-[#0B1B2E] text-sm font-bold text-white shadow-xs">
                  {s.step}
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
