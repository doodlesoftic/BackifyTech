import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { SERVICE_DETAILS } from "@/data/services";
import { CHANNELS } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChannelIcon } from "@/components/ChannelIcon";
import { FaqAccordion } from "@/components/FaqAccordion";
import { DemoBanner } from "@/components/DemoBanner";
import { WhatsAppMarketingView } from "@/components/whatsapp/WhatsAppMarketingView";
import { InstagramAutomationView } from "@/components/instagram/InstagramAutomationView";
import { FacebookMessengerView } from "@/components/facebook/FacebookMessengerView";
import { RcsMessagingView } from "@/components/rcs/RcsMessagingView";
import { SmsMarketingView } from "@/components/sms/SmsMarketingView";
import { AiCallingView } from "@/components/ai-calling/AiCallingView";
import { EcommerceAutomationView } from "@/components/ecommerce/EcommerceAutomationView";
import { RestaurantAutomationView } from "@/components/restaurant/RestaurantAutomationView";

export function generateStaticParams() {
  return Object.keys(SERVICE_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug];
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "whatsapp-marketing") {
    return <WhatsAppMarketingView />;
  }
  if (slug === "instagram-automation") {
    return <InstagramAutomationView />;
  }
  if (slug === "facebook-messenger") {
    return <FacebookMessengerView />;
  }
  if (slug === "rcs-messaging") {
    return <RcsMessagingView />;
  }
  if (slug === "sms-marketing") {
    return <SmsMarketingView />;
  }
  if (slug === "ai-calling" || slug === "ai-voice-call") {
    return <AiCallingView />;
  }
  if (slug === "ecommerce-automation") {
    return <EcommerceAutomationView />;
  }
  if (slug === "restaurant-automation") {
    return <RestaurantAutomationView />;
  }
  const service = SERVICE_DETAILS[slug];
  if (!service) notFound();

  const related = CHANNELS.filter((c) => c.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.name },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6ECF2] bg-[#EFF8FE] px-3.5 py-1.5 text-xs font-semibold text-[#1B6FB5]">
                <ChannelIcon channel={service.slug} className="h-4 w-4" />
                <span>{service.badge}</span>
              </div>
              <h1 className="mt-5 text-[clamp(34px,4.5vw,54px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
                {service.h1}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                {service.hero}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/book-a-demo"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#29D7A3] px-7 py-3 text-sm font-semibold text-[#0B1B2E] transition-all hover:bg-[#22c493]"
                >
                  Book a Demo
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E6ECF2] bg-white px-6 py-3 text-sm font-semibold text-[#0B1B2E] hover:bg-[#F6F8FA]"
                >
                  All Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="card-surface bg-[#F6F8FA] p-6">
                <div className="rounded-xl border border-[#E6ECF2] bg-white p-5">
                  <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-3">
                    <div className="flex items-center gap-2.5">
                      <ChannelIcon channel={service.slug} className="h-5 w-5" />
                      <span className="text-sm font-bold text-[#0B1B2E]">
                        {service.name}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-[#0F7A5A]">
                      Sample data
                    </span>
                  </div>
                  <div className="mt-4 space-y-2.5 text-xs">
                    <div className="rounded-lg bg-[#EEFBF7] p-3 text-[#0B1B2E]">
                      Automated flow ready for opt-in contacts.
                    </div>
                    <div className="rounded-lg bg-[#F6F8FA] p-3 text-[#4A5A6E]">
                      Human handover available at any step.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-12">
          {service.sections.map((sec) => (
            <div key={sec.number} className="card-surface p-6 sm:p-10">
              <span className="text-sm font-bold text-[#0F7A5A]">{sec.number}</span>
              <h2 className="mt-2 text-2xl font-bold text-[#0B1B2E]">
                {sec.heading}
              </h2>
              {sec.text && (
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4A5A6E]">
                  {sec.text}
                </p>
              )}
              {sec.bullets && (
                <ul className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-[#0B1B2E] sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F7A5A]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {service.faq.length > 0 && (
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[840px] px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-[#0B1B2E] sm:text-3xl">
              Frequently asked questions
            </h2>
            <FaqAccordion items={service.faq} />
          </div>
        </section>
      )}

      <section className="bg-[#F6F8FA] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#0B1B2E]">Related services</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={r.href}
                className="card-surface p-5 transition-all hover:border-[#29D7A3]"
              >
                <div className="flex items-center gap-2.5">
                  <ChannelIcon channel={r.slug} className="h-5 w-5" />
                  <h3 className="font-bold text-[#0B1B2E]">{r.name}</h3>
                </div>
                <p className="mt-2 text-sm text-[#4A5A6E]">{r.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DemoBanner showImage={false} />
    </>
  );
}
