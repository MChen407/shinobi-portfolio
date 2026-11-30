
import { ArrowUpRight, Mail } from 'lucide-react'
import { siGithub } from 'simple-icons/icons'
import '../../styles/contact.css'

const socials = [
  {
    label: 'GitHub',
    username: 'MChen407',
    url: 'https://github.com/MChen407',
    icon: siGithub,
  },
  {
    label: 'LinkedIn',
    username: 'Mon profil professionnel',
    url: '#',
    icon: siGithub,
  },
]
export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-heading">
        <span className="section-index">08 — CONTACT</span>
        <span className="contact-heading-line" />
        <span className="contact-heading-label">LET'S CONNECT</span>
      </div>

      <div className="contact-main">
        <span className="contact-eyebrow">HAVE AN IDEA OR AN OPPORTUNITY?</span>

        <h2>
          Let's create
          <br />
          something <span>great.</span>
        </h2>

        <p>
          Un projet, une opportunité professionnelle ou simplement
          l'envie d'échanger autour de la technologie ?
          Je serais ravi de discuter avec vous.
        </p>

        <a
          href="mailto:ton-adresse@email.com"
          className="contact-email"
        >
          <Mail size={20} />
          Me contacter par email
          <ArrowUpRight size={20} />
        </a>
      </div>

      <div className="contact-bottom">
        <div className="contact-socials">
          {socials.map((social) => {
            const Icon = social.icon

            return (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
               <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    >
                    <path d={Icon.path} />
                    </svg>

                <span>
                  <strong>{social.label}</strong>
                  <small>{social.username}</small>
                </span>

                <ArrowUpRight size={16} />
              </a>
            )
          })}
        </div>

        <div className="contact-location">
          <span>BASED IN</span>
          <p>Cotonou, Bénin</p>
          <span>AVAILABLE FOR</span>
          <p>Opportunities · Freelance · Collaboration</p>
        </div>
      </div>

      <footer className="contact-footer">
        <a href="#" className="contact-brand">
          SHINOBI<span>.</span>
        </a>

        <span>WHERE LOGIC MEETS CREATIVITY.</span>

        <span>© {new Date().getFullYear()} — MOURCHID ALAO ASSANI</span>

        <a href="#top" aria-label="Retour en haut">
          BACK TO TOP ↑
        </a>
      </footer>
    </section>
  )
}
