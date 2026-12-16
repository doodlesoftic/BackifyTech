import Link from "next/link";

export function Wordmark({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center text-2xl font-bold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A5A] rounded-md ${
        dark ? "text-white" : "text-[#0B1B2E]"
      } ${className}`}
      aria-label="BackifyTech Home"
    >
      <span>Backify</span>
      <span className={dark ? "text-[#29D7A3]" : "text-[#0F7A5A]"}>Tech</span>
    </Link>
  );
}
