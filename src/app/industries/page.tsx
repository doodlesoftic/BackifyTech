import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "Messaging Automation by Industry",
  description:
    "See how ecommerce, food, healthcare, beauty, events and agencies can use conversational marketing.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries" }]} />

          <h1 className="max-w-3xl text-[clamp(36px,5vw,56px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
            Journeys shaped around how your customers buy
          </h1>
          <p className="mt-5 text-base text-[#4A5A6E] sm:text-lg">
            Pick your industry to see practical examples.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                href={ind.href}
                className="card-surface group flex flex-col p-6 transition-all hover:-translate-y-0.5 hover:border-[#29D7A3]"
              >
                <h2 className="text-xl font-bold text-[#0B1B2E]">{ind.name}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5A6E]">
                  {ind.shortDesc}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F7A5A]">
                  <span>See examples</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DemoBanner showImage={false} />
    </>
  );
}
