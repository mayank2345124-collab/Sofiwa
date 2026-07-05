import { useEffect } from 'react';
import Lenis from 'lenis';
import { ThemeProvider } from '@/hooks/useTheme';
import ParticleHelix from '@/components/ParticleHelix';
import MouseGlow from '@/components/MouseGlow';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Services from '@/sections/Services';
import WhyChooseMe from '@/sections/WhyChooseMe';
import Statistics from '@/sections/Statistics';
import Pricing from '@/sections/Pricing';
import Portfolio from '@/sections/Portfolio';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider>
      {/* Three.js Background */}
      <ParticleHelix />

      {/* Mouse Glow Effect */}
      <MouseGlow />

      {/* Navigation */}
      <Navigation />

      {/* Page Content */}
      <main className="relative">
        <Hero />
        <About />
        <Services />
        <WhyChooseMe />
        <Statistics />
        <Pricing />
        <Portfolio />
        <Contact />
        <Footer />
      </main>
    </ThemeProvider>
  );
}

export default App;
