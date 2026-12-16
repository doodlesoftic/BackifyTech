import Link from "next/link";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center text-xl font-bold tracking-tight text-[#0B1B2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A5A] rounded-md ${className}`}
      aria-label="BackifyTech Home"
    >
      <span>Backify</span>
      <span className="text-[#0F7A5A]">Tech</span>
    </Link>
  );
}
