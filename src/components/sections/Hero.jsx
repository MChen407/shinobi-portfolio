
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import '../../styles/global.css'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section id="top" className="hero">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-topline">
        <span>PORTFOLIO — 2026</span>
        <span>BENIN / WEST AFRICA</span>
      </div>

      <div className="hero-main">
        <div className="hero-content">
          <motion.div
            className="hero-intro"
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            <span className="hero-status" />
            <span>FULL-STACK DEVELOPER · CREATIVE MIND</span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: reduceMotion ? 0 : 45 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: reduceMotion ? 0 : 1,
                  delay: 0.15,
                  ease: 'easeOut',
                },
              },
            }}
          >
            THINK<span>.</span>
            <br />
            BUILD<span>.</span>
            <br />
            <em>EVOLVE.</em>
          </motion.h1>

          <motion.div
            className="hero-bottom"
            initial="hidden"
            animate="visible"
            variants={{
              ...reveal,
              visible: {
                ...reveal.visible,
                transition: { delay: 0.45, duration: 0.8 },
              },
            }}
          >
            <p>
              Je suis Mourchid Alao Assani.
              <br />
              Je conçois des solutions numériques en associant
              logique, créativité et apprentissage continu.
            </p>

            <a href="#projects" className="hero-discover">
              <span>EXPLORER MES RÉALISATIONS</span>
              <ArrowDownRight size={18} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-portrait"
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1.2, delay: 0.2 }}
        >
          <div className="portrait-frame">
            <img
              src="/images/portrait/shinobi-portrait.png"
              alt="Portrait de Mourchid Alao Assani"
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
            />

            <div className="portrait-placeholder">
              <span>YOUR PORTRAIT</span>
              <small>SHINOBI / 001</small>
            </div>
          </div>

          <span className="portrait-coordinate">06°22'N — 02°25'E</span>
        </motion.div>

        <div className="hero-kanji" aria-hidden="true">
          忍
        </div>
      </div>

      <div className="hero-footer">
        <span>WHERE LOGIC MEETS CREATIVITY.</span>

        <div className="hero-seal" aria-label="Shinobi">
          <img src="/favicon.png" alt="" />
        </div>

        <a href="#about" aria-label="Découvrir la section À propos">
          SCROLL TO EXPLORE <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  )
}
