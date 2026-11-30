
import { ArrowUpRight } from 'lucide-react'
import '../../styles/experience.css'

const experiences = [
  {
    period: 'FÉV. — MARS 2025',
    number: '01',
    title: 'Script Management',
    category: 'APPLICATION DE GESTION',
    description:
      "Participation au développement d'un outil de gestion de scripts. Mon travail était principalement orienté vers la réalisation des interfaces frontend et l'intégration des fonctionnalités confiées.",
    contribution: 'Développement frontend',
    technologies: ['JavaScript', 'Frontend'],
  },
  {
    period: 'MARS — JUIN 2025',
    number: '02',
    title: 'Communication Tool',
    category: 'OUTIL DE COMMUNICATION',
    description:
      "Contribution au développement d'un outil de communication, avec notamment la mise en place d'une API d'envoi de messages et d'une API de gestion des contacts.",
    contribution: 'Développement de fonctionnalités backend',
    technologies: ['Go', 'Gin', 'WebSocket'],
  },
  {
    period: 'AVRIL 2025',
    number: '03',
    title: 'Audio Player',
    category: 'APPLICATION AUDIO',
    description:
      "Prise en charge de toute la partie lecture audio de l'application : une expérience qui m'a permis de travailler avec Dart et Spring Boot.",
    contribution: 'Développement du module audio',
    technologies: ['Dart', 'Spring Boot'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-heading">
        <span className="section-index">05 — EXPERIENCE</span>
        <span className="experience-heading-line" />
        <span className="experience-heading-label">
          LEARNING THROUGH BUILDING
        </span>
      </div>

      <div className="experience-intro">
        <h2>
          From learning
          <br />
          to <span>building.</span>
        </h2>

        <div className="experience-summary">
          <span className="experience-company">VIPP</span>
          <h3>Full-Stack Developer</h3>
          <p>2025 — Present</p>
          <span className="experience-location">
            Professional experience
          </span>
        </div>
      </div>

      <div className="experience-timeline">
        {experiences.map((experience) => (
          <article className="experience-item" key={experience.number}>
            <div className="experience-marker">
              <span>{experience.number}</span>
            </div>

            <div className="experience-content">
              <div className="experience-meta">
                <span>{experience.period}</span>
                <span>{experience.category}</span>
              </div>

              <h3>{experience.title}</h3>

              <p className="experience-description">
                {experience.description}
              </p>

              <div className="experience-contribution">
                <span>MY CONTRIBUTION</span>
                <p>{experience.contribution}</p>
              </div>

              <div className="experience-technologies">
                {experience.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="experience-footer">
        <p>
          Chaque expérience m'a permis de découvrir de nouvelles
          technologies, de prendre des responsabilités et de progresser
          dans ma manière de concevoir des applications.
        </p>

        <span>PROGRESS IS BUILT, NOT DECLARED.</span>
      </div>
    </section>
  )
}
