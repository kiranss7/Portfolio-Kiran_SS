import { useEffect, useRef, useState } from 'react'

const DEFAULT_WORDS = ['Java', 'Python', 'AI-Assisted Web Development - Full Stack']

/**
 * Typewriter role/skill cycler with blinking cursor.
 * Pauses automatically when scrolled out of the viewport.
 */
const Typewriter = ({ words = DEFAULT_WORDS, startDelay = 0 }) => {
    const wrapRef = useRef(null)
    const [inView, setInView] = useState(true)
    const [wordIndex, setWordIndex] = useState(0)
    const [charCount, setCharCount] = useState(words[0].length)
    const [phase, setPhase] = useState('pause')

    useEffect(() => {
        const node = wrapRef.current
        if (!node) return undefined

        const observer = new IntersectionObserver(
            ([entry]) => {
                setInView(Boolean(entry?.isIntersecting))
            },
            { threshold: 0 }
        )
        observer.observe(node)
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        if (!inView) return undefined

        const currentWord = words[wordIndex]
        let timeoutId

        if (phase === 'type') {
            if (charCount < currentWord.length) {
                timeoutId = window.setTimeout(() => {
                    setCharCount((c) => c + 1)
                }, 65)
            } else {
                timeoutId = window.setTimeout(() => {
                    setPhase('pause')
                }, 0)
            }
        } else if (phase === 'pause') {
            timeoutId = window.setTimeout(() => {
                setPhase('delete')
            }, 1500 + (wordIndex === 0 ? startDelay : 0))
        } else if (phase === 'delete') {
            if (charCount > 0) {
                timeoutId = window.setTimeout(() => {
                    setCharCount((c) => c - 1)
                }, 38)
            } else {
                timeoutId = window.setTimeout(() => {
                    setWordIndex((i) => (i + 1) % words.length)
                    setPhase('type')
                }, 180)
            }
        }

        return () => window.clearTimeout(timeoutId)
    }, [charCount, inView, phase, startDelay, wordIndex, words])

    const displayText = words[wordIndex].slice(0, charCount)

    return (
        <span ref={wrapRef} className="hero-typewriter-wrap">
            <span className="hero-typewriter-text">{displayText}</span>
            <span className="hero-typewriter-cursor" aria-hidden="true">|</span>
        </span>
    )
}

export default Typewriter
