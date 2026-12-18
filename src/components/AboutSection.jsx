import { CHAPTERS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function AboutSection() {
  return (
    <section className="about" id="about" aria-labelledby="aboutHeading">
      <div className="container">
        <Reveal className="about-head">
          <span className="kicker kicker--sky">EXPERIENCES THAT SHAPED THE DESIGNER</span>
          <h2 className="about-title" id="aboutHeading">
            Four chapters, one practice.
          </h2>
          <p className="about-sub">
            A discipline built on commercial briefs, tight production deadlines and an obsession with detail.
          </p>
        </Reveal>

        <div className="chapters">
          {CHAPTERS.map((chapter) => (
            <Reveal as="article" key={chapter.num} className="chapter">
              <span className="chapter-num">{chapter.num}</span>
              <h3 className="chapter-title">{chapter.title}</h3>
              <p className="chapter-text">{chapter.text}</p>
              <span className="chapter-badge">{chapter.badge}</span>
            </Reveal>
          ))}
        </div>

        <Reveal className="toolstrip">
          <div className="toolstrip-left">
            <span className="toolstrip-prompt">nawfil@studio:~$</span>
            <span className="toolstrip-cmd">status --creative</span>
            <span className="toolstrip-cursor" aria-hidden="true">
              █
            </span>
          </div>
          <div className="toolstrip-right">
            <span>PHOTOSHOP</span>
            <span>ILLUSTRATOR</span>
            <span>INDESIGN</span>
            <span>AFTER EFFECTS</span>
            <span>FIGMA</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
