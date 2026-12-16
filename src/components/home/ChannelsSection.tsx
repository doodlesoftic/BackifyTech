"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCheck, ArrowRight, MousePointerClick, PhoneCall, ShieldCheck } from "lucide-react";
import { HOME_CONTENT } from "@/data/home";
import { ChannelIcon } from "@/components/ChannelIcon";

function ChannelMiniGraphic({ id }: { id: string }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const interval = setInterval(() => {
      setTick((t) => (t + 1) % 4);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  if (id === "whatsapp") {
    return (
      <div className="w-full rounded-xl border border-[#E6ECF2] bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between text-[10px] text-[#4A5A6E] mb-2">
          <span className="font-semibold text-[#0B1B2E]">Offer Message</span>
          <span>Sample data</span>
        </div>
        <div className="rounded-lg bg-[#EEFBF7] p-2.5 text-xs text-[#0B1B2E]">
          <p className="font-semibold">Weekend Studio Edit — 15% off</p>
          <p className="mt-0.5 text-[11px] text-[#4A5A6E]">
            Valid on your saved items until Sunday.
          </p>
          <div className="mt-2 flex items-center justify-between border-t border-[#E6ECF2] pt-2">
            <span className="font-semibold text-[#0F7A5A]">Shop Now &rarr;</span>
            <CheckCheck
              className={`h-3.5 w-3.5 transition-colors duration-300 ${
                tick >= 2 ? "text-[#1B6FB5]" : "text-[#4A5A6E]/50"
              }`}
            />
          </div>
        </div>
      </div>
    );
  }

  if (id === "instagram") {
    return (
      <div className="w-full rounded-xl border border-[#E6ECF2] bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between text-[10px] text-[#4A5A6E] mb-2">
          <span className="font-semibold text-[#0B1B2E]">Comment &rarr; DM</span>
          <span>Sample data</span>
        </div>
        <div className="space-y-2 text-xs">
          <div className="rounded-lg bg-[#F6F8FA] px-2.5 py-1.5 text-[#0B1B2E]">
            <span className="font-semibold">@asha_k:</span> MENU please!
          </div>
          <div className="flex items-center gap-2 pl-3">
            <div className="h-4 w-0.5 bg-[#29D7A3]" />
            <span className="text-[10px] font-medium text-[#0F7A5A]">
              Auto-DM triggered
            </span>
          </div>
          <div
            className={`rounded-lg bg-[#EFF8FE] px-2.5 py-1.5 text-[#0B1B2E] transition-all duration-300 ${
              tick >= 1 ? "opacity-100 translate-y-0" : "opacity-60 translate-y-1"
            }`}
          >
            Sent today&apos;s menu &amp; booking link to DM.
          </div>
        </div>
      </div>
    );
  }

  if (id === "facebook") {
    return (
      <div className="w-full rounded-xl border border-[#E6ECF2] bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between text-[10px] text-[#4A5A6E] mb-2">
          <span className="font-semibold text-[#0B1B2E]">Ad &rarr; Messenger</span>
          <span>Sample data</span>
        </div>
        <div className="rounded-lg border border-[#E6ECF2] bg-[#F6F8FA] p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#0B1B2E]">
              Book a free consult
            </span>
            <MousePointerClick
              className={`h-4 w-4 text-[#1B6FB5] transition-transform duration-300 ${
                tick % 2 === 1 ? "scale-90" : "scale-100"
              }`}
            />
          </div>
          <div
            className={`mt-2 rounded-md bg-white px-2.5 py-1.5 text-[11px] text-[#0B1B2E] border border-[#E6ECF2] transition-all duration-300 ${
              tick >= 1 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-70"
            }`}
          >
            Hi! Which city are you looking in?
          </div>
        </div>
      </div>
    );
  }

  if (id === "rcs") {
    const activeCard = tick % 2;
    return (
      <div className="w-full rounded-xl border border-[#E6ECF2] bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between text-[10px] text-[#4A5A6E] mb-2">
          <span className="font-semibold text-[#0B1B2E]">Rich Carousel</span>
          <span>Sample data</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div
            className={`rounded-lg border p-2 transition-all duration-300 ${
              activeCard === 0
                ? "border-[#29D7A3] bg-[#EEFBF7]"
                : "border-[#E6ECF2] bg-[#F6F8FA]"
            }`}
          >
            <div className="h-7 rounded bg-white/80 mb-1.5 border border-[#E6ECF2]" />
            <p className="text-[11px] font-semibold text-[#0B1B2E]">Cotton Tote</p>
            <p className="text-[10px] text-[#0F7A5A]">View item &rarr;</p>
          </div>
          <div
            className={`rounded-lg border p-2 transition-all duration-300 ${
              activeCard === 1
                ? "border-[#4FAEF0] bg-[#EFF8FE]"
                : "border-[#E6ECF2] bg-[#F6F8FA]"
            }`}
          >
            <div className="h-7 rounded bg-white/80 mb-1.5 border border-[#E6ECF2]" />
            <p className="text-[11px] font-semibold text-[#0B1B2E]">Canvas Pack</p>
            <p className="text-[10px] text-[#1B6FB5]">View item &rarr;</p>
          </div>
        </div>
      </div>
    );
  }

  if (id === "sms") {
    const digits = ["4", "8", "2", "9"];
    return (
      <div className="w-full rounded-xl border border-[#E6ECF2] bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between text-[10px] text-[#4A5A6E] mb-2">
          <span className="inline-flex items-center gap-1 font-semibold text-[#0B1B2E]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0F7A5A]" />
            OTP Alert
          </span>
          <span>Sample data</span>
        </div>
        <p className="text-[11px] text-[#4A5A6E] mb-2">
          Your verification code is:
        </p>
        <div className="flex gap-2">
          {digits.map((d, i) => (
            <div
              key={d}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-bold transition-all duration-300 ${
                tick >= i
                  ? "border-[#29D7A3] bg-[#EEFBF7] text-[#0B1B2E]"
                  : "border-[#E6ECF2] bg-[#F6F8FA] text-transparent"
              }`}
            >
              {d}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ai-voice
  return (
    <div className="w-full rounded-xl border border-[#E6ECF2] bg-white p-3.5 shadow-sm">
      <div className="flex items-center justify-between text-[10px] text-[#4A5A6E] mb-2">
        <span className="inline-flex items-center gap-1 font-semibold text-[#0B1B2E]">
          <PhoneCall className="h-3.5 w-3.5 text-[#1B6FB5]" />
          AI Voice Agent
        </span>
        <span>Sample data</span>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-[#EFF8FE] px-3 py-3">
        <span className="text-xs font-medium text-[#0B1B2E]">Confirming slot...</span>
        <div className="flex items-center gap-1 h-5">
          {[0, 1, 2, 3, 4].map((bar) => (
            <span
              key={bar}
              className="animate-wave-bar w-1 h-full rounded-full bg-[#1B6FB5]"
              style={{ animationDelay: `${bar * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChannelsSection() {
  const { channelsSection } = HOME_CONTENT;

  return (
    <section className="bg-white py-16 lg:py-28">
      <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold text-[#0F7A5A]">
            {channelsSection.number}
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-tight text-[#0B1B2E]">
            {channelsSection.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {channelsSection.items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="card-surface group flex flex-col overflow-hidden p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#29D7A3]"
            >
              {/* Pale grey stage with blurred mint-to-blue glow */}
              <div className="relative flex min-h-[168px] items-center justify-center overflow-hidden rounded-xl bg-[#F6F8FA] p-4">
                <div
                  className="pointer-events-none absolute inset-0 opacity-45 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle at 25% 25%, #29D7A3 0%, transparent 55%), radial-gradient(circle at 80% 80%, #4FAEF0 0%, transparent 55%)",
                  }}
                />
                <div className="relative z-10 w-full">
                  <ChannelMiniGraphic id={item.id} />
                </div>
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ChannelIcon channel={item.id} className="h-5 w-5" />
                    <h3 className="text-lg font-bold text-[#0B1B2E]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#EFF8FE] px-2.5 py-0.5 text-[11px] font-medium text-[#1B6FB5]">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A5A6E]">
                  {item.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F7A5A] group-hover:gap-2.5 transition-all">
                  <span>Explore {item.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
