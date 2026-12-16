"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Briefcase, Layers, ShieldCheck, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChannelIcon } from "@/components/ChannelIcon";

export function AgenciesView() {
  const [brandMode, setBrandMode] = useState<"white-label" | "co-branded">("white-label");

  return (
    <>
      <section className="bg-[#F6F8FA] pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Industries", href: "/industries" },
              { label: "Agencies" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
                <Briefcase className="h-3.5 w-3.5" />
                DELIVERY PARTNER FOR AGENCIES
              </span>

              <h1 className="mt-5 text-[clamp(34px,4.5vw,56px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
                Your technology team behind the scenes
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                Clients ask for chat automation, but hiring a specialist team is slow. Offer WhatsApp, chatbot and automation projects to your clients with BackifyTech as your delivery partner.
              </p>

              <div className="mt-8">
                <Link
                  href="/book-a-demo?industry=Agency"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
                >
                  <span>Partner With Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto max-w-[440px] rounded-2xl border border-[#E6ECF2] bg-white p-6 shadow-lg">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4A5A6E]">
                  Delivery Mode
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setBrandMode("white-label")}
                    className={`rounded-xl px-3 py-2 text-xs font-bold ${
                      brandMode === "white-label"
                        ? "bg-[#29D7A3] text-[#0B1B2E]"
                        : "bg-[#F6F8FA] text-[#4A5A6E]"
                    }`}
                  >
                    Under Your Brand
                  </button>
                  <button
                    type="button"
                    onClick={() => setBrandMode("co-branded")}
                    className={`rounded-xl px-3 py-2 text-xs font-bold ${
                      brandMode === "co-branded"
                        ? "bg-[#4FAEF0] text-[#0B1B2E]"
                        : "bg-[#F6F8FA] text-[#4A5A6E]"
                    }`}
                  >
                    Co-Branded
                  </button>
                </div>
                <div className="mt-4 rounded-xl bg-[#F6F8FA] p-4 text-xs text-[#0B1B2E]">
                  {brandMode === "white-label"
                    ? "We build and maintain the flows under your agency's brand, by written agreement."
                    : "We join client calls as your dedicated messaging & automation specialist team."}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B1B2E] sm:text-3xl">What we can take on</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Layers,
                title: "WhatsApp solutions and chatbot builds",
                desc: "End-to-end template setup, lead qualification, and booking flows.",
              },
              {
                icon: Briefcase,
                title: "Campaign setup and integrations",
                desc: "Connect client stores, spreadsheets, and CRMs to messaging channels.",
              },
              {
                icon: ShieldCheck,
                title: "Delivery under your agency's brand",
                desc: "Clear scope, timelines, and white-label delivery by agreement.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6">
                  <Icon className="h-5 w-5 text-[#0F7A5A]" />
                  <h3 className="mt-4 text-lg font-bold text-[#0B1B2E]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#4A5A6E]">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {["WhatsApp", "Instagram", "Facebook", "RCS", "SMS", "AI Voice Call"].map((ch) => (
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
