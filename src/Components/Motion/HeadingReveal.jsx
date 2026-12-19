import { useRef } from 'react'
import { motion } from 'motion/react'
import { MOTION_EASE } from './motionVariants'
import { useRevealInView } from './useRevealInView'

/**
 * Simple opacity + vertical rise heading reveal (pauses during programmatic scroll).
 */
const HeadingReveal = ({ children, className = '' }) => {
    const ref = useRef(null)
    const revealed = useRevealInView(ref, 0.1)

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 24 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.6, ease: MOTION_EASE }}
        >
            {children}
        </motion.div>
    )
}

export default HeadingReveal
