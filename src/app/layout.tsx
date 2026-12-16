import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://backifytech.com"),
  title: {
    default: "WhatsApp & Omnichannel Marketing Platform | BackifyTech",
    template: "%s | BackifyTech",
  },
  description:
    "BackifyTech helps businesses market, sell and support on WhatsApp, Instagram, Facebook, RCS, SMS and AI voice. Book a demo.",
  openGraph: {
    type: "website",
    siteName: "BackifyTech",
    title: "WhatsApp & Omnichannel Marketing Platform | BackifyTech",
    description:
      "BackifyTech helps businesses market, sell and support on WhatsApp, Instagram, Facebook, RCS, SMS and AI voice. Book a demo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="min-h-screen flex flex-col bg-white text-[#4A5A6E] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#29D7A3] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#0B1B2E] focus:shadow-lg"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
