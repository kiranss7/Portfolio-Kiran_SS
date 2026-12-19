import { useRef } from 'react'
import { motion } from 'motion/react'
import './Portfolio.css'
import mywork_data from '../../assets/mywork_data'
import theme_pattern from '../../assets/theme_pattern.svg'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import Reveal from '../Motion/Reveal'
import HeadingReveal from '../Motion/HeadingReveal'
import { useRevealInView } from '../Motion/useRevealInView'
import {
    MOTION_EASE,
    staggerGridVariants,
    staggerCardVariants,
} from '../Motion/motionVariants'

const ProjectCard = ({ work }) => (
    <motion.article
        className="portfolio-work-card hud-panel"
        variants={staggerCardVariants}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: MOTION_EASE }}
    >
        <div className="portfolio-img-wrapper">
            <img className="portfolio-img" src={work.w_img} alt={work.w_name} loading="lazy" decoding="async" />
        </div>
        <div className="portfolio-details">
            <div className="portfolio-info">
                <h3>{work.w_name}</h3>
                {work.description && <p className="portfolio-desc">{work.description}</p>}
                {work.technologies && (
                    <div className="portfolio-tech">
                        {work.technologies.map((tech) => (
                            <span key={tech} className="tech-badge">{tech}</span>
                        ))}
                    </div>
                )}
            </div>
            {(work.demo_link || work.github_link) && (
                <div className="portfolio-links">
                    {work.demo_link && (
                        <a href={work.demo_link} target="_blank" rel="noopener noreferrer" className="portfolio-btn demo-btn">
                            <FaExternalLinkAlt />
                            <span>Live Demo</span>
                        </a>
                    )}
                    {work.github_link && (
                        <a href={work.github_link} target="_blank" rel="noopener noreferrer" className="portfolio-btn github-btn">
                            <FaGithub />
                            <span>GitHub</span>
                        </a>
                    )}
                </div>
            )}
        </div>
    </motion.article>
)

const Portfolio = () => {
    const gridRef = useRef(null)
    const gridRevealed = useRevealInView(gridRef, 0.1)

    return (
        <section id='portfolio' className='portfolio hud-section'>
            <div id="projects" style={{ position: 'absolute', top: '0px' }} aria-hidden="true"></div>
            <HeadingReveal>
                <div className="title-box">
                    <h1>Projects</h1>
                    <img src={theme_pattern} alt="pattern" />
                </div>
            </HeadingReveal>
            <motion.div
                ref={gridRef}
                className="portfolio-container"
                variants={staggerGridVariants}
                initial="hidden"
                animate={gridRevealed ? 'visible' : 'hidden'}
            >
                {mywork_data.map((work) => (
                    <ProjectCard key={work.w_no} work={work} />
                ))}
            </motion.div>
            <Reveal delay={0.12}>
                <a
                    href="https://github.com/kiranss7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-showmore"
                    aria-label="View more repositories on GitHub"
                >
                    <p>View More Repositories on GitHub</p>
                    <FaGithub className="showmore-icon" />
                </a>
            </Reveal>
        </section>
    )
}

export default Portfolio
