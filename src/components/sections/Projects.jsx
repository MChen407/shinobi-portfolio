
import { ArrowUpRight } from 'lucide-react'
import '../../styles/projects.css'

const projects = [
  {
    number: '01',
    name: 'SCOLARIS',
    category: 'DESKTOP APPLICATION',
    description:
      "Une application de gestion scolaire destinée aux établissements privés, centralisant les informations des élèves, enseignants, classes et finances.",
    role: 'Conception & développement',
    stack: ['Vue.js', 'Node.js', 'Electron', 'SQLite'],
    status: 'Completed',
    year: '2026',
    link: 'https://github.com/MChen407/Scolaris',
    image: '/images/projects/scolaris.jpg',
  },
  {
    number: '02',
    name: 'ACEEMUB BLOG',
    category: 'WEB PLATFORM',
    description:
      "Une plateforme web dédiée à la présentation des activités d'une association musulmane, avec blog, commentaires, gestion des membres et cartes de membre.",
    role: 'Chef de projet & Full-Stack',
    stack: ['React', 'Express.js', 'Prisma'],
    status: 'Completed',
    year: '2026',
    link: 'https://github.com/MChen407/Aceemub_blog',
    image: '/images/projects/aceemub.jpg',
  },
  {
    number: '03',
    name: 'SWISSWOOD',
    category: 'E-COMMERCE',
    description:
      "Une plateforme de commerce en ligne dédiée à la vente de bois, avec catalogue de produits, suivi des commandes et gestion des utilisateurs.",
    role: 'Développeur Full-Stack',
    stack: ['Vue.js', 'Express.js', 'Prisma'],
    status: 'Completed',
    year: '2025',
    link: 'https://swiss-wood.vercel.app/',
    image: '/images/projects/swisswood.jpg',
  },
  {
    number: '04',
    name: 'SATECS',
    category: 'BUSINESS WEBSITE',
    description:
      "Un site vitrine présentant les services d'une entreprise spécialisée dans le BTP, la location immobilière et automobile ainsi que la vente de terrains.",
    role: 'Développeur Full-Stack',
    stack: ['Vue.js'],
    status: 'Completed',
    year: '2025',
    link: 'https://satecssarl.vercel.app/',
    image: '/images/projects/satecs.jpg',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-heading">
        <span className="section-index">04 — SELECTED WORKS</span>
        <span className="projects-heading-line" />
        <span className="projects-heading-label">A SELECTION OF MY WORK</span>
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
          <article className="project-card" key={project.number}>
            <div className="project-visual">
              <img
                src={project.image}
                alt={`Aperçu du projet ${project.name}`}
                loading="lazy"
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
              <p className="project-description">{project.description}</p>

              <p className="project-role">
                <span>MY ROLE</span>
                {project.role}
              </p>

              <div className="project-stack">
                {project.stack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Explorer le projet
                <ArrowUpRight size={18} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
