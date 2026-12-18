import { useEffect, useRef } from 'react';
import { CURRENTLY_PHRASES } from '../data/portfolioData';
import Lanyard from './Lanyard';

export default function Hero() {
  const currentlyRef = useRef(null);

  useEffect(() => {
    const el = currentlyRef.current;
    if (!el) return undefined;

    let phraseIndex = 0;
    let charIndex = CURRENTLY_PHRASES[0].length;
    let deleting = true;
    let timerId = 0;

    const tick = () => {
      const phrase = CURRENTLY_PHRASES[phraseIndex];
      if (deleting) {
        charIndex -= 1;
        if (charIndex <= 0) {
          charIndex = 0;
          deleting = false;
          phraseIndex = (phraseIndex + 1) % CURRENTLY_PHRASES.length;
          el.textContent = '';
          timerId = window.setTimeout(tick, 320);
          return;
        }
      } else {
        charIndex += 1;
        if (charIndex >= phrase.length) {
          charIndex = phrase.length;
          deleting = true;
          el.textContent = phrase;
          timerId = window.setTimeout(tick, 2600);
          return;
        }
      }
      el.textContent = phrase.slice(0, charIndex);
      timerId = window.setTimeout(tick, deleting ? 34 : 58);
    };

    timerId = window.setTimeout(tick, 2600);
    return () => window.clearTimeout(timerId);
  }, []);

  return (
    <section className="hero" aria-label="Introduction">
      <Lanyard />

      <div className="hero-marker hero-marker--left pop" style={{ '--pop-delay': '0.95s' }}>
        <span className="plus" aria-hidden="true">+</span>
        <span className="marker-txt">NO. 001 — PORTFOLIO ISSUE</span>
      </div>
      <div className="hero-marker hero-marker--right pop" style={{ '--pop-delay': '1s' }}>
        <span className="marker-txt">MUMBAI, IN — GRAPHIC DESIGNER</span>
        <span className="plus" aria-hidden="true">+</span>
      </div>

      <div className="hero-center">
        <div className="currently pop" style={{ '--pop-delay': '0.16s' }}>
          <span className="status-dot" aria-hidden="true" />
          <span className="currently-label">currently:</span>
          <span className="currently-value" ref={currentlyRef}>
            designing brand identities
          </span>
        </div>

        <h1 className="hero-title">
          <span className="line line-soft pop" style={{ '--pop-delay': '0.28s' }}>
            Design.
          </span>
          <span className="line line-outline pop" style={{ '--pop-delay': '0.4s' }}>
            Direct.
          </span>
          <span className="line line-italic pop" style={{ '--pop-delay': '0.52s' }}>
            Tell stories.
          </span>
        </h1>

        <p className="hero-note pop" style={{ '--pop-delay': '0.66s' }}>
          <span>Nawfil Khan</span>
          <span className="hero-note-sep" aria-hidden="true">/</span>
          <span>Brand identity · Packaging · Key art</span>
        </p>
      </div>

      <a className="hero-scroll pop" href="#work" style={{ '--pop-delay': '0.8s' }}>
        <span>selected work</span>
        <span className="scroll-arrow" aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
