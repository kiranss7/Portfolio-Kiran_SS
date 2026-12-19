export const MOTION_EASE = [0.22, 1, 0.36, 1]

export const staggerGridVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.04,
        },
    },
}

export const staggerCardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: MOTION_EASE },
    },
}
