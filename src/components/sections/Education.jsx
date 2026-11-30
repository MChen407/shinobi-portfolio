
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { education } from '../../data/education'

function Education() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <motion.div
          className="education-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-index">04 / EDUCATION</span>

          <div className="education-title-row">
            <h2>
              Always in
              <br />
              <span>progress.</span>
            </h2>

            <p className="education-intro">
              Learning is not a destination.
              It is a continuous process of
              questioning, experimenting and evolving.
            </p>
          </div>
        </motion.div>

        <div className="education-list">
          {education.map((item, index) => (
            <motion.article
              className="education-item"
              key={item.id}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
            >
              <div className="education-number">
                {item.number}
              </div>

              <div className="education-content">
                <div className="education-meta">
                  <span>{item.category}</span>
                  <span>{item.period}</span>
                </div>

                <h3>{item.institution}</h3>

                <h4>{item.program}</h4>

                <p className="education-description">
                  {item.description}
                </p>

                <div className="education-focus">
                  {item.focus.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className="education-icon">
                <BookOpen size={20} strokeWidth={1.4} />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="education-footer">
          <span>THE JOURNEY CONTINUES</span>
          <ArrowUpRight size={18} />
        </div>

      </div>
    </section>
  )
}

export default Education
