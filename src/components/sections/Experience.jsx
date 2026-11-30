
import { ArrowUpRight } from 'lucide-react'
import { experiences } from '../../data/experiences'
import '../../styles/experience.css'

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-heading">
        <span className="section-index">05 — EXPERIENCE</span>
        <span className="experience-heading-line" />
        <span className="experience-heading-label">
          THE PROFESSIONAL JOURNEY
        </span>
      </div>

      <div className="experience-intro">
        <h2>
          Learning through
          <br />
          <span>experience.</span>
        </h2>

        <p>
          Chaque expérience professionnelle est une occasion
          d'apprendre, de contribuer à un projet réel et de développer
          de nouvelles compétences.
        </p>
      </div>

      <div className="experience-company">
        <div className="experience-company-mark">V.</div>
        <div>
          <h3>Vipp</h3>
          <span>Professional experience · 2025 — Present</span>
        </div>
      </div>

      <div className="experience-timeline">
        {experiences.map((experience) => (
          <article
            className="experience-item"
            key={experience.id}
          >
            <div className="experience-marker">
              <span>{experience.number}</span>
            </div>

            <div className="experience-card">
              <div className="experience-meta">
                <span>{experience.category}</span>
                <span>{experience.period}</span>
              </div>

              <h3>{experience.title}</h3>

              <p className="experience-role">
                {experience.role}
              </p>

              <p className="experience-description">
                {experience.description}
              </p>

              <div className="experience-contribution">
                <span>MY CONTRIBUTION</span>
                <p>{experience.contribution}</p>
              </div>

              {experience.technologies.length > 0 && (
                <div className="experience-stack">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              )}

              <div className="experience-learning">
                <span>WHAT I LEARNED</span>
                <p>{experience.learning}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="experience-outro">
        <span>THE JOURNEY CONTINUES</span>
        <p>
          De nouvelles technologies, de nouveaux défis et
          toujours la même volonté de progresser.
        </p>
        <a href="#education">
          Découvrir mon parcours académique
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  )
}
