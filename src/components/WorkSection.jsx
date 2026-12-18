import { useEffect, useRef } from 'react';
import { PROJECTS, WORKS, getWorkSrc, getWorkThumb } from '../data/portfolioData';
import { IMAGE_DIMS } from '../data/imageDims';
import BrandLogoLoop from './BrandLogoLoop';
import GridMotion from './GridMotion';
import Reveal from './Reveal';

function ProjectCard({ project, index }) {
  return (
    <Reveal as="article" className="project-card" delay={index * 70}>
      <div className="project-media">
        <span className="year-badge">{project.year}</span>
        <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
      </div>
      <div className="project-body">
        <span className="project-eyebrow">{project.eyebrow}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.desc}</p>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function WorkSection({ onOpenLightbox }) {
  const archiveGridRef = useRef(null);

  useEffect(() => {
    const grid = archiveGridRef.current;
    if (!grid) return undefined;
    const tiles = grid.querySelectorAll('.tile');
    if (!tiles.length) return undefined;

    if (!('IntersectionObserver' in window)) {
      tiles.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '160px 0px', threshold: 0.01 }
    );
    tiles.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="work" id="work" aria-labelledby="workHeading">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <span className="kicker kicker--sky">// SELECTED PROJECTS</span>
            <h2 className="section-title" id="workHeading">
              The work itself.
            </h2>
          </div>
          <div className="section-side">
            <span className="kicker kicker--sky">4 PROJECTS · 44 ARTWORKS</span>
          </div>
        </Reveal>

        <BrandLogoLoop />

        <div className="project-grid" id="projectGrid">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.cat} project={project} index={idx} />
          ))}
        </div>

        <Reveal className="archive-head" id="archive">
          <div>
            <span className="kicker kicker--sky">// FULL ARCHIVE</span>
            <h3 className="archive-title">Projects</h3>
          </div>
          <span className="archive-counter">
            <span>{WORKS.length}</span> PIECES
          </span>
        </Reveal>

        <GridMotion />

        <div className="archive-grid" ref={archiveGridRef}>
          {WORKS.map((work, i) => {
            const dims = IMAGE_DIMS[work.f];
            return (
              <button
                key={work.f}
                type="button"
                className="tile"
                style={{ transitionDelay: `${Math.min(i * 18, 240)}ms` }}
                aria-label={`Open ${work.t}`}
                onClick={() => onOpenLightbox(i)}
              >
                <div className="tile-media">
                  <img
                    src={getWorkThumb(work.f)}
                    alt={`${work.t} — graphic design by Nawfil Khan`}
                    width={dims?.[0]}
                    height={dims?.[1]}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="tile-veil">
                    <span className="tile-veil-title">{work.t}</span>
                    <span className="tile-veil-view">View</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
