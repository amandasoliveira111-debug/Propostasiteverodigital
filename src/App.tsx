import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { WhatsAppFloat } from "./components/layout/WhatsAppFloat";
import { Hero } from "./components/sections/Hero";
import { ImpactSection } from "./components/sections/ImpactSection";
import { ProblemSection } from "./components/sections/ProblemSection";
import { ShowcaseSection } from "./components/sections/ShowcaseSection";
import { TeamSection } from "./components/sections/TeamSection";
import { MethodSection } from "./components/sections/MethodSection";
import { DeliverablesSection } from "./components/sections/DeliverablesSection";
import { ProcessSection } from "./components/sections/ProcessSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { CaseJaquelineSection } from "./components/sections/CaseJaquelineSection";
import { CaseMotocellSection } from "./components/sections/CaseMotocellSection";
import { TransformationSection } from "./components/sections/TransformationSection";
import { OfferSection } from "./components/sections/OfferSection";
import { UrgencySection } from "./components/sections/UrgencySection";
import { PaidTrafficSection } from "./components/sections/PaidTrafficSection";
import { FinalCtaSection } from "./components/sections/FinalCtaSection";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <ImpactSection />
        <ProblemSection />
        <ShowcaseSection />
        <TeamSection />
        <MethodSection />
        <DeliverablesSection />
        <ProcessSection />
        <ProjectsSection />
        <CaseJaquelineSection />
        <CaseMotocellSection />
        <TransformationSection />
        <OfferSection />
        <UrgencySection />
        <PaidTrafficSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
