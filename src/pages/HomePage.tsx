import { Hero } from "../components/Hero";
import { SocialProof } from "../components/SocialProof";
import { Features } from "../components/Features";
import { HowItWorks } from "../components/HowItWorks";
import { Stats } from "../components/Stats";
import { Testimonials } from "../components/Testimonials";
import { UseCases } from "../components/UseCases";
import { Integrations } from "../components/Integrations";
import { CTA } from "../components/CTA";

export function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Stats />
      <Features />
      <HowItWorks />
      <Testimonials />
      <UseCases />
      <Integrations />
      <CTA />
    </>
  );
}
