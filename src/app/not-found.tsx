import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white py-24 lg:py-36">
      <div className="mx-auto max-w-[600px] px-4 text-center sm:px-6">
        <h1 className="text-[clamp(32px,4vw,48px)] font-bold tracking-tight text-[#0B1B2E]">
          This message did not deliver
        </h1>
        <p className="mt-4 text-base text-[#4A5A6E] sm:text-lg">
          The page may have moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#29D7A3] px-6 py-2.5 text-sm font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
          >
            Home
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E6ECF2] bg-white px-6 py-2.5 text-sm font-semibold text-[#0B1B2E] hover:bg-[#F6F8FA]"
          >
            Services
          </Link>
          <Link
            href="/book-a-demo"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E6ECF2] bg-white px-6 py-2.5 text-sm font-semibold text-[#0B1B2E] hover:bg-[#F6F8FA]"
          >
            Book a Demo
          </Link>
        </div>
      </div>
    </section>
  );
}
