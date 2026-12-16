import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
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
    tag: "For teams starting on one channel",
    desc: "One channel, basic flows, shared inbox, setup guidance.",
    features: [
      "One messaging channel",
      "Basic automated flows",
      "Shared team inbox",
      "Account & template setup guidance",
    ],
    featured: false,
  },
  {
    name: "Growth",
    tag: "Most popular",
    desc: "Up to three channels, campaign journeys, integration planning, regular review.",
    features: [
      "Up to three messaging channels",
      "Scheduled & triggered campaign journeys",
      "Store, sheet, or CRM integration planning",
      "Regular performance & flow review",
      "Shared team inbox with assignment",
    ],
    featured: true,
  },
  {
    name: "Scale",
    tag: "For multi-channel & high-volume teams",
    desc: "All channels, custom flows and integrations, priority support terms agreed in writing.",
    features: [
      "All six channels (WhatsApp, IG, FB, RCS, SMS, AI Voice)",
      "Custom automation flows & integrations",
      "Priority support terms agreed in writing",
      "Dedicated onboarding & review",
    ],
    featured: false,
  },
];

const QUOTE_FACTORS = [
  { title: "Channels", desc: "Which messaging and voice channels you activate." },
  { title: "Message & call volume", desc: "Monthly broadcast, reply, and voice call volume." },
  { title: "Flows & integrations", desc: "Number of automated journeys and store/CRM connections." },
  { title: "Support needs", desc: "Onboarding, review cadence, and team size." },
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
  {
    q: "Are Meta, carrier, and call charges included?",
    a: "Meta, carrier and call charges are extra and itemised separately from our service fee.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Pricing" }]} />

          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-[#EEFBF7] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
              <Sparkles className="h-3.5 w-3.5" />
              TRANSPARENT QUOTES
            </span>
            <h1 className="mt-5 text-[clamp(36px,5vw,58px)] font-bold leading-[1.08] tracking-tight text-[#0B1B2E]">
              A plan sized to your{" "}
              <span className="brand-gradient-text">channels and volume</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#4A5A6E] sm:text-lg">
              Start with the channels your customers use most. Meta, carrier and call charges are extra and itemised.
            </p>
          </div>

          {/* 3-Column Plan Cards */}
          <div className="mx-auto mt-14 grid max-w-[1160px] grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col rounded-3xl border p-8 transition-all ${
                  plan.featured
                    ? "border-[#29D7A3] bg-[#0B1B2E] text-white shadow-[0_24px_60px_rgba(11,27,46,0.2)] lg:-translate-y-3"
                    : "border-[#E6ECF2] bg-white text-[#0B1B2E] shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-2xl font-bold">{plan.name}</h2>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      plan.featured
                        ? "bg-[#29D7A3] text-[#0B1B2E]"
                        : "bg-[#F6F8FA] text-[#4A5A6E]"
                    }`}
                  >
                    {plan.tag}
                  </span>
                </div>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    plan.featured ? "text-slate-300" : "text-[#4A5A6E]"
                  }`}
                >
                  {plan.desc}
                </p>

                <div
                  className={`my-6 border-t ${
                    plan.featured ? "border-white/15" : "border-[#E6ECF2]"
                  }`}
                />

                <ul className="flex-1 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.featured ? "text-[#29D7A3]" : "text-[#0F7A5A]"
                        }`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/book-a-demo"
                  className={`mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all ${
                    plan.featured
                      ? "bg-[#29D7A3] text-[#0B1B2E] hover:bg-[#22c493]"
                      : "border border-[#E6ECF2] bg-[#F6F8FA] text-[#0B1B2E] hover:bg-[#EEFBF7] hover:border-[#29D7A3]"
                  }`}
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What affects the quote */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24 border-y border-[#E6ECF2]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-[#0B1B2E] sm:text-3xl">
            What affects the quote
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUOTE_FACTORS.map((qf) => (
              <div key={qf.title} className="rounded-2xl border border-[#E6ECF2] bg-white p-6">
                <h3 className="text-base font-bold text-[#0B1B2E]">{qf.title}</h3>
                <p className="mt-2 text-sm text-[#4A5A6E]">{qf.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[840px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold text-[#0B1B2E] sm:text-3xl">
            Pricing FAQ
          </h2>
          <FaqAccordion items={PRICING_FAQ} />
        </div>
      </section>
    </>
  );
}
