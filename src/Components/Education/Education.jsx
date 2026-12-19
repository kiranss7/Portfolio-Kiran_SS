import { useRef } from 'react'
import { motion } from 'motion/react'
import './Education.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import HeadingReveal from '../Motion/HeadingReveal'
import { useRevealInView } from '../Motion/useRevealInView'
import {
    MOTION_EASE,
    staggerGridVariants,
    staggerCardVariants,
} from '../Motion/motionVariants'

const educationData = [
    {
        degree: "Master of Computer Applications (MCA)",
        institution: "Jawaharlal Nehru New College of Engineering, Shivamogga",
        meta: "2025 – 2027 (Expected) \u00A0•\u00A0 CGPA: 8.08 / 10"
    },
    {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "PES Institute of Advanced Management Studies, Shivamogga",
        meta: "2021 – 2024 \u00A0•\u00A0 CGPA: 8.22 / 10"
    }
];

const Education = () => {
    const gridRef = useRef(null)
    const gridRevealed = useRevealInView(gridRef, 0.1)

    return (
        <section id='education' className='education hud-section'>
            <HeadingReveal>
                <div className="title-box">
                    <h1>Education</h1>
                    <img src={theme_pattern} alt="pattern" />
                </div>
            </HeadingReveal>
            <motion.div
                ref={gridRef}
                className="education-container"
                variants={staggerGridVariants}
                initial="hidden"
                animate={gridRevealed ? 'visible' : 'hidden'}
            >
                {educationData.map((item) => (
                    <motion.div
                        key={item.degree}
                        className="education-item hud-panel"
                        variants={staggerCardVariants}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                    >
                        <h2>{item.degree}</h2>
                        <h3>{item.institution}</h3>
                        <p className="education-meta">{item.meta}</p>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    )
}

export default Education
