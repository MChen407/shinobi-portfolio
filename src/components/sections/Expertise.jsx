
import '../../styles/expertise.css'

const expertise = [
  {
    number: '01',
    title: 'Frontend Development',
    description:
      "Concevoir des interfaces web modernes, responsives et intuitives en accordant une attention particulière à l'expérience utilisateur.",
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'React', 'Tailwind CSS'],
  },
  {
    number: '02',
    title: 'Backend Development',
    description:
      "Développer la logique métier, concevoir des API et mettre en place les mécanismes nécessaires au fonctionnement des applications.",
    technologies: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'Go', 'Gin'],
  },
  {
    number: '03',
    title: 'Database & Tools',
    description:
      "Structurer, organiser et exploiter les données tout en utilisant des outils adaptés au développement et à la gestion des projets.",
    technologies: ['PostgreSQL', 'MySQL', 'SQLite', 'Prisma', 'Git', 'GitHub'],
  },
  {
    number: '04',
    title: 'SEO & Content',
    description:
      "Travailler la structure des contenus web et appliquer les fondamentaux du référencement naturel pour améliorer leur visibilité.",
    technologies: ['SEO On-page', 'Rédaction web', 'Optimisation de contenu'],
  },
]

export default function Expertise() {
  return (
    <section id="expertise" className="expertise-section">
      <div className="expertise-heading">
        <span className="section-index">03 — EXPERTISE</span>
        <span className="expertise-heading-line" />
        <span className="expertise-heading-label">WHAT I WORK WITH</span>
      </div>

      <div className="expertise-intro">
        <h2>
          Skills built
          <br />
          through <span>practice.</span>
        </h2>
        <p>
          Des compétences développées au fil de mes formations,
          expériences professionnelles et projets personnels.
          Je continue de les approfondir à travers la pratique.
        </p>
      </div>

      <div className="expertise-grid">
        {expertise.map((item) => (
          <article className="expertise-card" key={item.number}>
            <div className="expertise-card-top">
              <span>{item.number}</span>
              <span className="expertise-plus">↗</span>
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>

            <div className="technology-list">
              {item.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <p className="expertise-note">
        ALWAYS LEARNING. ALWAYS BUILDING.
      </p>
    </section>
  )
}
