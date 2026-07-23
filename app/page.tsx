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
import { BUSINESS, ORDER_LINKS } from "@/lib/config";

/** Local-business structured data for search engines. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: BUSINESS.name,
  servesCuisine: ["Colombian", "Latin American", "Barbecue"],
  url: BUSINESS.siteUrl,
  sameAs: [BUSINESS.instagramUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: "260 Windsor Street",
    addressLocality: "Birmingham",
    postalCode: "B7 4DX",
    addressCountry: "GB",
  },
  potentialAction: {
    "@type": "OrderAction",
    target: ORDER_LINKS.ORDER_DIRECT_URL,
  },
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
