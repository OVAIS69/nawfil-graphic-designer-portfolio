import { useEffect, useMemo, useRef } from 'react';
import { WORKS, getWorkThumb } from '../data/portfolioData';
import Reveal from './Reveal';

const ITEMS_PER_ROW = 8;

/**
 * Tilted masonry-style rail. Three rows drifting in alternating directions via
 * pure CSS transform animations (compositor only). The observer pauses the
 * animations while the block is off-screen so zero work is done during the
 * rest of the page scroll.
 */
export default function GridMotion() {
  const rootRef = useRef(null);

  const gridWorks = useMemo(
    () =>
      WORKS.filter((_, index) => index % 4 === 0).map((work) => ({
        stamp: work.f,
        src: getWorkThumb(work.f),
      })),
    []
  );

  const rows = useMemo(
    () =>
      [0, 1, 2].map((rowIndex) =>
        Array.from({ length: ITEMS_PER_ROW }, (_, k) => {
          const idx = (rowIndex * 3 + k) % gridWorks.length;
          return gridWorks[idx];
        })
      ),
    [gridWorks]
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (!('IntersectionObserver' in window)) {
      root.classList.add('is-active');
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        root.classList.toggle('is-active', entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: '80px 0px' }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <Reveal className="grid-motion-showcase">
      <div className="grid-motion" ref={rootRef} aria-hidden="true">
        <div className="gm-plane">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className={`gm-row gm-row--${rowIndex + 1}`}>
              <div className="gm-track">
                {[0, 1].map((copy) => (
                  <div className="gm-group" key={copy}>
                    {row.map((item, k) => (
                      <div className="gm-tile" key={`${copy}-${k}-${item.stamp}`}>
                        <img src={item.src} alt="" loading="lazy" decoding="async" draggable="false" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="gm-vignette" />
      </div>
    </Reveal>
  );
}
