import React from "react";
import { ChannelIcon } from "./ChannelIcon";

export function FloatingWhatsApp() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  if (!number) return null;

  const cleanNumber = number.replace(/[^0-9]/g, "");
  if (!cleanNumber) return null;

  return (
    <a
      href={`https://wa.me/${cleanNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full border border-[#E6ECF2] bg-white shadow-[0_12px_32px_rgba(11,27,46,0.14)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A5A]"
    >
      <ChannelIcon channel="whatsapp" className="h-7 w-7" />
    </a>
  );
}
