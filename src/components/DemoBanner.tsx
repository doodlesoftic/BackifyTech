import React from "react";
import Link from "next/link";
import Image from "next/image";

interface DemoBannerProps {
  heading?: string;
  text?: string;
  buttonLabel?: string;
  href?: string;
  showImage?: boolean;
}

export function DemoBanner({
  heading = "See how your customer journey could work",
  text = "Bring one real use case. We will walk through it with you.",
  buttonLabel = "Book a Demo",
  href = "/book-a-demo",
  showImage = true,
}: DemoBannerProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="animate-gradient-drift relative overflow-hidden rounded-2xl border border-[#E6ECF2] bg-gradient-to-br from-[#EEFBF7] via-white to-[#EFF8FE] p-8 shadow-[0_12px_32px_rgba(11,27,46,0.07)] sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className={showImage ? "lg:col-span-7" : "lg:col-span-12 text-center"}>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B1B2E] sm:text-4xl">
                {heading}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                {text}
              </p>
              <div className="mt-8">
                <Link
                  href={href}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] transition-all hover:bg-[#22c493] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A5A] focus-visible:ring-offset-2"
                >
                  {buttonLabel}
                </Link>
              </div>
            </div>
            {showImage && (
              <div className="lg:col-span-5">
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-[#E6ECF2] bg-white">
                  <Image
                    src="/images/home/cta.webp"
                    alt="Two colleagues reviewing a laptop in a bright office"
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
