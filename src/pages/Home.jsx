
import Navbar from '../components/layouts/Navbar'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Expertise from '../components/sections/Expertise'
import Projects from '../components/sections/Projects'
import Experience from '../components/sections/Experience'
import Services from '../components/sections/Services'
import Contact from '../components/sections/Contact'
import Education from '../components/sections/Education'

import Reveal from '../components/animations/Reveal'


export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <Reveal>
          <About />
        </Reveal>

        <Reveal>
          <Expertise />
        </Reveal>

        <Reveal>
          <Projects />
        </Reveal>

        <Reveal>
          <Experience />
        </Reveal>

        <Reveal>
          <Education />
        </Reveal>

        <Reveal>
          <Services />
        </Reveal>

        <Reveal>
          <Contact />
        </Reveal>
      </main>
    </>
  )
}