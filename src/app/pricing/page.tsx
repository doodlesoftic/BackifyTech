import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Plans and Pricing",
  description:
    "Compare BackifyTech plans for starting, growing and multi-channel teams. Request a quote.",
  alternates: { canonical: "/pricing" },
};

const PLANS = [
  {
    name: "Starter",
    desc: "One channel, basic flows, shared inbox, setup guidance.",
    features: [
      "One messaging channel",
      "Basic automated flows",
      "Shared team inbox",
      "Setup guidance",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    desc: "Up to three channels, campaign journeys, integration planning, regular review.",
    features: [
      "Up to three channels",
      "Campaign journeys",
      "Integration planning",
      "Regular review",
    ],
    highlighted: true,
  },
  {
    name: "Scale",
    desc: "All channels, custom flows and integrations, priority support terms agreed in writing.",
    features: [
      "All six channels",
      "Custom flows and integrations",
      "Priority support terms agreed in writing",
    ],
    highlighted: false,
  },
];

const PRICING_FAQ = [
  {
    q: "Is there a free trial?",
    a: "Ask us during your demo what we can set up for evaluation.",
  },
  {
    q: "Can I change plans?",
    a: "Yes, changes are agreed in writing with their effective date.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Pricing" }]} />

          <h1 className="max-w-3xl text-[clamp(36px,5vw,56px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
            A plan sized to your channels and volume
          </h1>

          <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`card-surface flex flex-col p-8 ${
                  plan.highlighted
                    ? "border-[#29D7A3] ring-2 ring-[#29D7A3]/20 lg:-translate-y-2"
                    : ""
                }`}
              >
                <h2 className="text-2xl font-bold text-[#0B1B2E]">{plan.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5A6E]">
                  {plan.desc}
                </p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-[#E6ECF2] pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-[#0B1B2E]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F7A5A]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/book-a-demo"
                  className={`mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? "bg-[#29D7A3] text-[#0B1B2E] hover:bg-[#22c493]"
                      : "border border-[#E6ECF2] bg-white text-[#0B1B2E] hover:bg-[#F6F8FA]"
                  }`}
                >
                  Book a Demo
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6 sm:p-10">
            <h2 className="text-xl font-bold text-[#0B1B2E]">What affects the quote</h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#4A5A6E]">
              Channels, message and call volume, number of flows, integrations and support needs. Meta, carrier and call charges are extra and itemised.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[840px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-[#0B1B2E]">FAQ</h2>
          <FaqAccordion items={PRICING_FAQ} />
        </div>
      </section>
    </>
  );
}
