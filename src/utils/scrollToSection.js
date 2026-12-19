import {
    isCurrentScrollToken,
    nextScrollToken,
    setProgrammaticScrolling,
} from './scrollController'

export function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value))
}

/**
 * Smoothly glides to a section via Lenis with distance-scaled duration (1.0s to 2.4s),
 * easeInOutCubic easing, offset -96, and lock: true.
 */
export function scrollToSection(
    lenis,
    targetId,
    { offset = -96, onComplete } = {}
) {
    const element = document.getElementById(targetId)
    if (!element) return

    const currentY = lenis ? lenis.animatedScroll : window.scrollY
    const maxScroll = lenis
        ? lenis.limit
        : Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

    const rawTop =
        targetId === 'home'
            ? 0
            : element.getBoundingClientRect().top + currentY + offset
    const targetY = clamp(rawTop, 0, maxScroll)

    const distance = Math.abs(targetY - currentY)
    const duration = clamp(distance / 1500, 1.0, 2.4)

    if (!lenis) {
        window.scrollTo({ top: targetY, behavior: 'auto' })
        onComplete?.(targetId)
        return
    }

    if (lenis.isStopped) {
        lenis.start()
    }

    const token = nextScrollToken()
    setProgrammaticScrolling(true, targetId)

    let safetyTimer = null
    const finish = () => {
        if (safetyTimer !== null) {
            window.clearTimeout(safetyTimer)
            safetyTimer = null
        }
        if (!isCurrentScrollToken(token)) return
        setProgrammaticScrolling(false, targetId)
        onComplete?.(targetId)
    }

    safetyTimer = window.setTimeout(finish, (duration + 0.35) * 1000)

    lenis.scrollTo(targetId === 'home' ? 0 : element, {
        offset: targetId === 'home' ? 0 : offset,
        duration,
        easing: easeInOutCubic,
        lerp: undefined,
        lock: true,
        force: true,
        onComplete: finish,
    })
}
