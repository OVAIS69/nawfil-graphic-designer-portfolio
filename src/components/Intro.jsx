import Reveal from './Reveal';

export default function Intro() {
  return (
    <section className="intro reveal-on-load reveal-on-load-delay-1" aria-label="Practice overview">
      <div className="container">
        <Reveal className="intro-card">
          <div className="intro-top">
            <span className="kicker">// THE PRACTICE</span>
            <span className="kicker">EST. 2021</span>
          </div>

          <div className="intro-main">
            <Reveal as="p" className="intro-lede">
              I’m <strong>Nawfil</strong> — a graphic designer who turns a brief into a visual system that has to work in a shop window, a product page and a stadium screen at the same time.
            </Reveal>

            <Reveal as="p" className="intro-body" delay={80}>
              Luxury jewellery identity and campaign art, FMCG packaging promos, esports key art and festival posters. Every piece is built on deliberate hierarchy, typographic discipline and retouching done by hand — then prepared properly for print or screen.
            </Reveal>
          </div>

          <div className="intro-stats">
            <div className="stat">
              <span className="stat-num">44</span>
              <span className="stat-lbl">Pieces in this issue</span>
            </div>
            <div className="stat">
              <span className="stat-num">04</span>
              <span className="stat-lbl">Core disciplines</span>
            </div>
            <div className="stat">
              <span className="stat-num">100%</span>
              <span className="stat-lbl">Original artwork</span>
            </div>
            <div className="stat">
              <span className="stat-num">2026</span>
              <span className="stat-lbl">Latest campaign</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
