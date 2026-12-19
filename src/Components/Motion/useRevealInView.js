import { useEffect, useState } from 'react'
import {
    isProgrammaticScrolling,
    subscribeProgrammaticScroll,
} from '../../utils/scrollController'

/**
 * Scroll-triggered reveal hook (once: true) that pauses while a programmatic scroll
 * is gliding and reveals landed or passed elements cleanly once scroll finishes.
 */
export function useRevealInView(ref, amount = 0.1) {
    const [revealed, setRevealed] = useState(false)

    useEffect(() => {
        if (revealed) return undefined
        const el = ref.current
        if (!el) return undefined

        let isDone = false
        let rafId = null
        let observer = null

        const triggerReveal = () => {
            if (isDone) return
            isDone = true
            observer?.disconnect()
            setRevealed(true)
        }

        const checkVisibleOrPassed = () => {
            if (isDone || isProgrammaticScrolling()) return
            const rect = el.getBoundingClientRect()
            if (rect.height === 0 && rect.width === 0) return
            const viewportHeight =
                window.innerHeight || document.documentElement.clientHeight
            const enterMargin = Math.min(rect.height * amount, 60)
            if (rect.bottom <= 0 || rect.top <= viewportHeight - enterMargin) {
                triggerReveal()
            }
        }

        observer = new IntersectionObserver(
            (entries) => {
                if (isDone || isProgrammaticScrolling()) return
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        triggerReveal()
                        break
                    }
                }
            },
            { threshold: amount }
        )
        observer.observe(el)

        rafId = window.requestAnimationFrame(checkVisibleOrPassed)

        const unsubscribe = subscribeProgrammaticScroll((active) => {
            if (!active) {
                checkVisibleOrPassed()
            }
        })

        return () => {
            isDone = true
            if (rafId !== null) window.cancelAnimationFrame(rafId)
            observer?.disconnect()
            unsubscribe()
        }
    }, [amount, ref, revealed])

    return revealed
}
