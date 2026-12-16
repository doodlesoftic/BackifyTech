"use client";

import React from "react";
import { HOME_CONTENT } from "@/data/home";
import { ChannelIcon } from "@/components/ChannelIcon";

export function ChannelStrip() {
  const items = HOME_CONTENT.channelStrip;
  const doubled = [...items, ...items];

  return (
    <section
      aria-label="Supported channels"
      className="border-y border-[#E6ECF2] bg-[#F6F8FA] py-6 overflow-hidden"
    >
      <div className="animate-marquee flex items-center gap-6">
        {doubled.map((name, idx) => (
          <div
            key={`${name}-${idx}`}
            className="flex shrink-0 items-center gap-3 rounded-full border border-[#E6ECF2] bg-white px-5 py-2.5 shadow-xs"
          >
            <ChannelIcon channel={name} className="h-5 w-5" />
            <span className="text-sm font-semibold text-[#0B1B2E] whitespace-nowrap">
              {name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
