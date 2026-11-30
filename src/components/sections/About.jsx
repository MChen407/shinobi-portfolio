
import '../../styles/about.css'

const milestones = [
  {
    number: '01',
    title: 'The Beginning',
    description:
      "Ma curiosité pour la technologie est née de mon intérêt pour la cybersécurité et le fonctionnement des systèmes informatiques.",
  },
  {
    number: '02',
    title: 'The Journey',
    description:
      "Ma formation en systèmes informatiques et logiciels m'a permis de transformer cette curiosité en compétences concrètes.",
  },
  {
    number: '03',
    title: 'The Making',
    description:
      "À travers mes expériences professionnelles et mes projets personnels, j'apprends à concevoir des solutions utiles et réfléchies.",
  },
]

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-heading">
        <span className="section-index">02 — ABOUT ME</span>
        <span className="section-line" />
        <span className="section-label">THE PERSON BEHIND THE CODE</span>
      </div>

      <div className="about-intro">
        <h2>
          More than
          <br />
          <span>just code.</span>
        </h2>

        <div className="about-description">
          <p>
            Je suis un développeur Full-Stack junior animé par la curiosité,
            la créativité et l'envie de comprendre comment les choses
            fonctionnent.
          </p>
          <p>
            J'aime explorer les idées, expérimenter différentes approches
            et construire des solutions qui répondent à de vrais besoins.
            Chaque projet est une occasion d'apprendre, de progresser et
            de repousser mes limites.
          </p>
        </div>
      </div>

      <div className="about-timeline">
        {milestones.map((item) => (
          <article className="milestone" key={item.number}>
            <span className="milestone-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div className="about-signature">
        <span>CURIOUS BY NATURE.</span>
        <span>DRIVEN BY CREATION.</span>
        <span>ALWAYS EVOLVING.</span>
      </div>
    </section>
  )
}
