import { useState } from 'react';

/**
 * CSS-only lanyard badge. Previously this was a second WebGL context running
 * Three.js physical materials, a 480 Hz physics solver and per-frame texture
 * updates for a single decorative card. This version is two composited
 * transforms: gentle CSS sway and a 3D flip on click.
 */
export default function Lanyard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="lanyard">
      <div className="lanyard-swing">
        <span className="lanyard-strap" aria-hidden="true" />
        <span className="lanyard-clip" aria-hidden="true" />
        <button
          type="button"
          className={`lanyard-card${flipped ? ' is-flipped' : ''}`}
          onClick={() => setFlipped((v) => !v)}
          aria-label={flipped ? 'Flip lanyard card to the front' : 'Flip lanyard card to the back'}
          aria-pressed={flipped}
        >
          <span className="lanyard-face lanyard-face--front" aria-hidden="true">
            <span className="lanyard-hole" />
            <span className="lanyard-mono">NK</span>
            <span className="lanyard-rule" />
            <span className="lanyard-name">Nawfil Khan</span>
            <span className="lanyard-role">Graphic Designer</span>
          </span>
          <span className="lanyard-face lanyard-face--back" aria-hidden="true">
            <span className="lanyard-hole" />
            <span className="lanyard-back-kicker">PORTFOLIO ISSUE</span>
            <span className="lanyard-back-no">No. 001</span>
            <span className="lanyard-rule" />
            <span className="lanyard-role">Mumbai · India</span>
            <span className="lanyard-back-foot">Brand Identity · Packaging · Key Art</span>
          </span>
        </button>
      </div>
    </div>
  );
}
