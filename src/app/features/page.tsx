import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "Campaign, Chatbot and Inbox Features",
  description:
    "Explore broadcasts, chatbot flows, shared inbox, cart reminders, bookings and reporting.",
  alternates: { canonical: "/features" },
};

const FEATURE_SECTIONS = [
  {
    number: "01.",
    title: "Campaigns",
    bullets: [
      "Segmented broadcasts",
      "Scheduled and triggered follow-ups",
      "Template library",
    ],
    sampleTitle: "Broadcast Schedule",
    sampleNote: "Opted-in segment: Repeat buyers",
  },
  {
    number: "02.",
    title: "Automation",
    bullets: [
      "Chatbot flows for common questions",
      "Lead qualification",
      "Cart and unfinished-order reminders",
      "Appointment booking",
    ],
    sampleTitle: "Flow Builder",
    sampleNote: "Trigger -> Reply -> Handover",
  },
  {
    number: "03.",
    title: "Team inbox",
    bullets: [
      "Messaging conversations in one view",
      "Assignment, notes and tags",
      "Human handover",
    ],
    sampleTitle: "Shared Inbox",
    sampleNote: "Assigned to Support Team",
  },
  {
    number: "04.",
    title: "Reporting",
    bullets: [
      "Delivery, read and reply trends where the channel provides them",
      "Campaign comparison",
      "Enquiry and booking tracking",
    ],
    sampleTitle: "Campaign Summary",
    sampleNote: "Sample data: 92% delivered",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Features" }]} />
          <h1 className="max-w-3xl text-[clamp(36px,5vw,56px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
            Tools for every step between first message and repeat sale
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#4A5A6E] sm:text-lg">
            Availability varies by channel and plan. We confirm the fit during your demo.
          </p>

          <div className="mt-14 space-y-10">
            {FEATURE_SECTIONS.map((sec, idx) => (
              <div
                key={sec.number}
                className="card-surface grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12"
              >
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <span className="text-sm font-bold text-[#0F7A5A]">{sec.number}</span>
                  <h2 className="mt-2 text-2xl font-bold text-[#0B1B2E] sm:text-3xl">
                    {sec.title}
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-base text-[#0B1B2E]">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F7A5A]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
                    <div className="rounded-lg border border-[#E6ECF2] bg-white p-4">
                      <div className="flex items-center justify-between text-[11px] text-[#4A5A6E] mb-2">
                        <span className="font-semibold text-[#0B1B2E]">{sec.sampleTitle}</span>
                        <span>Sample data</span>
                      </div>
                      <p className="text-sm font-medium text-[#0F7A5A]">{sec.sampleNote}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DemoBanner showImage={false} />
    </>
  );
}
