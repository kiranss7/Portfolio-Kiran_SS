import { useRef } from 'react'
import { motion } from 'motion/react'
import { MOTION_EASE } from './motionVariants'
import { useRevealInView } from './useRevealInView'
import './SectionDivider.css'

/**
 * Thin purple-to-orange gradient section divider drawing in via scaleX.
 */
const SectionDivider = () => {
    const ref = useRef(null)
    const revealed = useRevealInView(ref, 0.1)

    return (
        <div ref={ref} className="section-divider-wrap" aria-hidden="true">
            <motion.div
                className="section-divider-line"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={revealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.7, ease: MOTION_EASE }}
            />
        </div>
    )
}

export default SectionDivider
