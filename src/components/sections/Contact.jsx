import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { siGithub } from 'simple-icons/icons'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Send,
} from 'lucide-react'
import { contactInfo } from '../../data/contact'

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

function Contact() {
  const shouldReduceMotion = useReducedMotion()

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = encodeURIComponent(
      form.subject || 'Project inquiry',
    )

    const body = encodeURIComponent(
      `Hello Mourchid,

${form.message}

Name: ${form.name}
Email: ${form.email}`,
    )

    window.location.href =
      `mailto:${contactInfo.email}?subject=${subject}&body=${body}`
  }

  const hasValidEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)

  const isFormValid =
    form.name.trim() &&
    hasValidEmail &&
    form.message.trim()

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-index">07 / GET IN TOUCH</span>

          <span className="contact-overline">
            HAVE AN IDEA? LET'S TALK.
          </span>

          <h2>
            Let's make
            <br />
            <span>it happen.</span>
          </h2>

          <p>
            Have a project, an opportunity or simply want
            to exchange ideas? My inbox is open.
          </p>
        </motion.div>

        <div className="contact-grid">

          <div className="contact-information">
            <div className="contact-detail">
              <span className="contact-label">EMAIL</span>

              <a href={`mailto:${contactInfo.email}`}>
                {contactInfo.email}
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="contact-detail">
              <span className="contact-label">LOCATION</span>
              <p>{contactInfo.location}</p>
            </div>

            <div className="contact-detail">
              <span className="contact-label">AVAILABILITY</span>
              <p className="contact-availability">
                <span />
                {contactInfo.availability}
              </p>
            </div>

            <div className="contact-socials">
              <span className="contact-label">ELSEWHERE</span>

              <div className="contact-social-links">
              {socials.map((social) => {
  const icon = social.icon

  return (
    <a
      key={social.label}
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={social.label}
    >
      <svg
        role="img"
        aria-label={social.label}
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="currentColor"
      >
        <path d={icon.path} />
      </svg>

      <span>{social.username}</span>
      <ArrowUpRight size={14} />
    </a>
  )
})}
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-heading">
              <span>01 — SEND A MESSAGE</span>
              <Mail size={19} />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-name">YOUR NAME *</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Shino Aburame"
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-email">YOUR EMAIL *</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="shinobi@gmail.com"
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-subject">SUBJECT</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project inquiry"
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-message">YOUR MESSAGE *</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your idea..."
                rows="5"
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={!isFormValid}
            >
              <span>SEND MESSAGE</span>
              <Send size={17} />
            </button>

            <p className="contact-form-note">
              This form opens your default email application.
            </p>
          </form>

        </div>

        <div className="contact-bottom">
          <span>SHINOBI — THINK. BUILD. EVOLVE.</span>

          <a href="#home" aria-label="Back to top">
            BACK TO TOP
            <ArrowDown size={15} />
          </a>
        </div>

      </div>
    </section>
  )
}

export default Contact
