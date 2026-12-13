import { memo } from 'react';
import { HeroSection } from '../components/HeroSection';
import { ExpertiseSection } from '../components/ExpertiseSection';
import { ChiselShowcaseSection } from '../components/ChiselShowcaseSection';
import { LeadershipSection } from '../components/LeadershipSection';
import { ContactSection } from '../components/ContactSection';

export const HomePage = memo(function HomePage() {
  return (
    <main>
      <HeroSection />
      <ExpertiseSection />
      <ChiselShowcaseSection />
      <LeadershipSection />
      <ContactSection />
    </main>
  );
});

HomePage.displayName = 'HomePage';
