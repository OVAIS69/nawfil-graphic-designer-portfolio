import { useState } from 'react';
import { PROCESS_DRAWERS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ProcessSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleDrawer = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section className="process" id="process" aria-label="Design process">
      <div className="container">
        <Reveal className="process-head">
          <span className="kicker kicker--sky">MY PROCESS · 4 DRAWERS</span>
          <span className="kicker kicker--sky">Pull a drawer to open it ↓</span>
        </Reveal>

        <div className="drawers">
          {PROCESS_DRAWERS.map((drawer, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={drawer.num} className={`drawer${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="drawer-handle"
                  aria-expanded={isOpen}
                  onClick={() => toggleDrawer(idx)}
                >
                  <span className="drawer-left">
                    <span className="drawer-num">{drawer.num}</span>
                    <span className="drawer-name">{drawer.name}</span>
                  </span>
                  <span className="drawer-right">
                    <span className="drawer-tag">{drawer.tag}</span>
                    <span className="drawer-arrow" aria-hidden="true">
                      ↓
                    </span>
                  </span>
                </button>
                <div className="drawer-body">
                  <div className="drawer-inner">
                    <div className="drawer-copy">
                      <h4>{drawer.heading}</h4>
                      <p>{drawer.desc}</p>
                      <ul className="drawer-list">
                        {drawer.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                    <figure className="drawer-media">
                      <img src={drawer.img} alt={drawer.imgAlt} loading="lazy" decoding="async" />
                      <figcaption>{drawer.caption}</figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
