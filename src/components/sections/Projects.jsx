
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../../data/projects'
import '../../styles/projects.css'

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-heading">
        <span className="section-index">04 — SELECTED WORKS</span>
        <span className="projects-heading-line" />
        <span className="projects-heading-label">
          A SELECTION OF MY WORK
        </span>
      </div>

      <div className="projects-intro">
        <h2>
          Ideas into
          <br />
          <span>reality.</span>
        </h2>
        <p>
          Chaque projet représente une occasion de résoudre un problème,
          d'explorer une technologie et de transformer une idée en
          réalisation concrète.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.slug}>
            <div className="project-visual">
              <img
                src={project.image}
                alt={`Aperçu du projet ${project.name}`}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
              />
              <span className="project-number">{project.number}</span>
              <span className="project-status">{project.status}</span>
            </div>

            <div className="project-information">
              <div className="project-meta">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>

              <h3>{project.name}</h3>
              <p className="project-description">
                {project.description}
              </p>

              <p className="project-role">
                <span>MY ROLE</span>
                {project.role}
              </p>

              <div className="project-stack">
                {project.stack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-actions">
                <Link
                  to={`/projects/${project.slug}`}
                  className="project-link"
                >
                  Étude de cas
                  <ArrowUpRight size={18} />
                </Link>

                <a
                  href={project.externalLink || project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-external-link"
                >
                  {project.externalLabel || 'Voir le projet'}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
