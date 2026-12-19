import { useCallback, useEffect, useRef } from 'react'
import { useLenis } from 'lenis/react'
import './ScrollProgress.css'

/**
 * Fixed top scroll progress indicator updated via Lenis progress directly on the DOM node
 * (zero Motion useScroll observers, zero layout reads, zero React re-renders).
 */
const ScrollProgress = () => {
    const barRef = useRef(null)

    const updateProgress = useCallback((progress = 0) => {
        if (!barRef.current) return
        const clamped = Math.max(0, Math.min(1, progress))
        barRef.current.style.transform = `scaleX(${clamped})`
    }, [])

    useLenis(
        useCallback(
            ({ progress }) => {
                updateProgress(progress)
            },
            [updateProgress]
        )
    )

    useEffect(() => {
        updateProgress(0)
    }, [updateProgress])

    return (
        <div
            ref={barRef}
            className="scroll-progress-bar"
            aria-hidden="true"
        />
    )
}

export default ScrollProgress
