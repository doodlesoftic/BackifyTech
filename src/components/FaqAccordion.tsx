"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const num = String(idx + 1).padStart(2, "0");
        return (
          <div
            key={item.q}
            className={`rounded-2xl border transition-all duration-200 ${
              isOpen
                ? "border-[#29D7A3] bg-white shadow-[0_12px_32px_rgba(11,27,46,0.06)]"
                : "border-[#E6ECF2] bg-white hover:border-[#29D7A3]/60"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full min-h-[60px] items-center justify-between gap-4 p-4 sm:p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A5A] rounded-2xl"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                    isOpen
                      ? "bg-[#29D7A3] text-[#0B1B2E]"
                      : "bg-[#F6F8FA] text-[#4A5A6E]"
                  }`}
                >
                  {num}
                </span>
                <span className="text-sm font-bold text-[#0B1B2E] sm:text-base">
                  {item.q}
                </span>
              </div>
              {isOpen ? (
                <Minus className="h-4 w-4 shrink-0 text-[#0F7A5A]" />
              ) : (
                <Plus className="h-4 w-4 shrink-0 text-[#4A5A6E]" />
              )}
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 pb-5 px-4 sm:px-5" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden pl-[52px]">
                <p className="text-sm leading-relaxed text-[#4A5A6E]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
