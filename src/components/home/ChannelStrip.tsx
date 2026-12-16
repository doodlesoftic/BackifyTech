"use client";

import React from "react";
import { ShoppingBag, FileSpreadsheet, Layers, Star } from "lucide-react";
import { ChannelIcon } from "@/components/ChannelIcon";

const PLATFORM_CARDS = [
  { name: "WhatsApp Business", sub: "DIRECT CLOUD API", type: "whatsapp" },
  { name: "Instagram Graph", sub: "DM AUTOMATION", type: "instagram" },
  { name: "Facebook Messenger", sub: "COMMERCE FLOWS", type: "facebook" },
  { name: "Shopify Plus", sub: "E-COMMERCE SYNC", type: "shopify" },
  { name: "WooCommerce", sub: "ORDER ENGINE", type: "woo" },
  { name: "Google Sheets", sub: "REAL-TIME SYNC", type: "sheets" },
  { name: "RCS Messaging", sub: "RICH MEDIA", type: "rcs" },
];

const CLIENT_LOGOS = [
  { name: "VerveCart", color: "#0F7A5A" },
  { name: "KalaStudio", color: "#1B6FB5" },
  { name: "AuraClinic", color: "#0B1B2E" },
  { name: "BistroNine", color: "#0F7A5A" },
  { name: "CraftLoom", color: "#1B6FB5" },
  { name: "PulseEvents", color: "#0B1B2E" },
  { name: "NovaRetail", color: "#0F7A5A" },
  { name: "ZenithSpa", color: "#1B6FB5" },
];

function PlatformIcon({ type }: { type: string }) {
  if (type === "whatsapp" || type === "instagram" || type === "facebook" || type === "rcs") {
    return <ChannelIcon channel={type} className="h-5 w-5" />;
  }
  if (type === "shopify") {
    return <ShoppingBag className="h-5 w-5 text-[#0F7A5A]" />;
  }
  if (type === "woo") {
    return <Layers className="h-5 w-5 text-[#1B6FB5]" />;
  }
  return <FileSpreadsheet className="h-5 w-5 text-[#0F7A5A]" />;
}

export function ChannelStrip() {
  const platforms = [
    ...PLATFORM_CARDS,
    ...PLATFORM_CARDS,
    ...PLATFORM_CARDS,
    ...PLATFORM_CARDS,
  ];
  const clients = [
    ...CLIENT_LOGOS,
    ...CLIENT_LOGOS,
    ...CLIENT_LOGOS,
    ...CLIENT_LOGOS,
  ];

  return (
    <section
      aria-label="Trusted clients and platforms"
      className="border-b border-[#E6ECF2] bg-white py-14 lg:py-20 overflow-hidden"
    >
      {/* Top: Trusted Clients */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-[#F6F8FA] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0B1B2E]">
          <Star className="h-3.5 w-3.5 fill-[#29D7A3] text-[#29D7A3]" />
          <span>Trusted by fast-growing brands</span>
        </div>

        <h2 className="mt-4 text-xl font-bold text-[#0B1B2E] sm:text-2xl">
          Brands that{" "}
          <span className="brand-gradient-text">keep every reply moving</span>
        </h2>
        <p className="mt-1.5 text-sm text-[#4A5A6E]">
          Powering customer conversations across retail, clinics, hospitality and agencies.
        </p>
      </div>

      {/* Row 1: Client Logos */}
      <div className="mt-6 overflow-hidden">
        <div className="animate-marquee flex items-center gap-4 [animation-duration:34s]">
          {clients.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-[#E6ECF2] bg-[#F6F8FA] px-5 py-2.5"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  fill={client.color}
                  fillOpacity="0.14"
                />
                <circle cx="12" cy="12" r="4" fill={client.color} />
              </svg>
              <span className="text-sm font-bold tracking-tight text-[#0B1B2E] whitespace-nowrap">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom: Platforms & Integrations */}
      <div className="mx-auto mt-14 max-w-[1440px] px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-2xl font-bold tracking-tight text-[#0B1B2E] sm:text-3xl">
          Connected to the channels &amp; tools you already run
        </h3>
      </div>

      {/* Row 2: Platforms & Integrations */}
      <div className="mt-8 overflow-hidden">
        <div className="animate-marquee flex items-center gap-4">
          {platforms.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex shrink-0 items-center gap-3 rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] px-5 py-3"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-[#E6ECF2]">
                <PlatformIcon type={item.type} />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-[#0B1B2E] whitespace-nowrap">
                  {item.name}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#4A5A6E] whitespace-nowrap">
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
