import { useRef, useState, useEffect, useCallback } from 'react'
import { motion } from 'motion/react'
import { useLenis } from 'lenis/react'
import './Navbar.css'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'
import { scrollToSection } from '../../utils/scrollToSection'
import {
  isProgrammaticScrolling,
  subscribeProgrammaticScroll,
} from '../../utils/scrollController'
import { MOTION_EASE } from '../Motion/motionVariants'

const navLinks = [
  { to: 'home', label: 'Home' },
  { to: 'about', label: 'About Me' },
  { to: 'education', label: 'Education' },
  { to: 'portfolio', label: 'Projects' },
  { to: 'certifications', label: 'Certifications' },
  { to: 'contact', label: 'Contact' },
]

const Navbar = ({ playFullIntro = false }) => {
  const [menu, setMenu] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const menuRef = useRef(null)
  const lastMenuRef = useRef('home')
  const lastScrolledRef = useRef(false)
  const lastSpyTimeRef = useRef(0)
  const trailingSpyTimerRef = useRef(null)
  const sectionNodesRef = useRef(null)

  const syncActiveMenu = useCallback((nextMenu) => {
    if (lastMenuRef.current !== nextMenu) {
      lastMenuRef.current = nextMenu
      setMenu(nextMenu)
    }
  }, [])

  const syncScrolledFlag = useCallback((scrollY) => {
    const nextScrolled = scrollY > 50
    if (nextScrolled !== lastScrolledRef.current) {
      lastScrolledRef.current = nextScrolled
      setIsScrolled(nextScrolled)
    }
  }, [])

  const updateScrollSpy = useCallback(
    (scrollY) => {
      if (!sectionNodesRef.current) {
        sectionNodesRef.current = navLinks.map(({ to }) => ({
          to,
          node: document.getElementById(to),
        }))
      }

      let nextMenu = 'home'
      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      if (nearBottom) {
        nextMenu = 'contact'
      } else {
        for (const item of sectionNodesRef.current) {
          const section = item.node || document.getElementById(item.to)
          if (!section) continue
          item.node = section
          if (section.getBoundingClientRect().top <= 180) {
            nextMenu = item.to
          }
        }
      }

      syncActiveMenu(nextMenu)
    },
    [syncActiveMenu]
  )

  const handleLenisScroll = useCallback(
    ({ scroll }) => {
      if (isProgrammaticScrolling()) return
      syncScrolledFlag(scroll)

      const now = performance.now()
      if (now - lastSpyTimeRef.current >= 100) {
        lastSpyTimeRef.current = now
        updateScrollSpy(scroll)
      }

      if (trailingSpyTimerRef.current !== null) {
        window.clearTimeout(trailingSpyTimerRef.current)
      }
      trailingSpyTimerRef.current = window.setTimeout(() => {
        if (!isProgrammaticScrolling()) {
          lastSpyTimeRef.current = performance.now()
          updateScrollSpy(window.scrollY)
        }
      }, 120)
    },
    [syncScrolledFlag, updateScrollSpy]
  )

  const lenis = useLenis(handleLenisScroll)

  useEffect(() => {
    syncScrolledFlag(window.scrollY)
    updateScrollSpy(window.scrollY)

    const unsubscribe = subscribeProgrammaticScroll((active, targetId) => {
      if (!active) {
        syncScrolledFlag(window.scrollY)
        if (targetId) {
          syncActiveMenu(targetId)
        } else {
          updateScrollSpy(window.scrollY)
        }
      }
    })

    return () => {
      unsubscribe()
      if (trailingSpyTimerRef.current !== null) {
        window.clearTimeout(trailingSpyTimerRef.current)
      }
    }
  }, [syncActiveMenu, syncScrolledFlag, updateScrollSpy])

  const openMenu = () => {
    if (menuRef.current) {
      menuRef.current.style.right = '0'
    }
  }

  const closeMenu = () => {
    if (menuRef.current) {
      menuRef.current.style.right = '-350px'
    }
  }

  const handleLinkClick = (event, targetId) => {
    event.preventDefault()
    if (trailingSpyTimerRef.current !== null) {
      window.clearTimeout(trailingSpyTimerRef.current)
      trailingSpyTimerRef.current = null
    }
    syncActiveMenu(targetId)
    closeMenu()
    scrollToSection(lenis, targetId, {
      onComplete: (completedTarget) => {
        syncScrolledFlag(window.scrollY)
        syncActiveMenu(completedTarget)
      },
    })
  }

  return (
    <motion.header
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        delay: playFullIntro ? 4.55 : 0.85,
        duration: 0.45,
        ease: MOTION_EASE,
      }}
    >
      <a
        href="#home"
        className="nav-logo"
        onClick={(e) => handleLinkClick(e, 'home')}
      >
        <span>Kiran</span>
        <span className="nav-logo-dot text-purple-500">.</span>
      </a>
      <img
        src={menu_open}
        onClick={openMenu}
        alt="Open Menu"
        className="nav-mob-open"
      />
      <ul ref={menuRef} className="nav-menu">
        <img
          src={menu_close}
          onClick={closeMenu}
          alt="Close Menu"
          className="nav-mob-close"
        />
        {navLinks.map(({ to, label }) => (
          <li key={to}>
            <a
              href={`#${to}`}
              onClick={(e) => handleLinkClick(e, to)}
              className={`anchor-link nav-link ${menu === to ? 'active' : ''}`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </motion.header>
  )
}

export default Navbar
