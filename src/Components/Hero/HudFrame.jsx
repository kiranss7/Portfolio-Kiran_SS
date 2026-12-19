import { motion } from 'motion/react'
import { MOTION_EASE } from '../Motion/motionVariants'

const CORNERS = ['tl', 'tr', 'bl', 'br']

/**
 * Rounded HUD frame with left/right neon edge strips,
 * animated SVG corner brackets, and a bottom-center scroll indicator.
 */
const HudFrame = ({ children, playFullIntro, onScrollDown }) => {
    const frameDelay = playFullIntro ? 3.2 : 0.04
    const bracketDelay = playFullIntro ? 3.3 : 0.1
    const scrollHintDelay = playFullIntro ? 4.3 : 0.76

    return (
        <motion.div
            className="hud-frame"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: frameDelay, duration: 0.6, ease: MOTION_EASE }}
        >
            <span className="hud-edge-glow hud-edge-left" aria-hidden="true" />
            <span className="hud-edge-glow hud-edge-right" aria-hidden="true" />

            {CORNERS.map((pos) => (
                <svg
                    key={pos}
                    className={`hud-corner hud-corner-${pos}`}
                    viewBox="0 0 28 28"
                    fill="none"
                    aria-hidden="true"
                >
                    <motion.path
                        d="M 2 26 L 2 4 Q 2 2 4 2 L 26 2"
                        stroke={pos === 'tr' || pos === 'br' ? '#DF8908' : '#a855f7'}
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.9 }}
                        transition={{ delay: bracketDelay, duration: 0.55, ease: MOTION_EASE }}
                    />
                </svg>
            ))}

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
