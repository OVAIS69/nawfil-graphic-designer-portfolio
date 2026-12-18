import { useCallback, useState } from 'react';
import { EMAIL, WORKS } from './data/portfolioData';
import SkyBackdrop from './components/SkyBackdrop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import WorkSection from './components/WorkSection';
import ProcessSection from './components/ProcessSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Lightbox from './components/Lightbox';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = useCallback((index) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const stepLightbox = useCallback((direction) => {
    setLightboxIndex((prev) => {
      if (prev === null || !WORKS.length) return prev;
      return (prev + direction + WORKS.length) % WORKS.length;
    });
  }, []);

  return (
    <>
      <SkyBackdrop />
      <Navbar
        brand={<>Nawfil <span>Khan</span></>}
        links={NAV_LINKS}
        emailUrl={`mailto:${EMAIL}`}
        emailLabel="Email"
      />

      <main id="top">
        <Hero />
        <Intro />
        <WorkSection onOpenLightbox={openLightbox} />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Lightbox activeIndex={lightboxIndex} onClose={closeLightbox} onStep={stepLightbox} />
    </>
  );
}
