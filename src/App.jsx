import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { ReactLenis, useLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Education from './Components/Education/Education'
import Portfolio from './Components/Portfolio/Portfolio'
import Certifications from './Components/Certifications/Certifications'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import ScrollProgress from './Components/Motion/ScrollProgress'
import AmbientOrbs from './Components/Motion/AmbientOrbs'
import GlobalParticles from './Components/Motion/GlobalParticles'
import SectionDivider from './Components/Motion/SectionDivider'
import Intro from './Components/Intro/Intro'

const INTRO_SESSION_KEY = 'portfolio_intro_seen'

const LENIS_OPTIONS = {
  lerp: 0.1,
  smoothWheel: true,
  autoRaf: true,
  respectReducedMotion: false,
}

function getShouldPlayFullIntro() {
  if (typeof window === 'undefined') return true
  const params = new URLSearchParams(window.location.search)
  if (params.get('intro') === '1') {
    return true
  }
  try {
    return !window.sessionStorage.getItem(INTRO_SESSION_KEY)
  } catch {
    return true
  }
}

const PortfolioShell = () => {
  const [playFullIntro] = useState(getShouldPlayFullIntro)
  const [introActive, setIntroActive] = useState(playFullIntro)
  const lenis = useLenis()

  useEffect(() => {
    if (!introActive && lenis) {
      lenis.start()
    }
  }, [introActive, lenis])

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1')
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setIntroActive(false)
  }, [])

  return (
    <div className="app-shell">
      <Intro
        isActive={introActive}
        onComplete={handleIntroComplete}
      />
      <GlobalParticles />
      <AmbientOrbs />
      <div className="page-edge-lines" aria-hidden="true">
        <span className="page-edge-line page-edge-left" />
        <span className="page-edge-line page-edge-right" />
      </div>
      <ScrollProgress />
      <Navbar playFullIntro={playFullIntro} />
      <main id="main-content">
        <Hero playFullIntro={playFullIntro} />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Education />
        <SectionDivider />
        <Portfolio />
        <SectionDivider />
        <Certifications />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

const App = () => {
  return (
    <MotionConfig reducedMotion="never">
      <ReactLenis root autoRaf options={LENIS_OPTIONS}>
        <PortfolioShell />
      </ReactLenis>
    </MotionConfig>
  )
}

export default App
