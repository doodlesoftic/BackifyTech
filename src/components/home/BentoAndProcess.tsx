"use client";

import React, { useEffect, useRef, useState } from "react";
import { QrCode, GitBranch, ShoppingBag, Inbox, CheckCircle2 } from "lucide-react";
import { HOME_CONTENT } from "@/data/home";
import { ChannelIcon } from "@/components/ChannelIcon";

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
            <div className="relative overflow-hidden rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
              <div
                className="pointer-events-none absolute -inset-4 opacity-40 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 20% 20%, #29D7A3 0%, transparent 55%), radial-gradient(circle at 80% 80%, #4FAEF0 0%, transparent 55%)",
                }}
              />
              <div className="relative z-10 rounded-xl border border-[#E6ECF2] bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEFBF7] text-[#0F7A5A]">
                      <QrCode className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0B1B2E]">Lead &amp; Opt-in Entry</p>
                      <p className="text-[11px] text-[#4A5A6E]">Sample data</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#EEFBF7] px-3 py-1 text-[11px] font-semibold text-[#0F7A5A]">
                    Opt-in recorded
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6ECF2] bg-[#F6F8FA] px-2.5 py-1.5 text-[11px] font-semibold text-[#0B1B2E]">
                    <ChannelIcon channel="instagram" className="h-3.5 w-3.5" />
                    Instagram Reel
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6ECF2] bg-[#F6F8FA] px-2.5 py-1.5 text-[11px] font-semibold text-[#0B1B2E]">
                    <ChannelIcon channel="facebook" className="h-3.5 w-3.5" />
                    Click-to-Chat Ad
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6ECF2] bg-[#F6F8FA] px-2.5 py-1.5 text-[11px] font-semibold text-[#0B1B2E]">
                    <ChannelIcon channel="whatsapp" className="h-3.5 w-3.5" />
                    Website QR
                  </span>
                </div>
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-[#0B1B2E]">
              {whatYouCanDo.items[0].title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A6E] sm:text-base">
              {whatYouCanDo.items[0].description}
            </p>
            <ul className="mt-4 space-y-2 text-xs font-medium text-[#0B1B2E]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                <span>Every entry logs consent automatically before any broadcast</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                <span>Works with ads, story replies, QR stands, and web widgets</span>
              </li>
            </ul>
          </div>

          {/* Engage */}
          <div className="card-surface flex flex-col p-6 sm:p-8 transition-all hover:border-[#29D7A3]">
            <div className="relative overflow-hidden rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
              <div
                className="pointer-events-none absolute -inset-4 opacity-40 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 80% 20%, #29D7A3 0%, transparent 55%), radial-gradient(circle at 20% 80%, #4FAEF0 0%, transparent 55%)",
                }}
              />
              <div className="relative z-10 rounded-xl border border-[#E6ECF2] bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  {["Trigger", "Wait 2h", "Follow-up"].map((label, idx) => (
                    <React.Fragment key={label}>
                      <div
                        className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors duration-300 ${
                          activeNode === idx
                            ? "border-[#29D7A3] bg-[#EEFBF7] text-[#0B1B2E]"
                            : "border-[#E6ECF2] bg-[#F6F8FA] text-[#4A5A6E]"
                        }`}
                      >
                        <GitBranch className="h-3.5 w-3.5 text-[#0F7A5A]" />
                        <span>{label}</span>
                      </div>
                      {idx < 2 && <div className="h-0.5 flex-1 bg-[#29D7A3]/50" />}
                    </React.Fragment>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#E6ECF2] pt-3">
                  <div className="flex items-center gap-2">
                    <ChannelIcon channel="whatsapp" className="h-4 w-4" />
                    <ChannelIcon channel="rcs" className="h-4 w-4" />
                    <ChannelIcon channel="sms" className="h-4 w-4" />
                    <span className="text-[11px] font-medium text-[#4A5A6E]">
                      Multi-channel steps
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#1B6FB5]">Sample data</span>
                </div>
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-[#0B1B2E]">
              {whatYouCanDo.items[1].title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A6E] sm:text-base">
              {whatYouCanDo.items[1].description}
            </p>
            <ul className="mt-4 space-y-2 text-xs font-medium text-[#0B1B2E]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                <span>Segment audiences by opens, clicks, and replies</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                <span>Schedule broadcasts or trigger behaviour-based follow-ups</span>
              </li>
            </ul>
          </div>

          {/* Convert */}
          <div className="card-surface flex flex-col p-6 sm:p-8 transition-all hover:border-[#29D7A3]">
            <div className="relative overflow-hidden rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
              <div
                className="pointer-events-none absolute -inset-4 opacity-40 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 25% 80%, #29D7A3 0%, transparent 55%), radial-gradient(circle at 75% 20%, #4FAEF0 0%, transparent 55%)",
                }}
              />
              <div className="relative z-10 rounded-xl border border-[#E6ECF2] bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF8FE] text-[#1B6FB5]">
                      <ShoppingBag className="h-5 w-5" />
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
                <div className="mt-4 flex items-center justify-between rounded-lg border border-[#E6ECF2] bg-[#F6F8FA] px-3 py-2 text-xs">
                  <div className="flex items-center gap-2">
                    <ChannelIcon channel="whatsapp" className="h-4 w-4" />
                    <span className="font-semibold text-[#0B1B2E]">Linen Kurta Set &bull; Size M</span>
                  </div>
                  <span className="font-bold text-[#0F7A5A]">1-tap link</span>
                </div>
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-[#0B1B2E]">
              {whatYouCanDo.items[2].title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A6E] sm:text-base">
              {whatYouCanDo.items[2].description}
            </p>
            <ul className="mt-4 space-y-2 text-xs font-medium text-[#0B1B2E]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#1B6FB5]" />
                <span>Recover abandoned carts with direct checkout links</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#1B6FB5]" />
                <span>Take table, salon, or clinic bookings right inside chat</span>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="card-surface flex flex-col p-6 sm:p-8 transition-all hover:border-[#29D7A3]">
            <div className="relative overflow-hidden rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
              <div
                className="pointer-events-none absolute -inset-4 opacity-40 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 75% 75%, #29D7A3 0%, transparent 55%), radial-gradient(circle at 25% 25%, #4FAEF0 0%, transparent 55%)",
                }}
              />
              <div className="relative z-10 rounded-xl border border-[#E6ECF2] bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEFBF7] text-[#0F7A5A]">
                      <Inbox className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0B1B2E]">Shared Inbox</p>
                      <p className="text-[11px] text-[#4A5A6E]">Bot &rarr; Team handover</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#EFF8FE] px-3 py-1 text-[11px] font-semibold text-[#1B6FB5]">
                    Assigned
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-lg border border-[#E6ECF2] bg-[#F6F8FA] px-3 py-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <ChannelIcon channel="whatsapp" className="h-3.5 w-3.5" />
                    <ChannelIcon channel="instagram" className="h-3.5 w-3.5" />
                    <ChannelIcon channel="facebook" className="h-3.5 w-3.5" />
                    <span className="ml-1 text-[#4A5A6E]">Full history intact</span>
                  </div>
                  <span className="font-semibold text-[#0B1B2E]">0s context loss</span>
                </div>
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-[#0B1B2E]">
              {whatYouCanDo.items[3].title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A6E] sm:text-base">
              {whatYouCanDo.items[3].description}
            </p>
            <ul className="mt-4 space-y-2 text-xs font-medium text-[#0B1B2E]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                <span>Answer routine FAQs automatically 24/7</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                <span>Hand over complex questions to your team with full context</span>
              </li>
            </ul>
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
