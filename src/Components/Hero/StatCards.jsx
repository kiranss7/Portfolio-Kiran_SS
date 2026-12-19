import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { FaCode, FaAward, FaGraduationCap, FaStar } from 'react-icons/fa'
import { MOTION_EASE } from '../Motion/motionVariants'

const STATS = [
    {
        id: 'projects',
        className: 'stat-card-1',
        Icon: FaCode,
        target: 4,
        decimals: 0,
        suffix: '+',
        prefix: '',
        label: 'Projects',
        bobDelay: 0,
    },
    {
        id: 'certs',
        className: 'stat-card-2',
        Icon: FaAward,
        target: 4,
        decimals: 0,
        suffix: '',
        prefix: '',
        label: 'Certifications',
        bobDelay: 0.7,
    },
    {
        id: 'mca',
        className: 'stat-card-3',
        Icon: FaGraduationCap,
        target: 2027,
        decimals: 0,
        suffix: '',
        prefix: 'MCA ',
        label: 'Batch',
        bobDelay: 1.4,
    },
    {
        id: 'cgpa',
        className: 'stat-card-4',
        Icon: FaStar,
        target: 8.08,
        decimals: 2,
        suffix: '',
        prefix: '',
        label: 'CGPA',
        bobDelay: 2.1,
    },
]

const StatCardItem = ({ stat, entranceDelay }) => {
    const { Icon, target, decimals, prefix, suffix, label, className, bobDelay } = stat
    const valueRef = useRef(null)

    useEffect(() => {
        const node = valueRef.current
        if (!node) return

        let rafId = null
        const startAt = performance.now() + entranceDelay * 1000
        const durationMs = 1000

        const step = (now) => {
            if (now < startAt) {
                rafId = window.requestAnimationFrame(step)
                return
            }
            const progress = Math.min((now - startAt) / durationMs, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            const formatted = (target * eased).toFixed(decimals)
            node.textContent = `${prefix}${formatted}${suffix}`

            if (progress < 1) {
                rafId = window.requestAnimationFrame(step)
            } else {
                node.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`
            }
        }

        rafId = window.requestAnimationFrame(step)
        return () => {
            if (rafId !== null) window.cancelAnimationFrame(rafId)
        }
    }, [decimals, entranceDelay, prefix, suffix, target])

    return (
        <motion.div
            className={`hero-stat-card ${className}`}
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: entranceDelay, duration: 0.5, ease: MOTION_EASE }}
        >
            <div
                className="hero-stat-bob"
                style={{ animationDelay: `${entranceDelay + 0.4 + bobDelay}s` }}
            >
                <span className="hero-stat-icon" aria-hidden="true">
                    <Icon />
                </span>
                <div className="hero-stat-text">
                    <span className="hero-stat-value" ref={valueRef}>
                        {prefix}
                        {(0).toFixed(decimals)}
                        {suffix}
                    </span>
                    <span className="hero-stat-label">{label}</span>
                </div>
            </div>
        </motion.div>
    )
}

/**
 * Floating frosted-glass stat cards overlapping the Hero portrait edges.
 * Driven smoothly by MotionValue springs with zero React re-renders.
 */
const StatCards = ({ playFullIntro, mouseX, mouseY }) => {
    const baseDelay = playFullIntro ? 4.26 : 0.68

    return (
        <motion.div
            className="hero-stats-layer"
            style={{ x: mouseX, y: mouseY }}
        >
            {STATS.map((stat, idx) => (
                <StatCardItem
                    key={stat.id}
                    stat={stat}
                    entranceDelay={baseDelay + idx * 0.06}
                />
            ))}
        </motion.div>
    )
}

export default StatCards
