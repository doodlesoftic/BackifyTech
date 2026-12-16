import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

interface DemoBannerProps {
  heading?: string;
  text?: string;
  buttonLabel?: string;
  href?: string;
  showImage?: boolean;
}

const DEMO_HIGHLIGHTS = [
  "Walkthrough tailored to your exact use case",
  "Channel, template & opt-in plan for your team",
  "Clear scope, timeline, and itemised quote",
];

export function DemoBanner({
  heading = "See how your customer journey could work",
  text = "Bring one real use case. We will walk through it with you.",
  buttonLabel = "Book a Demo",
  href = "/book-a-demo",
}: DemoBannerProps) {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
        <div className="animate-gradient-drift relative overflow-hidden rounded-3xl border border-[#E6ECF2] bg-gradient-to-br from-[#EEFBF7] via-white to-[#EFF8FE] p-8 shadow-[0_16px_48px_rgba(11,27,46,0.08)] sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#29D7A3]/40 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F7A5A]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Live 1-on-1 Walkthrough</span>
              </div>

              <h2 className="mt-5 text-[clamp(30px,4vw,46px)] font-bold leading-tight tracking-tight text-[#0B1B2E]">
                {heading}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                {text}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={href}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] transition-all hover:bg-[#22c493] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A5A] focus-visible:ring-offset-2"
                >
                  {buttonLabel}
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#E6ECF2] bg-white px-6 py-3 text-base font-semibold text-[#0B1B2E] transition-colors hover:bg-[#F6F8FA]"
                >
                  <span>Explore services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E6ECF2] bg-white/90 p-6 shadow-sm backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
                  What happens in the demo
                </p>
                <ul className="mt-4 space-y-3.5">
                  {DEMO_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium text-[#0B1B2E]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F7A5A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
