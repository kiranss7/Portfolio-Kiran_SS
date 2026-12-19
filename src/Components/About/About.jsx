import { useRef } from 'react'
import { motion } from 'motion/react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import HeadingReveal from '../Motion/HeadingReveal'
import { useRevealInView } from '../Motion/useRevealInView'
import {
    MOTION_EASE,
    staggerGridVariants,
    staggerCardVariants,
} from '../Motion/motionVariants'
import {
    FaReact,
    FaJs,
    FaHtml5,
    FaCss3Alt,
    FaGitAlt,
    FaGithub,
    FaJava,
    FaPython,
    FaRocket
} from 'react-icons/fa'
import {
    SiTailwindcss,
    SiMysql,
    SiVite,
    SiVercel,
    SiPostman
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const skillCategories = [
    {
        category: "Core Skills",
        skills: [
            { name: "Java", icon: <FaJava style={{ color: "#ED8B00" }} /> },
            { name: "Python", icon: <FaPython style={{ color: "#3776AB" }} /> },
            { name: "MySQL", icon: <SiMysql style={{ color: "#00B4D8" }} />, textColor: "#E5E7EB" },
            { name: "Git", icon: <FaGitAlt style={{ color: "#F05032" }} /> },
            { name: "GitHub", icon: <FaGithub style={{ color: "#FFFFFF" }} /> },
        ]
    },
    {
        category: "Built With AI Assistance",
        skills: [
            { name: "HTML5", icon: <FaHtml5 style={{ color: "#E34F26" }} /> },
            { name: "CSS3", icon: <FaCss3Alt style={{ color: "#1572B6" }} /> },
            { name: "JavaScript", icon: <FaJs style={{ color: "#F7DF1E" }} /> },
            { name: "React.js", icon: <FaReact style={{ color: "#61DAFB" }} /> },
            { name: "Tailwind CSS", icon: <SiTailwindcss style={{ color: "#06B6D4" }} /> },
            { name: "Vite", icon: <SiVite style={{ color: "#646CFF" }} /> },
        ]
    },
    {
        category: "Tools",
        skills: [
            { name: "VS Code", icon: <VscVscode style={{ color: "#007ACC" }} /> },
            { name: "Postman", icon: <SiPostman style={{ color: "#FF6C37" }} /> },
            { name: "Vercel", icon: <SiVercel style={{ color: "#FFFFFF" }} /> },
            { name: "Antigravity", icon: <FaRocket style={{ color: "#646CFF" }} /> },
        ]
    }
];

const About = () => {
    const contentRef = useRef(null)
    const contentRevealed = useRevealInView(contentRef, 0.1)

    return (
        <section id='about' className='about hud-section'>
            <HeadingReveal>
                <div className="title-box">
                    <h1>About me</h1>
                    <img src={theme_pattern} alt="pattern" />
                </div>
            </HeadingReveal>

            <motion.div
                ref={contentRef}
                className="about-content"
                variants={staggerGridVariants}
                initial="hidden"
                animate={contentRevealed ? 'visible' : 'hidden'}
            >
                <motion.div className="about-para" variants={staggerCardVariants}>
                    <p>I&apos;m an MCA student with a solid foundation in Core Java and Python. I build web projects using AI-assisted coding tools, which helps me turn ideas into working products quickly, and I keep studying how the code works underneath. I&apos;m looking for internships and job opportunities where I can learn from a team and grow as a developer.</p>
                </motion.div>

                <div className="about-tech-stack">
                    {skillCategories.map((cat) => (
                        <motion.div
                            key={cat.category}
                            className="tech-category hud-panel"
                            variants={staggerCardVariants}
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.25, ease: MOTION_EASE }}
                        >
                            <h3 className="tech-category-title">{cat.category}</h3>
                            <div className="tech-pills">
                                {cat.skills.map((skill) => (
                                    <div key={skill.name} className="tech-pill">
                                        <span className="tech-pill-icon">{skill.icon}</span>
                                        <span
                                            className="tech-pill-name"
                                            style={skill.textColor ? { color: skill.textColor } : undefined}
                                        >
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}

export default About
