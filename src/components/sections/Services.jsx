
import { ArrowUpRight } from 'lucide-react'
import '../../styles/services.css'

const services = [
  {
    number: '01',
    title: 'Web Development',
    description:
      "Création de sites web modernes, responsives et adaptés aux besoins des entreprises, associations et porteurs de projets.",
    details: ['Sites vitrines', 'Applications web', 'Interfaces responsives'],
  },
  {
    number: '02',
    title: 'Backend & API',
    description:
      "Développement de fonctionnalités backend, conception d'API et intégration de bases de données pour donner vie aux applications.",
    details: ['API REST', 'Logique métier', 'Gestion des données'],
  },
  {
    number: '03',
    title: 'SEO & Web Writing',
    description:
      "Création et optimisation de contenus web structurés, pensés pour les lecteurs et les fondamentaux du référencement naturel.",
    details: ['Rédaction web SEO', 'Optimisation On-page', 'Structuration de contenu'],
  },
]

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="services-heading">
        <span className="section-index">06 — SERVICES</span>
        <span className="services-heading-line" />
        <span className="services-heading-label">HOW I CAN CONTRIBUTE</span>
      </div>

      <div className="services-intro">
        <h2>
          Turning ideas
          <br />
          into <span>solutions.</span>
        </h2>

        <p>
          J'accompagne les entreprises et porteurs de projets dans la
          réalisation de leurs besoins numériques, avec une approche
          fondée sur l'écoute, la réflexion et la progression continue.
        </p>
      </div>

      <div className="services-list">
        {services.map((service) => (
          <article className="service-item" key={service.number}>
            <span className="service-number">{service.number}</span>

            <div className="service-main">
              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <div className="service-details">
                {service.details.map((detail) => (
                  <span key={detail}>{detail}</span>
                ))}
              </div>
            </div>

            <span className="service-arrow">
              <ArrowUpRight size={22} />
            </span>
          </article>
        ))}
      </div>

      <div className="services-cta">
        <div>
          <span className="services-cta-label">HAVE A PROJECT IN MIND?</span>
          <h3>Let's build something meaningful.</h3>
        </div>

        <a href="#contact" aria-label="Discutons de votre projet">
          Discutons de votre projet
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  )
}
