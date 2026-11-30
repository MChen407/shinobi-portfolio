
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Code2, Database, FileText } from 'lucide-react'
import { services } from '../../data/services'

const serviceIcons = {
  'web-development': Code2,
  'backend-development': Database,
  'seo-writing': FileText,
}

function Services() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="services-section" id="services">
      <div className="services-container">

        <motion.div
          className="services-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-index">06 / WHAT I DO</span>

          <div className="services-title-row">
            <h2>
              Turning ideas
              <br />
              <span>into reality.</span>
            </h2>

            <p>
              I build, develop and write.
              Exploring ideas and turning them
              into useful digital experiences.
            </p>
          </div>
        </motion.div>

        <div className="services-list">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.id]

            return (
              <motion.article
                className="service-card"
                key={service.id}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
              >
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <Icon size={23} strokeWidth={1.4} />
                </div>

                <div className="service-card-content">
                  <span className="service-subtitle">
                    {service.subtitle}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="service-deliverables">
                    {service.deliverables.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>

                <div className="service-technologies">
                  {service.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="services-bottom">
          <p>
            Have a project in mind?
            <br />
            <span>Let's build something useful.</span>
          </p>

          <a href="#contact" className="services-contact-link">
            DISCUSS A PROJECT
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  )
}

export default Services
