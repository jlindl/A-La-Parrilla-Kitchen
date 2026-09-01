import About from "@/components/About";
import DeliveryInfo from "@/components/DeliveryInfo";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MenuHighlights from "@/components/MenuHighlights";
import MenuSection from "@/components/MenuSection";
import MobileOrderBar from "@/components/MobileOrderBar";
import OrderOptions from "@/components/OrderOptions";
import TrustBar from "@/components/TrustBar";
import { BUSINESS, OPENING_HOURS, ORDER_PLATFORMS } from "@/lib/config";

/** Local-business structured data for search engines. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: BUSINESS.name,
  servesCuisine: ["Barbecue", "Grill", "Smokehouse"],
  url: BUSINESS.siteUrl,
  sameAs: [BUSINESS.instagramUrl, BUSINESS.tiktokUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: "260 Windsor Street",
    addressLocality: "Birmingham",
    postalCode: "B7 4DX",
    addressCountry: "GB",
  },
  openingHoursSpecification: OPENING_HOURS.spec.map((slot) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: slot.days,
    opens: slot.opens,
    closes: slot.closes,
  })),
  potentialAction: ORDER_PLATFORMS.map((platform) => ({
    "@type": "OrderAction",
    target: platform.url,
    deliveryMethod: "http://purl.org/goodrelations/v1#DeliveryModeOwnFleet",
  })),
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <TrustBar />
        <MenuHighlights />
        <MenuSection />
        <OrderOptions />
        <About />
        <DeliveryInfo />
      </main>
      <Footer />
      <MobileOrderBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
