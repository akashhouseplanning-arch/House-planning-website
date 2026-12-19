import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'
import './brand.css'
import './cta.css'
import './popup.css'
import './header-scroll.css'
import './planning-showcase.css'
import './featured-plans.css'
import './typography.css'
import './content-polish.css'
import './radius-polish.css'
import './theme-midnight.css'
import './header-polish.css'
import './leaf-shape.css'
import './grid-spacing.css'
import './blog-legal.css'
import './glassmorphism.css'

gsap.registerPlugin(ScrollTrigger)
import FirstScrollContactPopup from './components/contact/FirstScrollContactPopup'
import FloatingWhatsApp from './components/contact/FloatingWhatsApp'
import PushPermissionPrompt from './components/contact/PushPermissionPrompt'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import About from './pages/About'
import Contact from './pages/Contact'
import Experience from './pages/Experience'
import Home from './pages/Home'
import Insights from './pages/Insights'
import Legal from './pages/Legal'
import Projects from './pages/Projects'
import Services from './pages/Services'

function App() {
  const appRef = useRef(null)
  const [page, setPage] = useState('home')
  const [menu, setMenu] = useState(false)
  const [showContactPopup, setShowContactPopup] = useState(false)
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false)
  useEffect(() => {
    const showPopupOnFirstScroll = () => {
      setShowContactPopup(true)
      window.removeEventListener('scroll', showPopupOnFirstScroll)
    }

    window.addEventListener('scroll', showPopupOnFirstScroll, { passive: true, once: true })
    return () => window.removeEventListener('scroll', showPopupOnFirstScroll)
  }, [])

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    const context = gsap.context(() => {
      const introTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      introTimeline
        .from('.topbar', { y: -24, duration: 0.7 })
        .from('.hero-copy > *', { y: 26, duration: 0.65, stagger: 0.08 }, '-=0.35')
        .from('.hero-stats', { y: 24, duration: 0.7 }, '-=0.35')
        .from('.scroll-cue', { y: 8, duration: 0.5 }, '-=0.25')

      gsap.utils.toArray('.intro-grid > div, .section-head, .page-title, .about-layout, .cta-band, .capability, .contact-intro, .contact-page form').forEach(
        (element) => {
          gsap.from(element, {
            y: 38,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 84%', once: true },
          })
        },
      )

      gsap.utils.toArray('.service-strip article, .service-grid article, .project-grid article, .timeline article').forEach(
        (element, index) => {
          gsap.from(element, {
            y: 28,
            duration: 0.7,
            delay: (index % 4) * 0.06,
            ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          })
        },
      )

      gsap.utils.toArray('.insights-grid article, .legal-grid article').forEach((element, index) => {
        gsap.from(element, {
          y: 28,
          duration: 0.7,
          delay: (index % 3) * 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })

      gsap.to('.hero', {
        backgroundPosition: '50% 58%',
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
    }, appRef)

    return () => context.revert()
  }, [])

  useEffect(() => {
    const updateHeader = () => setIsHeaderScrolled(window.scrollY > 18)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('[data-page-section]')
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting)
        if (visibleSection) setPage(visibleSection.target.id)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const go = (name) => {
    setPage(name)
    setMenu(false)
    document.getElementById(name)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="site-shell" ref={appRef}>
      <Header
        activePage={page}
        isMenuOpen={menu}
        isScrolled={isHeaderScrolled}
        onNavigate={go}
        onToggleMenu={() => setMenu((isOpen) => !isOpen)}
        onCloseMenu={() => setMenu(false)}
      />
      <main className="page-enter">
        <div id="home" data-page-section>
          <Home go={go} />
        </div>
        <div id="about" data-page-section>
          <About go={go} />
        </div>
        <div id="services" data-page-section>
          <Services go={go} />  
        </div>
        <div id="projects" data-page-section>
          <Projects go={go} />
        </div>
        <div id="insights" data-page-section>
          <Insights go={go} />
        </div>
        <div id="experience" data-page-section>
          <Experience go={go} />
        </div>
        <div id="contact" data-page-section>
          <Contact />
        </div>
      </main>
      <Legal />
      <Footer />
      <FirstScrollContactPopup isOpen={showContactPopup} onClose={() => setShowContactPopup(false)} />
      <FloatingWhatsApp isMenuOpen={menu} />
      <PushPermissionPrompt />
    </div>
  )
}

export default App
