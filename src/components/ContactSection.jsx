import { useEffect, useRef, useState } from 'react';
import { EMAIL } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ContactSection() {
  const [copyLabel, setCopyLabel] = useState('Copy address');
  const timerRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = () => {
    const done = () => {
      setCopyLabel('Copied ✓');
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setCopyLabel('Copy address');
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(EMAIL)
        .then(done)
        .catch(() => {
          setCopyLabel(EMAIL);
        });
    } else {
      const field = document.createElement('textarea');
      field.value = EMAIL;
      document.body.appendChild(field);
      field.select();
      try {
        document.execCommand('copy');
        done();
      } catch {
        setCopyLabel(EMAIL);
      }
      document.body.removeChild(field);
    }
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contactHeading">
      <div className="container">
        <Reveal className="contact-card">
          <div className="contact-top">
            <span className="status-dot status-dot--live" aria-hidden="true" />
            <span className="kicker kicker--light">OPEN FOR FREELANCE &amp; COMMISSIONS</span>
          </div>

          <h2 className="contact-title" id="contactHeading">
            Have a project in mind?
            <br />
            <span className="contact-italic">Let’s make it worth looking at.</span>
          </h2>

          <p className="contact-sub">
            Brand identity, campaign art, packaging promos, key art and retainer design work.
          </p>

          <div className="contact-actions">
            <a className="contact-email" href={`mailto:${EMAIL}`}>
              <span className="contact-email-label">Email</span>
              <span className="contact-email-value">{EMAIL}</span>
              <svg
                className="contact-email-arrow"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>

            <button className="copy-btn" type="button" onClick={handleCopy}>
              <span>{copyLabel}</span>
            </button>
          </div>
        </Reveal>

        <footer className="colophon">
          <div className="colophon-left">
            <span className="colophon-name">Nawfil Khan</span>
            <span className="colophon-role">Graphic Designer · Portfolio Issue No. 001</span>
          </div>
          <div className="colophon-mid">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div className="colophon-right">
            <span>Selected work, 2021—2026</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
