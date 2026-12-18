import { BRANDS } from '../data/portfolioData';
import Reveal from './Reveal';

/**
 * CSS-only marquee: transform animation runs on the compositor, pauses on
 * hover/focus, and stops completely for reduced-motion users. No rAF loop.
 */
export default function BrandLogoLoop() {
  return (
    <Reveal className="brand-loop-shell">
      <div className="brand-loop-head">
        <span className="kicker">// BRANDS &amp; CLIENTS</span>
        <span className="kicker">HOVER TO PAUSE</span>
      </div>
      <div
        className="logoloop logoloop--horizontal logoloop--scale-hover"
        role="region"
        aria-label="Brands worked with"
      >
        <div className="logoloop__track">
          {[0, 1].map((copyIdx) => (
            <ul
              key={copyIdx}
              className="logoloop__list"
              role="list"
              aria-hidden={copyIdx === 1 ? 'true' : undefined}
            >
              {BRANDS.map((b) => (
                <li key={`${copyIdx}-${b.mark}`} className="logoloop__item" role="listitem">
                  <div className="logoloop__content">
                    <span className="logoloop__node">
                      <span className="brand-mark" style={{ background: b.color }}>
                        {b.mark}
                      </span>
                      <span className="brand-name">{b.name}</span>
                      <span className="brand-cat">{b.cat}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
