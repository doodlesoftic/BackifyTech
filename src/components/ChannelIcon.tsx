import React from "react";
import { PhoneCall, MessageSquareText, MessagesSquare } from "lucide-react";

export type ChannelId =
  | "whatsapp"
  | "instagram"
  | "facebook"
  | "rcs"
  | "sms"
  | "ai-voice"
  | "whatsapp-marketing"
  | "instagram-automation"
  | "facebook-messenger"
  | "rcs-messaging"
  | "sms-marketing"
  | "ai-voice-call";

export function ChannelIcon({
  channel,
  className = "w-5 h-5",
}: {
  channel: string;
  className?: string;
}) {
  const key = channel.toLowerCase();

  if (key.includes("whatsapp")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.5 21.5l4.46-.918A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2Z"
          fill="#25D366"
        />
        <path
          d="M16.5 14.4c-.25-.125-1.475-.725-1.7-.8-.225-.075-.4-.125-.55.125-.175.25-.65.8-.8.975-.15.175-.3.2-.55.075-.25-.125-1.05-.387-2-1.237-.738-.663-1.238-1.475-1.388-1.725-.15-.25-.012-.387.113-.512.112-.113.25-.3.375-.45.125-.15.175-.25.25-.425.075-.175.037-.325-.025-.45-.063-.125-.55-1.325-.75-1.825-.2-.475-.4-.412-.55-.425h-.475c-.175 0-.45.063-.675.325-.225.25-.875.85-.875 2.075s.9 2.4 1.025 2.575c.125.175 1.775 2.7 4.3 3.788.6.262 1.075.412 1.438.525.6.187 1.15.162 1.587.1.488-.075 1.475-.6 1.688-1.188.2-.587.2-1.087.137-1.187-.062-.1-.225-.163-.475-.288Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key.includes("instagram")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FD5949" />
            <stop offset="50%" stopColor="#D6249F" />
            <stop offset="100%" stopColor="#285AEB" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig-grad)" />
        <rect
          x="6.5"
          y="6.5"
          width="11"
          height="11"
          rx="3.5"
          stroke="#FFFFFF"
          strokeWidth="1.75"
        />
        <circle cx="12" cy="12" r="2.75" stroke="#FFFFFF" strokeWidth="1.75" />
        <circle cx="15.75" cy="8.25" r="1" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key.includes("facebook") || key.includes("messenger")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M12 2C6.477 2 2 6.145 2 11.258c0 2.912 1.455 5.507 3.727 7.204V22l3.405-1.869c.909.252 1.872.387 2.868.387 5.523 0 10-4.145 10-9.26C22 6.145 17.523 2 12 2Z"
          fill="#0084FF"
        />
        <path
          d="m13.06 13.73-2.545-2.715-4.968 2.715 5.465-5.802 2.608 2.715 4.904-2.715-5.464 5.802Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key.includes("rcs")) {
    return <MessagesSquare className={`${className} text-[#1B6FB5]`} aria-hidden="true" />;
  }

  if (key.includes("sms")) {
    return <MessageSquareText className={`${className} text-[#0F7A5A]`} aria-hidden="true" />;
  }

  return <PhoneCall className={`${className} text-[#0B1B2E]`} aria-hidden="true" />;
}
