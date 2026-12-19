import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useLenis } from 'lenis/react'
import './Hero.css'
import profile_img from '../../assets/profile_img.png'
import resume from '../../assets/My Resume.pdf'
import { scrollToSection } from '../../utils/scrollToSection'
import { MOTION_EASE } from '../Motion/motionVariants'
import HeroBackground from './HeroBackground'
import HudFrame from './HudFrame'
import OrbitIcons from './OrbitIcons'
import StatCards from './StatCards'
import Typewriter from './Typewriter'

const NAME_WORDS = ['Kiran', 'S', 'S']

const SPRING_CONFIG = { stiffness: 140, damping: 22, mass: 0.5 }

const Hero = ({ playFullIntro = false }) => {
    const lenis = useLenis()
    const heroRef = useRef(null)
    const heroVisibleRef = useRef(true)
    const mouseParallaxReadyRef = useRef(false)
    const finePointerRef = useRef(false)

    // Mouse parallax ONLY on hero portrait and stat cards (no React re-renders)
    const rawPortraitX = useMotionValue(0)
    const rawPortraitY = useMotionValue(0)
    const rawStatsX = useMotionValue(0)
    const rawStatsY = useMotionValue(0)

    const portraitMouseX = useSpring(rawPortraitX, SPRING_CONFIG)
    const portraitMouseY = useSpring(rawPortraitY, SPRING_CONFIG)
    const statsMouseX = useSpring(rawStatsX, SPRING_CONFIG)
    const statsMouseY = useSpring(rawStatsY, SPRING_CONFIG)

    const avatarDelay = playFullIntro ? 3.38 : 0.12
    const avatarDuration = playFullIntro ? 0.65 : 0.55
    const tagDelay = playFullIntro ? 3.5 : 0.2
    const heyDelay = playFullIntro ? 3.56 : 0.25
    const nameStart = playFullIntro ? 3.62 : 0.3
    const roleDelay = playFullIntro ? 3.8 : 0.44
    const typewriterDelay = playFullIntro ? 3.9 : 0.5
    const subtextDelay = playFullIntro ? 3.96 : 0.55
    const resumeDelay = playFullIntro ? 4.1 : 0.64
    const connectDelay = playFullIntro ? 4.18 : 0.7
    const sequenceEndMs = playFullIntro ? 4500 : 950
    const glitchDelayCss = playFullIntro ? '4.05s' : '0.55s'

    const resetParallax = () => {
        rawPortraitX.set(0)
        rawPortraitY.set(0)
        rawStatsX.set(0)
        rawStatsY.set(0)
    }

    useEffect(() => {
        mouseParallaxReadyRef.current = false
        finePointerRef.current = window.matchMedia('(pointer: fine)').matches
        const parallaxTimer = window.setTimeout(() => {
            mouseParallaxReadyRef.current = true
        }, sequenceEndMs)

        const node = heroRef.current
        let observer = null
        if (node) {
            observer = new IntersectionObserver(
                ([entry]) => {
                    const visible = Boolean(entry?.isIntersecting)
                    heroVisibleRef.current = visible
                    node.classList.toggle('hero-offscreen', !visible)
                    if (!visible) {
                        rawPortraitX.set(0)
                        rawPortraitY.set(0)
                        rawStatsX.set(0)
                        rawStatsY.set(0)
                    }
                },
                { threshold: 0 }
            )
            observer.observe(node)
        }

        return () => {
            window.clearTimeout(parallaxTimer)
            observer?.disconnect()
        }
    }, [rawPortraitX, rawPortraitY, rawStatsX, rawStatsY, sequenceEndMs])

    const handleHeroPointerMove = (event) => {
        if (!finePointerRef.current || !mouseParallaxReadyRef.current || !heroVisibleRef.current) {
            return
        }
        const normX = (event.clientX / window.innerWidth - 0.5) * 2
        const normY = (event.clientY / window.innerHeight - 0.5) * 2

        rawPortraitX.set(-normX * 13)
        rawPortraitY.set(-normY * 13)
        rawStatsX.set(-normX * 20)
        rawStatsY.set(-normY * 20)
    }

    const handleScrollTarget = (targetId) => {
        scrollToSection(lenis, targetId)
    }

    return (
        <section
            id="home"
            ref={heroRef}
            className="hero"
            onPointerMove={handleHeroPointerMove}
            onPointerLeave={resetParallax}
        >
            <HeroBackground playFullIntro={playFullIntro} />

            <HudFrame
                playFullIntro={playFullIntro}
                onScrollDown={() => handleScrollTarget('about')}
            >
                <div className="hud-main-grid">
                    {/* LEFT COLUMN */}
                    <div className="hero-left">
                        <motion.div
                            className="hero-terminal-tag"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: tagDelay, duration: 0.45, ease: MOTION_EASE }}
                        >
                            <span>&gt; hello_world.exe</span>
                            <span className="hero-tag-cursor" aria-hidden="true">_</span>
                        </motion.div>

                        <motion.span
                            className="hero-hey"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: heyDelay, duration: 0.45, ease: MOTION_EASE }}
                        >
                            Hey, I&apos;m
                        </motion.span>

                        <h1 className="hero-name-headline">
                            <span className="hero-name-real">
                                {NAME_WORDS.map((word, index) => (
                                    <span key={`${word}-${index}`}>
                                        <span className="hero-word-clip">
                                            <motion.span
                                                className="hero-word hero-word-gradient"
                                                initial={{ y: '100%', opacity: 0 }}
                                                animate={{ y: '0%', opacity: 1 }}
                                                transition={{
                                                    delay: nameStart + index * 0.06,
                                                    duration: 0.5,
                                                    ease: MOTION_EASE,
                                                }}
                                            >
                                                {word}
                                            </motion.span>
                                        </span>
                                        {index < NAME_WORDS.length - 1 ? ' ' : ''}
                                    </span>
                                ))}
                            </span>

                            <span
                                className="hero-name-glitch hero-name-glitch-cyan"
                                style={{ animationDelay: glitchDelayCss }}
                                aria-hidden="true"
                            >
                                Kiran S S
                            </span>
                            <span
                                className="hero-name-glitch hero-name-glitch-magenta"
                                style={{ animationDelay: glitchDelayCss }}
                                aria-hidden="true"
                            >
                                Kiran S S
                            </span>
                        </h1>

                        <motion.p
                            className="hero-role"
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: roleDelay, duration: 0.5, ease: MOTION_EASE }}
                        >
                            MCA Candidate &amp; Aspiring Software Developer
                        </motion.p>

                        <motion.div
                            className="hero-typewriter-row"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: typewriterDelay, duration: 0.45, ease: MOTION_EASE }}
                        >
                            <span className="hero-typewriter-prefix">Focus // </span>
                            <Typewriter startDelay={playFullIntro ? 4200 : 750} />
                        </motion.div>

                        <motion.p
                            className="hero-subtext"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: subtextDelay, duration: 0.5, ease: MOTION_EASE }}
                        >
                            MCA student with a strong base in Java and Python. I build web projects with AI-assisted development and keep learning the fundamentals behind them.
                        </motion.p>

                        <div className="hero-action">
                            <motion.a
                                href={resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero-resume-btn"
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: resumeDelay, duration: 0.45, ease: MOTION_EASE }}
                            >
                                My Resume
                            </motion.a>
                            <motion.a
                                href="#contact"
                                onClick={(e) => {
                                    e.preventDefault()
                                    handleScrollTarget('contact')
                                }}
                                className="hero-connect-btn"
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: connectDelay, duration: 0.45, ease: MOTION_EASE }}
                            >
                                Connect With Me
                            </motion.a>
                        </div>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="hero-right">
                        <div className="hero-portrait-stage">
                            <div className="hero-portrait-aura" aria-hidden="true" />
                            <OrbitIcons />

                            <motion.div
                                className="hero-avatar-mouse"
                                style={{ x: portraitMouseX, y: portraitMouseY }}
                            >
                                <motion.div
                                    className="hero-avatar-frame"
                                    initial={{
                                        opacity: 0,
                                        scale: playFullIntro ? 0.72 : 0.88,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                    }}
                                    transition={{
                                        delay: avatarDelay,
                                        duration: avatarDuration,
                                        ease: MOTION_EASE,
                                    }}
                                >
                                    <motion.div
                                        className="hero-avatar-ring"
                                        aria-hidden="true"
                                        initial={{ rotate: 0 }}
                                        animate={{ rotate: 360 }}
                                        transition={{
                                            delay: avatarDelay,
                                            duration: avatarDuration,
                                            ease: MOTION_EASE,
                                        }}
                                    />
                                    <img
                                        src={profile_img}
                                        alt="Kiran S S"
                                        width="320"
                                        height="320"
                                        fetchPriority="high"
                                        decoding="async"
                                        className="hero-avatar-img"
                                    />
                                </motion.div>
                            </motion.div>

                            <StatCards
                                playFullIntro={playFullIntro}
                                mouseX={statsMouseX}
                                mouseY={statsMouseY}
                            />
                        </div>
                    </div>
                </div>
            </HudFrame>
        </section>
    )
}

export default Hero
