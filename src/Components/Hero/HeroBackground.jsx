import { motion } from 'motion/react'
import { MOTION_EASE } from '../Motion/motionVariants'

/**
 * Soft radial ambient background behind the Hero frame.
 */
const HeroBackground = ({ playFullIntro }) => {
    const bloomDelay = playFullIntro ? 3.15 : 0.04

    return (
        <div className="hero-bg-layers" aria-hidden="true">
            <motion.div
                className="hero-center-bloom"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: bloomDelay, duration: 0.85, ease: MOTION_EASE }}
            />

            <div className="hero-orb hero-orb-purple" />
            <div className="hero-orb hero-orb-orange" />
            <div className="hero-vignette" />
        </div>
    )
}

export default HeroBackground
