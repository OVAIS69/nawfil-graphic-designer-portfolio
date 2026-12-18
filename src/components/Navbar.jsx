import { useEffect, useRef, useState } from 'react';

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <rect x="3.4" y="5.8" width="17.2" height="12.4" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="m4.6 7.2 7.4 5.4 7.4-5.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="M12 2.7a9.5 9.5 0 0 0-3 18.52c.48.09.66-.2.66-.46v-1.67c-2.67.58-3.23-1.14-3.23-1.14-.44-1.1-1.07-1.4-1.07-1.4-.87-.6.07-.59.07-.59.96.07 1.47.99 1.47.99.86 1.47 2.25 1.05 2.8.8.09-.62.34-1.05.61-1.29-2.13-.24-4.37-1.06-4.37-4.7 0-1.04.37-1.89.98-2.55-.1-.24-.43-1.21.09-2.52 0 0 .8-.26 2.61.97A9.1 9.1 0 0 1 12 7.34a9 9 0 0 1 2.38.32c1.81-1.23 2.6-.97 2.6-.97.53 1.31.2 2.28.1 2.52.61.66.98 1.51.98 2.55 0 3.65-2.25 4.46-4.39 4.7.35.3.65.88.65 1.77v2.63c0 .25.18.55.66.46A9.5 9.5 0 0 0 12 2.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Floating glass navbar. Scroll updates are rAF-throttled and React state is
 * only touched when a boolean/section actually changes — the scroll progress
 * bar is written straight to the DOM transform. No re-render per scroll frame.
 */
export default function Navbar({
  brand = <>Nawfil <span>Khan</span></>,
  links = [],
  githubUrl = 'https://github.com',
  emailUrl,
  emailLabel = 'Email',
}) {
  const [atTop, setAtTop] = useState(true);
  const [direction, setDirection] = useState('up');
  const [activeHref, setActiveHref] = useState(links[0]?.href ?? '');
  const progressRef = useRef(null);
  const navState = useRef({ atTop: true, direction: 'up', activeHref: links[0]?.href ?? '' });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      const state = navState.current;

      const nextAtTop = y < 8;
      if (nextAtTop !== state.atTop) {
        state.atTop = nextAtTop;
        setAtTop(nextAtTop);
      }

      if (delta > 4 && state.direction !== 'down') {
        state.direction = 'down';
        setDirection('down');
      } else if (delta < -4 && state.direction !== 'up') {
        state.direction = 'up';
        setDirection('up');
      }

      if (progressRef.current) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      const marker = window.innerHeight * 0.34;
      let next = links[0]?.href ?? '';
      for (const link of links) {
        if (!link.href.startsWith('#')) continue;
        const section = document.getElementById(link.href.slice(1));
        if (section && section.getBoundingClientRect().top <= marker) next = link.href;
      }
      if (next !== state.activeHref) {
        state.activeHref = next;
        setActiveHref(next);
      }

      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [links]);

  const floating = !atTop;
  const compact = floating && direction === 'down';

  return (
    <>
      <div ref={progressRef} className="msn-progress" aria-hidden="true" />
      <nav className={`msn-nav${floating ? ' is-floating' : ''}${compact ? ' is-compact' : ''}`} aria-label="Primary navigation">
        <div className="msn-shell">
          <a className="msn-brand" href="#top" aria-label="Go to top">
            {brand}
          </a>
          <div className="msn-links">
            {links.map((link) => (
              <a aria-current={activeHref === link.href ? 'location' : undefined} href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="msn-actions">
            {emailUrl ? (
              <a className="msn-button msn-github" href={emailUrl} aria-label={`Email ${emailLabel} in your mail app`}>
                <MailIcon />
                <span>{emailLabel}</span>
              </a>
            ) : (
              <a className="msn-button msn-github" href={githubUrl} target="_blank" rel="noreferrer" aria-label="Open GitHub in a new tab">
                <GithubIcon />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
