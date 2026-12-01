
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import '../../styles/navbar.css'

const links = [
  { label: 'À propos', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projets', href: '#projects' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Formation', href: '#education' },
  { label: 'Services', href: '#services' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="navbar">
      <a href="#top" className="brand" onClick={closeMenu}>
        <img src="/shinobi-logo.png" alt="SHINOBI — Think. Build. Evolve." />
      </a>

      <nav className="nav-links" aria-label="Navigation principale">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="nav-contact">
        Me contacter <ArrowUpRight size={16} />
      </a>

      <button
        className="nav-toggle"
        type="button"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Navigation mobile"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="mobile-nav-top">
              <span>MENU / NAVIGATION</span>
              <span>忍</span>
            </div>

            <div className="mobile-nav-links">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                >
                  <span className="mobile-link-number">
                    0{index + 1}
                  </span>
                  <span>{link.label}</span>
                  <ArrowUpRight size={18} />
                </a>
              ))}
            </div>

            <a
              href="#contact"
              className="mobile-nav-contact"
              onClick={closeMenu}
            >
              Me contacter <ArrowUpRight size={17} />
            </a>

            <span className="mobile-nav-footer">
              WHERE LOGIC MEETS CREATIVITY.
            </span>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
