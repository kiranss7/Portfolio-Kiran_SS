import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useLenis } from 'lenis/react'
import './Intro.css'

const CURTAIN_EASE = [0.76, 0, 0.24, 1]
const LINE_EASE = [0.22, 1, 0.36, 1]
const FULL_NAME = 'KIRAN S S'
const GRADIENT_START_INDEX = 6 // "S S"
const CHAR_INTERVAL_MS = 240 // 9 chars * 240ms = 2.16s typing (~2.2s)

/**
 * Full-screen intro curtain sequence (~2.95s overlay hold + 0.8s slide up):
 * - 0.00s -> 2.16s: "KIRAN S S" types one character at a time (~0.24s/char)
 * - 2.16s -> 2.56s: Holds 0.4s
 * - 2.40s -> 2.90s: Thin purple-to-orange underline draws under the name
 * - 2.95s -> 3.75s: Curtain slides up (0.8s, ease [0.76, 0, 0.24, 1])
 */
const Intro = ({ isActive, onComplete }) => {
    const lenis = useLenis()
    const lenisRef = useRef(lenis)
    const completedRef = useRef(false)
    const [typedCount, setTypedCount] = useState(0)

    useEffect(() => {
        lenisRef.current = lenis
        if (isActive && lenis) {
            lenis.stop()
        } else if (!isActive && lenis) {
            lenis.start()
        }
    }, [isActive, lenis])

    const unlockScroll = useCallback(() => {
        document.documentElement.style.overflow = ''
        document.body.style.overflow = ''
        lenisRef.current?.start()
    }, [])

    const finishOnce = useCallback(() => {
        if (completedRef.current) return
        completedRef.current = true
        unlockScroll()
        onComplete()
    }, [onComplete, unlockScroll])

    useEffect(() => {
        if (!isActive) {
            unlockScroll()
            return undefined
        }

        document.documentElement.style.overflow = 'clip'
        document.body.style.overflow = 'clip'
        lenisRef.current?.stop()

        const intervalId = window.setInterval(() => {
            setTypedCount((prev) => {
                if (prev >= FULL_NAME.length) {
                    window.clearInterval(intervalId)
                    return prev
                }
                return prev + 1
            })
        }, CHAR_INTERVAL_MS)

        const fallbackTimer = window.setTimeout(finishOnce, 3950)

        return () => {
            window.clearInterval(intervalId)
            window.clearTimeout(fallbackTimer)
            unlockScroll()
        }
    }, [finishOnce, isActive, unlockScroll])

    if (!isActive) {
        return null
    }

    const visibleWhite = FULL_NAME.slice(0, Math.min(typedCount, GRADIENT_START_INDEX))
    const visibleGradient =
        typedCount > GRADIENT_START_INDEX
            ? FULL_NAME.slice(GRADIENT_START_INDEX, typedCount)
            : ''

    return (
        <motion.div
            className="intro-overlay"
            initial={{ y: '0%' }}
            animate={{ y: '-100%' }}
            transition={{
                delay: 2.95,
                duration: 0.8,
                ease: CURTAIN_EASE,
            }}
            onAnimationComplete={finishOnce}
            aria-hidden="true"
        >
            <div className="intro-center">
                <div className="intro-name-row">
                    <span className="intro-name-white">{visibleWhite}</span>
                    {visibleGradient && (
                        <span className="intro-name-gradient">{visibleGradient}</span>
                    )}
                    <span className="intro-cursor" />
                </div>

                <div className="intro-progress-track">
                    <motion.div
                        className="intro-progress-line"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                            delay: 2.4,
                            duration: 0.5,
                            ease: LINE_EASE,
                        }}
                    />
                </div>
            </div>
        </motion.div>
    )
}

export default Intro
