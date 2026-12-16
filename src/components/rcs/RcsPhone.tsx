"use client";

import React from "react";
import { ShieldCheck, ExternalLink } from "lucide-react";
import type { RcsMessageData } from "@/data/rcs";

export function RcsPhone({
  data,
  label = "Sample data",
}: {
  data: RcsMessageData;
  label?: string;
}) {
  return (
    <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[34px] border-[5px] border-[#0B1B2E] bg-[#F4F9FF] text-[#0B1B2E] shadow-[0_24px_60px_rgba(11,27,46,0.16)]">
      {/* Status bar */}
      <div className="flex items-center justify-between bg-white px-5 pt-2.5 pb-1 text-[10px] font-semibold text-[#0B1B2E]">
        <span>9:41</span>
        <div className="h-3 w-14 rounded-full bg-[#0B1B2E]" />
        <span>5G</span>
      </div>

      {/* Verified Sender Header */}
      <div className="flex items-center justify-between border-b border-[#E6ECF2] bg-white px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4FAEF0] text-[10px] font-bold text-[#0B1B2E]">
            {data.brand.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="flex items-center gap-1 text-xs font-bold text-[#0B1B2E]">
              {data.brand}
              <ShieldCheck className="h-3.5 w-3.5 text-[#1B6FB5]" />
            </p>
            <p className="text-[9px] text-[#4A5A6E]">Verified Business</p>
          </div>
        </div>
        <span className="rounded bg-[#EFF8FE] px-1.5 py-0.5 text-[8px] font-semibold text-[#1B6FB5]">
          {label}
        </span>
      </div>

      {/* Message Body */}
      <div className="p-3.5 space-y-2.5 text-xs">
        {data.mode === "carousel" ? (
          <div className="grid grid-cols-2 gap-2">
            {[data.title, "New Arrival"].map((item, idx) => (
              <div
                key={item}
                className="overflow-hidden rounded-xl border border-[#E6ECF2] bg-white shadow-xs"
              >
                <div
                  className={`h-14 ${
                    idx === 0
                      ? "bg-gradient-to-br from-[#EFF8FE] to-[#EEFBF7]"
                      : "bg-gradient-to-br from-[#EEFBF7] to-[#EFF8FE]"
                  }`}
                />
                <div className="p-2">
                  <p className="truncate text-[10px] font-bold text-[#0B1B2E]">{item}</p>
                  <p className="mt-1 text-[9px] font-semibold text-[#1B6FB5]">View &rarr;</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-[#E6ECF2] bg-white shadow-xs">
            {data.mode !== "text" && (
              <div className="flex h-20 items-center justify-center bg-gradient-to-r from-[#EFF8FE] to-[#EEFBF7] px-3 text-center">
                <span className="text-[11px] font-bold text-[#1B6FB5]">
                  {data.imageLabel || "Rich Media Card"}
                </span>
              </div>
            )}
            <div className="p-3">
              <p className="font-bold text-[#0B1B2E]">{data.title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#4A5A6E]">
                {data.body}
              </p>
            </div>
            {data.buttons && data.buttons.length > 0 && (
              <div className="divide-y divide-[#E6ECF2] border-t border-[#E6ECF2]">
                {data.buttons.map((btn) => (
                  <div
                    key={btn}
                    className="flex items-center justify-center gap-1.5 py-2 text-[11px] font-semibold text-[#1B6FB5]"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>{btn}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
