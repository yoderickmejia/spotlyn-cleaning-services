import { Intro } from "@/components/Intro";
import { TopBar } from "@/components/TopBar";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { QuoteSection } from "@/components/QuoteForm";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { WhyChoose } from "@/components/WhyChoose";
import { ServiceAreas } from "@/components/ServiceAreas";
import { Reviews } from "@/components/Reviews";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { FloatingQuoteButton } from "@/components/FloatingQuoteButton";
import { JsonLdFaq } from "@/components/JsonLdFaq";

export default function Home() {
  return (
    <>
      <JsonLdFaq />
      <Intro />
      <a
        href="#quote"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-teal-800 focus:px-5 focus:py-2.5 focus:font-semibold focus:text-paper"
      >
        Skip to quote form
      </a>

      <TopBar />
      <Header />

      <main>
        <Hero />
        <TrustStrip />
        <QuoteSection />
        <Services />
        <HowItWorks />
        <WhyChoose />
        <ServiceAreas />
        <Reviews />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <FloatingQuoteButton />
    </>
  );
}
