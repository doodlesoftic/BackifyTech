"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Store, FileSpreadsheet, Users, Calendar, QrCode } from "lucide-react";
import { HOME_CONTENT } from "@/data/home";
import { FaqAccordion } from "@/components/FaqAccordion";

export function ScenariosSection() {
  const { scenarios } = HOME_CONTENT;

  return (
    <section className="bg-[#F6F8FA] py-16 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold text-[#0F7A5A]">
            {scenarios.number}
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-tight text-[#0B1B2E]">
            {scenarios.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {scenarios.items.map((item, idx) => {
            const isAccent = idx === 1;
            return (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-200 ${
                  isAccent
                    ? "border-[#0F7A5A]/30 bg-gradient-to-br from-[#0B1B2E] via-[#0F3B3E] to-[#0F7A5A] text-white shadow-[0_12px_32px_rgba(11,27,46,0.14)]"
                    : "card-surface"
                }`}
              >
                {isAccent && (
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(#29D7A3 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                    }}
                  />
                )}

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E6ECF2]/40 bg-white">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                  {item.id === "expo" && (
                    <div className="absolute right-[19%] top-[44%] flex h-14 w-14 items-center justify-center rounded-lg border border-[#E6ECF2] bg-white/95 shadow-sm">
                      <QrCode className="h-10 w-10 text-[#0B1B2E]" />
                    </div>
                  )}
                  {/* Chat overlay */}
                  <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#E6ECF2] bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between text-[10px] text-[#4A5A6E] mb-0.5">
                      <span className="font-semibold text-[#0F7A5A]">BackifyTech Flow</span>
                      <span>Sample data</span>
                    </div>
                    <p className="text-xs font-medium text-[#0B1B2E]">
                      {item.chatBubble}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-5">
                  <h3
                    className={`text-lg font-bold ${
                      isAccent ? "text-white" : "text-[#0B1B2E]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isAccent ? "text-white/85" : "text-[#4A5A6E]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  const { industries } = HOME_CONTENT;

  return (
    <section className="bg-[#0B1B2E] py-16 lg:py-28 text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold text-[#29D7A3]">
              {industries.number}
            </span>
            <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-tight text-white">
              {industries.heading}
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#29D7A3] hover:underline"
          >
            View all industries <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.items.map((ind) => (
            <Link
              key={ind.name}
              href={ind.href}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-[#29D7A3]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white/10">
                <Image
                  src={ind.image}
                  alt={ind.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <h3 className="text-base font-bold text-white">
                  {ind.name}
                </h3>
                <ArrowRight className="h-4 w-4 text-[#29D7A3] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IntegrationsSection() {
  const { integrations } = HOME_CONTENT;
  const icons = [Store, FileSpreadsheet, Users, Calendar];

  return (
    <section className="bg-[#F6F8FA] py-16 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-sm font-bold text-[#0F7A5A]">
              {integrations.number}
            </span>
            <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-tight text-[#0B1B2E]">
              {integrations.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
              {integrations.body}
            </p>
            <div className="mt-6">
              <Link
                href="/book-a-demo"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E6ECF2] bg-white px-6 py-2.5 text-sm font-semibold text-[#0B1B2E] transition-colors hover:bg-[#EEFBF7]"
              >
                Ask about your stack
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="card-surface relative overflow-hidden p-6 sm:p-10">
              <div className="flex flex-col items-center justify-center gap-6">
                <div className="rounded-full border border-[#29D7A3] bg-[#EEFBF7] px-5 py-2.5 text-sm font-bold text-[#0B1B2E] shadow-xs">
                  BackifyTech Hub
                </div>

                <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
                  {integrations.nodes.map((node, idx) => {
                    const Icon = icons[idx];
                    return (
                      <div
                        key={node}
                        className="flex flex-col items-center rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-4 text-center"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-[#E6ECF2] text-[#1B6FB5]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="mt-2.5 text-xs font-semibold text-[#0B1B2E]">
                          {node}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeFaqSection() {
  const { faq } = HOME_CONTENT;
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[840px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-sm font-bold text-[#0F7A5A]">{faq.number}</span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-tight text-[#0B1B2E]">
            {faq.heading}
          </h2>
        </div>
        <FaqAccordion items={faq.items} />
      </div>
    </section>
  );
}
