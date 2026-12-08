import { Capabilities } from "@/features/marketing/components/capabilities";
import { ContactSection } from "@/features/marketing/components/contact-section";
import { FaqSection } from "@/features/marketing/components/faq-section";
import { Hero } from "@/features/marketing/components/hero";
import { Manifesto } from "@/features/marketing/components/manifesto";
import { ProcessSection } from "@/features/marketing/components/process-section";
import { Services } from "@/features/marketing/components/services";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Capabilities />
      <Services />
      <Manifesto />
      <ProcessSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
