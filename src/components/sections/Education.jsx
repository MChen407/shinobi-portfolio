
import { GraduationCap, BookOpen, ArrowUpRight } from 'lucide-react'
import '../../styles/education.css'

const academic = [
  {
    period: '2024 — 2026',
    institution: 'High Five University',
    title: 'Développement Full Stack',
    description:
      'Approfondissement des compétences en développement web, conception d’applications et programmation frontend et backend.',
    category: 'FORMATION',
    number: '03',
  },
  {
    period: '2024',
    institution: 'CFPT L2C',
    title: 'Développeur Full Stack',
    description:
      'Formation orientée vers la conception et le développement d’applications web.',
    category: 'FORMATION',
    number: '02',
  },
  {
    period: '2021 — 2023',
    institution: 'Gasa Formation',
    title: 'Système informatique et logiciel',
    description:
      'Parcours de formation en informatique, systèmes et développement logiciel.',
    category: 'BAC +2',
    number: '01',
  },
]

const additional = [
  {
    period: '2026',
    institution: 'Formation avec M. Lordson',
    title: 'Rédaction web SEO',
    description:
      'Apprentissage des fondamentaux de la rédaction web, de la structuration de contenu et de l’optimisation pour les moteurs de recherche.',
  },
]

export default function Education() {
  return (
    <section id="education" className="education section-light">
      <div className="education-container">
        <div className="education-heading">
          <div>
            <span className="section-index">06 / LEARNING PATH</span>
            <p className="education-kicker">LE SAVOIR SE CONSTRUIT</p>
            <h2>
              Education<span>.</span>
              <br />
              <em>& Learning</em>
            </h2>
          </div>

          <p className="education-intro">
            Chaque étape de mon parcours m’a permis de construire
            progressivement mes connaissances, d’explorer de nouveaux
            domaines et de développer ma manière de penser.
          </p>
        </div>

        <div className="education-content">
          <div className="education-column">
            <div className="education-column-title">
              <GraduationCap size={19} />
              <h3>Parcours académique</h3>
            </div>

            <div className="education-timeline">
              {academic.map((item) => (
                <article className="education-item" key={item.number}>
                  <span className="education-number">{item.number}</span>

                  <div className="education-item-content">
                    <div className="education-meta">
                      <span>{item.category}</span>
                      <span>{item.period}</span>
                    </div>

                    <h4>{item.institution}</h4>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="education-additional">
            <div className="education-column-title">
              <BookOpen size={19} />
              <h3>Apprentissage complémentaire</h3>
            </div>

            {additional.map((item) => (
              <article className="additional-item" key={item.title}>
                <span className="additional-period">{item.period}</span>
                <h4>{item.title}</h4>
                <h5>{item.institution}</h5>
                <p>{item.description}</p>
              </article>
            ))}

            <div className="education-note">
              <span>継続</span>
              <p>
                L’apprentissage ne s’arrête pas à une formation.
                Il continue à travers la pratique, l’expérimentation
                et la remise en question.
              </p>
              <small>CONTINUOUS LEARNING</small>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
