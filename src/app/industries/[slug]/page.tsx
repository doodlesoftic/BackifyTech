import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { INDUSTRY_DETAILS } from "@/data/industries";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChannelIcon } from "@/components/ChannelIcon";
import { FaqAccordion } from "@/components/FaqAccordion";
import { DemoBanner } from "@/components/DemoBanner";
import { HealthcareView } from "@/components/industries/HealthcareView";
import { SalonsSpasView } from "@/components/industries/SalonsSpasView";
import { AgenciesView } from "@/components/industries/AgenciesView";

export function generateStaticParams() {
  return Object.keys(INDUSTRY_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRY_DETAILS[slug];
  if (!industry) return {};
  return {
    title: industry.seoTitle,
    description: industry.metaDescription,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "healthcare") {
    return <HealthcareView />;
  }
  if (slug === "salons-spas") {
    return <SalonsSpasView />;
  }
  if (slug === "agencies") {
    return <AgenciesView />;
  }
  const industry = INDUSTRY_DETAILS[slug];
  if (!industry) notFound();

  return (
    <>
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Industries", href: "/industries" },
              { label: industry.name },
            ]}
          />

          <h1 className="max-w-3xl text-[clamp(34px,4.5vw,54px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
            {industry.h1}
          </h1>

          {industry.problem && (
            <div className="mt-8 rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6 sm:p-8 max-w-3xl">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F7A5A]">
                The problem
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#0B1B2E] sm:text-lg">
                {industry.problem}
              </p>
            </div>
          )}

          <div className="mt-10">
            <Link
              href={industry.ctaHref || "/book-a-demo"}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] transition-all hover:bg-[#22c493]"
            >
              {industry.ctaLabel || "Book a Demo"}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="card-surface p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-[#0B1B2E]">
              {industry.slug === "agencies" ? "What we can take on" : "Journeys"}
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {industry.journeys.map((j) => (
                <li key={j} className="flex items-start gap-3 text-base text-[#0B1B2E]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F7A5A]" />
                  <span>{j}</span>
                </li>
              ))}
            </ul>
          </div>

          {industry.noteTitle && industry.noteBody && (
            <div className="rounded-2xl border border-[#29D7A3]/40 bg-[#EEFBF7] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#0B1B2E]">{industry.noteTitle}</h2>
              <p className="mt-2 text-base leading-relaxed text-[#4A5A6E]">
                {industry.noteBody}
              </p>
            </div>
          )}

          <div>
            <h2 className="text-lg font-bold text-[#0B1B2E]">Channels</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {industry.channels.map((ch) => (
                <div
                  key={ch}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-white px-4 py-2 text-sm font-semibold text-[#0B1B2E]"
                >
                  <ChannelIcon channel={ch} className="h-4 w-4" />
                  <span>{ch}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {industry.faq && industry.faq.length > 0 && (
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[840px] px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-[#0B1B2E]">FAQ</h2>
            <FaqAccordion items={industry.faq} />
          </div>
        </section>
      )}

      <DemoBanner showImage={false} />
    </>
  );
}
