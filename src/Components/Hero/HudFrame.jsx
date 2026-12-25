import { motion } from 'motion/react'
import { MOTION_EASE } from '../Motion/motionVariants'

/**
 * Hero card container with bottom-center scroll indicator.
 */
const HudFrame = ({ children, playFullIntro, onScrollDown }) => {
    const frameDelay = playFullIntro ? 3.2 : 0.04
    const scrollHintDelay = playFullIntro ? 4.3 : 0.76

    return (
        <motion.div
            className="hud-frame"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: frameDelay, duration: 0.6, ease: MOTION_EASE }}
        >
            {children}

            <motion.button
                type="button"
                className="hud-scroll-indicator"
                onClick={onScrollDown}
                aria-label="Scroll to About Me section"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: scrollHintDelay, duration: 0.45, ease: MOTION_EASE }}
            >
                <span className="hud-mouse-icon" aria-hidden="true">
                    <span className="hud-mouse-dot" />
                </span>
                <span className="hud-scroll-label">scroll</span>
            </motion.button>
        </motion.div>
    )
}

export default HudFrame
