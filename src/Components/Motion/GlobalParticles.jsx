import { useEffect, useRef } from 'react'
import {
    isProgrammaticScrolling,
    subscribeProgrammaticScroll,
} from '../../utils/scrollController'

const EMBER_COLORS = [
    [180, 21, 255],
    [168, 85, 247],
    [223, 137, 8],
    [249, 115, 22],
]

const TARGET_FPS = 24
const FRAME_INTERVAL_MS = 1000 / TARGET_FPS
const MAX_DPR = 1

function getParticleCount() {
    return window.innerWidth <= 768 ? 12 : 24
}

function createGlowSprites() {
    const size = 18
    const half = size / 2
    return EMBER_COLORS.map(([r, g, b]) => {
        const offscreen = document.createElement('canvas')
        offscreen.width = size
        offscreen.height = size
        const octx = offscreen.getContext('2d')
        if (octx) {
            const grad = octx.createRadialGradient(half, half, 0, half, half, half)
            grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`)
            grad.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, 0.55)`)
            grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)
            octx.fillStyle = grad
            octx.fillRect(0, 0, size, size)
        }
        return offscreen
    })
}

/**
 * Single fixed global ambient particle canvas behind all content.
 * Capped at 24 particles (12 mobile), 1x DPR, 24fps, and paused when hidden,
 * during programmatic glides, or while actively scrolling so scroll stays 60fps.
 */
const GlobalParticles = () => {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const sprites = createGlowSprites()
        let width = window.innerWidth
        let height = window.innerHeight
        let particles = []
        let rafId = null
        let lastFrameTime = 0
        let resizeTimer = null
        let scrollIdleTimer = null
        let isUserScrolling = false

        const createParticle = (startRandomY = true) => ({
            x: Math.random() * width,
            y: startRandomY ? Math.random() * height : height + 10,
            drawRadius: 3.5 + Math.random() * 5,
            speedY: 0.4 + Math.random() * 0.65,
            speedX: (Math.random() - 0.5) * 0.25,
            phase: Math.random() * Math.PI * 2,
            twinkleSpeed: 0.03 + Math.random() * 0.04,
            baseAlpha: 0.24 + Math.random() * 0.4,
            spriteIndex: Math.floor(Math.random() * sprites.length),
        })

        const initCanvas = () => {
            width = Math.max(1, window.innerWidth)
            height = Math.max(1, window.innerHeight)
            const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
            canvas.width = Math.floor(width * dpr)
            canvas.height = Math.floor(height * dpr)
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

            const count = getParticleCount()
            if (particles.length !== count) {
                particles = Array.from({ length: count }, () => createParticle(true))
            }
        }

        const stopLoop = () => {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId)
                rafId = null
            }
        }

        const canRun = () =>
            !document.hidden && !isProgrammaticScrolling() && !isUserScrolling

        const render = (now) => {
            if (!canRun()) {
                rafId = null
                return
            }
            rafId = window.requestAnimationFrame(render)

            const elapsed = now - lastFrameTime
            if (elapsed < FRAME_INTERVAL_MS) return
            lastFrameTime = now - (elapsed % FRAME_INTERVAL_MS)

            ctx.clearRect(0, 0, width, height)

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i]
                p.phase += p.twinkleSpeed
                p.y -= p.speedY
                p.x += p.speedX

                if (p.y < -16 || p.x < -16 || p.x > width + 16) {
                    particles[i] = createParticle(false)
                    continue
                }

                const alpha = p.baseAlpha * (0.55 + 0.45 * Math.sin(p.phase))
                const size = p.drawRadius * 2
                ctx.globalAlpha = alpha
                ctx.drawImage(
                    sprites[p.spriteIndex],
                    p.x - p.drawRadius,
                    p.y - p.drawRadius,
                    size,
                    size
                )
            }
            ctx.globalAlpha = 1
        }

        const startLoop = () => {
            if (rafId !== null || !canRun()) return
            lastFrameTime = performance.now()
            rafId = window.requestAnimationFrame(render)
        }

        const handleVisibilityChange = () => {
            if (document.hidden) {
                stopLoop()
            } else {
                startLoop()
            }
        }

        const handleResize = () => {
            if (resizeTimer !== null) window.clearTimeout(resizeTimer)
            resizeTimer = window.setTimeout(initCanvas, 150)
        }

        const handleScrollActivity = () => {
            if (isProgrammaticScrolling()) return
            if (!isUserScrolling) {
                isUserScrolling = true
                stopLoop()
            }
            if (scrollIdleTimer !== null) window.clearTimeout(scrollIdleTimer)
            scrollIdleTimer = window.setTimeout(() => {
                isUserScrolling = false
                startLoop()
            }, 110)
        }

        const unsubscribeScroll = subscribeProgrammaticScroll((active) => {
            if (active) {
                isUserScrolling = false
                if (scrollIdleTimer !== null) {
                    window.clearTimeout(scrollIdleTimer)
                    scrollIdleTimer = null
                }
                stopLoop()
            } else {
                startLoop()
            }
        })

        initCanvas()
        startLoop()

        document.addEventListener('visibilitychange', handleVisibilityChange)
        window.addEventListener('resize', handleResize, { passive: true })
        window.addEventListener('scroll', handleScrollActivity, { passive: true })

        return () => {
            stopLoop()
            unsubscribeScroll()
            if (resizeTimer !== null) window.clearTimeout(resizeTimer)
            if (scrollIdleTimer !== null) window.clearTimeout(scrollIdleTimer)
            document.removeEventListener('visibilitychange', handleVisibilityChange)
            window.removeEventListener('resize', handleResize)
            window.removeEventListener('scroll', handleScrollActivity)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="global-particles-canvas"
            aria-hidden="true"
        />
    )
}

export default GlobalParticles
