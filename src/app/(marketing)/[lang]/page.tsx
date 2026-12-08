import { AudienceSection } from "@/features/marketing/components/audience-section";
import { Capabilities } from "@/features/marketing/components/capabilities";
import { ContactSection } from "@/features/marketing/components/contact-section";
import { DiagnosisSection } from "@/features/marketing/components/diagnosis-section";
import { FaqSection } from "@/features/marketing/components/faq-section";
import { Hero } from "@/features/marketing/components/hero";
import { Manifesto } from "@/features/marketing/components/manifesto";
import { PricingSection } from "@/features/marketing/components/pricing-section";
import { ProcessSection } from "@/features/marketing/components/process-section";
import { Services } from "@/features/marketing/components/services";
import { TeamSection } from "@/features/marketing/components/team-section";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <AudienceSection />
      <Capabilities />
      <Services />
      <Manifesto />
      <ProcessSection />
      <DiagnosisSection />
      <FaqSection />
      <TeamSection />
      <PricingSection />
      <ContactSection />
    </main>
  );
}
