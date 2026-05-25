'use client';

import { useState } from 'react';
import Header from './components/layout/header';
import Footer from './components/layout/footer';
import Hero from './components/sections/hero';
import About from './components/sections/about';
import Services from './components/sections/services';
import Impact from './components/sections/impact';
import Testimonials from './components/sections/testimonials';
import Stats from './components/sections/stats';
import Contact from './components/sections/contact';
import DonationCta from './components/sections/donation-cta';
import ScrollToTop from './components/ui/scroll-to-top';
import Loader from './components/ui/loader';

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Header ready={loaded} />
      <main>
        <Hero ready={loaded} />
        <About />
        <Services />
        <Impact />
        <Stats />
        <Testimonials />
        <Contact />
        <DonationCta />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
