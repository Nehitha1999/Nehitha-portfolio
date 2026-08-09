import { useSmoothScroll } from '@/hooks/use-smooth-scroll';
import { AuroraBackground } from '@/components/aurora-background';
import { CursorGlow } from '@/components/cursor-glow';
import { ScrollProgress } from '@/components/scroll-progress';
import { Loader } from '@/components/loader';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { Navbar } from '@/components/sections/navbar';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Skills } from '@/components/sections/skills';
import { Services } from '@/components/sections/services';
import { Projects } from '@/components/sections/projects';
import { WorkProcess } from '@/components/sections/work-process';
import { Testimonials } from '@/components/sections/testimonials';
import { Pricing } from '@/components/sections/pricing';
import { Dashboard } from '@/components/sections/dashboard';
import { Faq } from '@/components/sections/faq';
import { ContactCta } from '@/components/sections/contact-cta';
import { WhyHireMe } from '@/components/sections/why-hire-me';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';

function Portfolio() {
  useSmoothScroll();

  return (
    <>
      <Loader />
      <CursorGlow />
      <ScrollProgress />
      <AuroraBackground />
      <Navbar />
      <WhatsAppButton />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <WorkProcess />
        <Testimonials />
        <Pricing />
        <Dashboard />
        <Faq />
        <ContactCta />
        <WhyHireMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return <Portfolio />;
}

export default App;
