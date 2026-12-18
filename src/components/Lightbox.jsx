import { useEffect, useRef } from 'react';
import { WORKS, getWorkSrc } from '../data/portfolioData';

export default function Lightbox({ activeIndex, onClose, onStep }) {
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < WORKS.length;

  useEffect(() => {
    if (isOpen) {
      lastFocusedRef.current = document.activeElement;
      document.body.classList.add('is-locked');
      closeBtnRef.current?.focus();
    } else {
      document.body.classList.remove('is-locked');
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
        lastFocusedRef.current.focus();
      }
    }
    return () => {
      document.body.classList.remove('is-locked');
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    // Preload the neighbouring artworks so next/prev feels instant.
    const nextWork = WORKS[(activeIndex + 1) % WORKS.length];
    const prevWork = WORKS[(activeIndex - 1 + WORKS.length) % WORKS.length];
    [nextWork, prevWork].forEach((w) => {
      if (!w) return;
      const img = new Image();
      img.src = getWorkSrc(w.f);
    });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onStep(1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onStep(-1);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, onClose, onStep]);

  if (!isOpen) return null;

  const work = WORKS[activeIndex];

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Artwork viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button ref={closeBtnRef} type="button" className="lb-close" aria-label="Close viewer" onClick={onClose}>
        &times;
      </button>
      <button type="button" className="lb-nav lb-prev" aria-label="Previous artwork" onClick={() => onStep(-1)}>
        ←
      </button>
      <button type="button" className="lb-nav lb-next" aria-label="Next artwork" onClick={() => onStep(1)}>
        →
      </button>
      <figure className="lb-figure">
        <img
          src={getWorkSrc(work.f)}
          alt={`${work.t} — graphic design by Nawfil Khan`}
          decoding="async"
        />
        <figcaption className="lb-caption">
          <h4>{work.t}</h4>
          <p className="lb-desc">{work.d || ''}</p>
          <p className="lb-foot">
            <span className="lb-count">
              {activeIndex + 1} / {WORKS.length}
            </span>
            <span>Nawfil Khan · 2026</span>
          </p>
        </figcaption>
      </figure>
    </div>
  );
}
