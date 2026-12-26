import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutAndNetworkSection } from './components/AboutAndNetworkSection';
import { CurriculumSection } from './components/CurriculumSection';
import { AudienceAndFormatSection } from './components/AudienceAndFormatSection';
import { InstructorSection } from './components/InstructorSection';
import { OfferAndFaqSection } from './components/OfferAndFaqSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-navy-950">
      <Header />
      <main>
        <HeroSection />
        <AboutAndNetworkSection />
        <CurriculumSection />
        <AudienceAndFormatSection />
        <InstructorSection />
        <OfferAndFaqSection />
      </main>
      <Footer />
    </div>
  );
}
