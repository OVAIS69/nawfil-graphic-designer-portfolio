const CLOUD_COUNT = 10;

/**
 * Decorative sky. Pure CSS: no WebGL context, no per-frame shader, no JS.
 * The soft rays are static gradients rasterised once by the browser.
 */
export default function SkyBackdrop() {
  return (
    <>
      <div className="sky" aria-hidden="true">
        <div className="sun-rays" />
        <div className="clouds">
          {Array.from({ length: CLOUD_COUNT }, (_, idx) => (
            <span key={idx} className={`cloud c${idx + 1}`} />
          ))}
        </div>
      </div>

      <div className="grain" aria-hidden="true" />

      <div className="floating-lines" aria-hidden="true">
        <span className="line-ribbon ribbon-1" />
        <span className="line-ribbon ribbon-2" />
        <span className="line-ribbon ribbon-3" />
        <span className="line-ribbon ribbon-4" />
        <span className="line-ribbon ribbon-5" />
      </div>
    </>
  );
}
