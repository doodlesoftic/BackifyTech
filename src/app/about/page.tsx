import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "About BackifyTech",
  description:
    "BackifyTech helps businesses and agencies build useful customer conversations with automation.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  "Consent first.",
  "Plain explanations and clear scope.",
  "A human route in every journey.",
  "Honest reporting, including what did not work.",
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

          <h1 className="max-w-3xl text-[clamp(36px,5vw,56px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
            The team behind your customer conversations
          </h1>

          <div className="mt-10 max-w-2xl">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F7A5A]">
              Our purpose
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-[#4A5A6E]">
              Good marketing does not end when the message is sent. We help businesses listen, reply and follow through.
            </p>
          </div>

          <div className="mt-14">
            <h2 className="text-2xl font-bold text-[#0B1B2E]">How we behave</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PRINCIPLES.map((p) => (
                <div key={p} className="card-surface flex items-start gap-3 p-6">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F7A5A]" />
                  <p className="text-base font-semibold text-[#0B1B2E]">{p}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6 sm:p-10">
            <h2 className="text-xl font-bold text-[#0B1B2E]">Who we help</h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5A6E]">
              Growing businesses, online brands, service providers, enterprises and agencies.
            </p>
          </div>
        </div>
      </section>

      <DemoBanner showImage={false} />
    </>
  );
}
