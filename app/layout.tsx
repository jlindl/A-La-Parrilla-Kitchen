import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import CookieBanner from "@/components/analytics/CookieBanner";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { BUSINESS } from "@/lib/config";
import "./globals.css";

/** Display face — bold, condensed, characterful. Headlines only. */
const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

/** Body face — clean and highly legible for copy and prices. */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: "A La Parrilla Kitchen — Smoked and Grilled, Birmingham | Order Online",
  description:
    "Slow-smoked brisket, crispy pork belly, birria tacos and empanadas, cooked over real fire in Birmingham. Delivery & collection only — order on Deliveroo or Uber Eats.",
  openGraph: {
    title: "A La Parrilla Kitchen — Smoked and Grilled, Birmingham",
    description:
      "Slow-smoked meats over real fire. Delivery & collection across Birmingham — order on Deliveroo or Uber Eats.",
    url: BUSINESS.siteUrl,
    siteName: BUSINESS.name,
    locale: "en_GB",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0a08",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${anton.variable} ${inter.variable}`}>
      <body id="top" className="bg-char-950 font-sans text-cream-50 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ember-500 focus:px-5 focus:py-2.5 focus:font-semibold focus:text-char-950"
        >
          Skip to content
        </a>
        {children}
        {/* Google Analytics 4: Consent Mode v2, cookies only after "Accept" in the banner. */}
        <GoogleAnalytics />
        <CookieBanner />
      </body>
    </html>
  );
}
