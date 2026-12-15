import Header from "@/components/Header";
import Hero from "@/components/Hero";
import OfferBar from "@/components/OfferBar";
import WorkSection from "@/components/WorkSection";
import QuoteSection from "@/components/QuoteSection";
import Footer from "@/components/Footer";
import StickyQuote from "@/components/StickyQuote";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <OfferBar />
        <WorkSection />
        <QuoteSection />
      </main>
      <Footer />
      <StickyQuote />
    </>
  );
}
