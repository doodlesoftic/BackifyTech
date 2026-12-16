import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CHANNELS } from "@/data/site";
import { SERVICES_OVERVIEW } from "@/data/services";
import { ChannelIcon } from "@/components/ChannelIcon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: SERVICES_OVERVIEW.seoTitle,
  description: SERVICES_OVERVIEW.metaDescription,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />

          <div className="max-w-3xl">
            <h1 className="text-[clamp(36px,5vw,56px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
              {SERVICES_OVERVIEW.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
              {SERVICES_OVERVIEW.intro}
            </p>
          </div>

          <div className="mt-14">
            <span className="text-sm font-bold text-[#0F7A5A]">01.</span>
            <h2 className="mt-2 text-2xl font-bold text-[#0B1B2E] sm:text-3xl">
              Choose a channel
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CHANNELS.map((ch) => (
                <Link
                  key={ch.slug}
                  href={ch.href}
                  className="card-surface group flex flex-col p-6 transition-all hover:-translate-y-0.5 hover:border-[#29D7A3]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6ECF2] bg-[#F6F8FA]">
                      <ChannelIcon channel={ch.slug} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#EFF8FE] px-2.5 py-0.5 text-xs font-medium text-[#1B6FB5]">
                      {ch.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0B1B2E]">
                    {ch.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5A6E]">
                    {ch.shortDesc}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F7A5A]">
                    <span>Learn more</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <span className="text-sm font-bold text-[#0F7A5A]">02.</span>
          <h2 className="mt-2 text-2xl font-bold text-[#0B1B2E] sm:text-3xl">
            Which channel for which job
          </h2>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#E6ECF2] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E6ECF2] bg-[#F6F8FA] text-xs font-semibold uppercase tracking-wider text-[#4A5A6E]">
                <tr>
                  <th className="px-6 py-4">Customer need</th>
                  <th className="px-6 py-4">Best-fit channel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6ECF2]">
                {SERVICES_OVERVIEW.channelJobs.map((row) => (
                  <tr key={row.job}>
                    <td className="px-6 py-4 font-medium text-[#0B1B2E]">{row.job}</td>
                    <td className="px-6 py-4 font-semibold text-[#0F7A5A]">{row.channel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <DemoBanner
        heading="Not sure where to begin?"
        text="Bring one real use case. We will walk through it with you."
        showImage={false}
      />
    </>
  );
}
