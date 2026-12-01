
import { Link, Navigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'   
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDown,
} from 'lucide-react'
import { projects } from '../data/projects'
import ProjectGallery from '../components/projects/ProjectGallery'
import '../styles/project-details.css'

export default function ProjectDetails() {
  const { slug } = useParams()
  const reduceMotion = useReducedMotion()
  const project = projects.find((item) => item.slug === slug)
  const currentProject = projects.find(
  (project) => project.slug === slug
)

useEffect(() => {
  document.title = currentProject
    ? `${currentProject.name} — SHINOBI`
    : 'Projet introuvable — SHINOBI'

  return () => {
    document.title = 'SHINOBI — The Developer & Creative Mind'
  }
}, [slug])

  if (!project) {
    return <Navigate to="/" replace />
  }

  const currentIndex = projects.findIndex(
    (item) => item.slug === slug
  )

  const nextProject = projects[(currentIndex + 1) % projects.length]

  return (
    <motion.main
  key={slug}
  className="project-details"
  initial={{
    opacity: 0,
    y: reduceMotion ? 0 : 20,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    duration: reduceMotion ? 0 : 0.7,
    ease: [0.22, 1, 0.36, 1],
  }}
>
      <header className="details-header">
        <Link to="/" className="details-brand">
          <img src="/shinobi-logo.png" alt="SHINOBI — Think. Build. Evolve." />
        </Link>

        <Link to="/#projects" className="details-back">
          <ArrowLeft size={16} />
          Retour aux projets
        </Link>
      </header>

      <section className="details-hero">
        <div className="details-topline">
          <span>PROJECT / {project.number}</span>
          <span>{project.category}</span>
        </div>

        <p className="details-subtitle">{project.subtitle}</p>

        <h1>{project.name}<span>.</span></h1>

        <div className="details-hero-bottom">
          <p>{project.description}</p>

          <a href="#project-overview" className="details-scroll">
            EXPLORER LE PROJET
            <ArrowDown size={16} />
          </a>
        </div>

        <div className="details-visual">
          {project.videos?.length ? (
            <video
              src={project.videos[0].src}
              poster={project.image}
              aria-label={project.videos[0].title || `Video de ${project.name}`}
              controls
              playsInline
              preload="metadata"
            />
          ) : (
            <img
              src={project.image}
              alt={`Aperçu de ${project.name}`}
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
            />
          )}
          <span>{project.videos?.length ? 'VIDEO' : 'VISUAL'} / {project.number}</span>
        </div>
      </section>

      <section id="project-overview" className="details-overview">
        <div className="details-section-label">
          01 — PROJECT OVERVIEW
        </div>

        <div className="details-overview-content">
          <h2>
            The idea
            <br />
            <span>behind it.</span>
          </h2>

          <div>
            <p>{project.overview}</p>
            {project.objective && <p>{project.objective}</p>}

            <div className="details-facts">
              <div>
                <span>TYPE</span>
                <strong>{project.type}</strong>
              </div>
              <div>
                <span>YEAR</span>
                <strong>{project.year}</strong>
              </div>
              <div>
                <span>MY ROLE</span>
                <strong>{project.role}</strong>
              </div>
              <div>
                <span>STATUS</span>
                <strong>{project.status}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="details-contribution">
        <div className="details-section-label">
          02 — MY CONTRIBUTION
        </div>

        <div className="details-contribution-content">
          <h2>What I<br /><span>built.</span></h2>
          <p>{project.contribution}</p>
        </div>
      </section>

      <section className="details-features">
        <div className="details-section-label">
          03 — KEY FEATURES
        </div>

        <h2>Core functionalities.</h2>

        <div className="details-feature-list">
          {project.features.map((feature, index) => (
            <div className="details-feature" key={feature}>
              <span>0{index + 1}</span>
              <h3>{feature}</h3>
              <ArrowUpRight size={18} />
            </div>
          ))}
        </div>
      </section>

      <section className="details-stack">
        <div className="details-section-label">
          04 — TECHNICAL APPROACH
        </div>

        <h2>Tools & technologies.</h2>

        <div className="details-stack-list">
          {project.stack.map((technology, index) => (
            <span key={technology}>
              <small>0{index + 1}</small>
              {technology}
            </span>
          ))}
        </div>
      </section>

        <ProjectGallery
                images={project.gallery}
                projectName={project.name}
        />

      <section className="details-reflection">
        <div className="details-section-label">
          05 — REFLECTION
        </div>

        <h2>What I learned.</h2>
        <p>{project.reflection}</p>
      </section>

      <section className="details-visit">
        <span>WANT TO EXPLORE THE PROJECT?</span>
        <a href={project.externalLink || project.link} target="_blank" rel="noreferrer">
          {project.externalLabel || 'Visiter le projet'}
          <ArrowUpRight size={20} />
        </a>
      </section>

      <footer className="details-next">
        <span>NEXT PROJECT</span>
        <Link to={`/projects/${nextProject.slug}`}>
          <span>{nextProject.number}</span>
          {nextProject.name}
          <ArrowUpRight size={22} />
        </Link>
      </footer>

      <footer className="details-footer">
        <Link to="/">SHINOBI<span>.</span></Link>
        <span>WHERE LOGIC MEETS CREATIVITY.</span>
        <Link to="/#projects">ALL PROJECTS ↑</Link>
      </footer>
    </motion.main>
  )
}
