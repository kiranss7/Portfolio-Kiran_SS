import { useRef } from 'react'
import { motion } from 'motion/react'
import { MOTION_EASE } from './motionVariants'
import { useRevealInView } from './useRevealInView'

/**
 * Lightweight scroll-triggered reveal using transform and opacity only.
 */
const Reveal = ({
    children,
    className = '',
    delay = 0,
    duration = 0.6,
    y = 24,
    amount = 0.1,
}) => {
    const ref = useRef(null)
    const revealed = useRevealInView(ref, amount)

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y }}
            transition={{ duration, delay, ease: MOTION_EASE }}
        >
            {children}
        </motion.div>
    )
}

export default Reveal
