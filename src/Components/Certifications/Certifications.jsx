import { useRef } from 'react'
import { motion } from 'motion/react'
import './Certifications.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import { FaExternalLinkAlt, FaFilePdf, FaAward, FaCalendarAlt } from 'react-icons/fa'
import HeadingReveal from '../Motion/HeadingReveal'
import { useRevealInView } from '../Motion/useRevealInView'
import {
    MOTION_EASE,
    staggerGridVariants,
    staggerCardVariants,
} from '../Motion/motionVariants'

const certificationsData = [
    {
        title: "AVISHKAAR 2026 – 24 Hrs Hackathon",
        issuer: "JNNCE (CS&E & IEEE SB)",
        date: "Nov – Dec 2026 (24 Hours)",
        credentialId: "Certificate of Participation • PromptShield AI",
        credentialLabel: "Type / Problem Track",
        skills: ['Cybersecurity', 'LLM Security', 'AI Red Teaming', 'RAG Security', 'Prompt Injection'],
        pdfPath: "/certificates/Hackathon.pdf",
        secondaryLink: {
            url: "https://prompt-shield-ai-ten.vercel.app/",
            label: "Live Project",
            ariaLabel: "Open PromptShield AI live project in new tab"
        }
    },
    {
        title: "SQL (Basic) Skill Certification",
        issuer: "HackerRank",
        date: "Jan 2025",
        credentialId: "A6804DFC6FDF",
        credentialLabel: "Credential / Ref ID",
        skills: ['SQL', 'Relational Databases', 'Queries', 'Data Filtering'],
        pdfPath: "/certificates/HackerRank_SQL_Basic.pdf",
        secondaryLink: {
            url: "https://www.hackerrank.com/certificates/a6804dfc6fdf",
            label: "Verify Online",
            ariaLabel: "Verify SQL (Basic) Skill Certification online credential"
        }
    },
    {
        title: "Python Full Stack Development",
        issuer: "Pentagon Space",
        date: "2024 – 2025",
        credentialId: "PS1594 / Batch #002",
        credentialLabel: "Credential / Batch ID",
        skills: ['Python', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'React'],
        pdfPath: "/certificates/Python_Full_Stack.pdf",
        secondaryLink: null
    },
    {
        title: "Machine Learning using Python (Internship)",
        issuer: "Cranes Varsity (PES ITAM)",
        date: "Mar 2024 (80 Hours)",
        credentialId: "AICTE Reg: 61216204108051630495236",
        credentialLabel: "Registration / Ref ID",
        skills: ['Python', 'Machine Learning', 'Algorithms', 'Data Analysis'],
        pdfPath: "/certificates/Python%20ML%20Intern.pdf",
        secondaryLink: null
    }
];

const CertificationCard = ({ cert }) => (
    <motion.article
        className="certification-card hud-panel"
        variants={staggerCardVariants}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: MOTION_EASE }}
    >
        <div className="certification-top">
            <div className="certification-header">
                <div className="cert-icon-wrapper" aria-hidden="true">
                    <FaAward className="cert-icon" />
                </div>
                <div className="cert-header-meta">
                    <span className="cert-issuer">{cert.issuer}</span>
                    <span className="cert-date">
                        <FaCalendarAlt className="date-icon" /> {cert.date}
                    </span>
                </div>
            </div>

            <div className="certification-body">
                <h2 className="cert-title">{cert.title}</h2>
                <div className="cert-id-badge">
                    <span className="cert-id-label">{cert.credentialLabel}:</span>
                    <span className="cert-id-value">{cert.credentialId}</span>
                </div>

                <div className="cert-skills">
                    {cert.skills.map((skill) => (
                        <span key={skill} className="cert-skill-tag">{skill}</span>
                    ))}
                </div>
            </div>
        </div>

        <div className="certification-actions">
            <a
                href={cert.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-btn cert-btn-primary"
                aria-label={`Open ${cert.title} PDF certificate in new tab`}
            >
                <FaFilePdf className="btn-icon" />
                <span>View Certificate</span>
            </a>
            {cert.secondaryLink && (
                <a
                    href={cert.secondaryLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-btn cert-btn-secondary"
                    aria-label={cert.secondaryLink.ariaLabel}
                >
                    <FaExternalLinkAlt className="btn-icon" />
                    <span>{cert.secondaryLink.label}</span>
                </a>
            )}
        </div>
    </motion.article>
);

const Certifications = () => {
    const gridRef = useRef(null)
    const gridRevealed = useRevealInView(gridRef, 0.1)

    return (
        <section id="certifications" className="certifications hud-section">
            <HeadingReveal>
                <div className="title-box">
                    <h1>Certifications<span className="text-purple-500">.</span></h1>
                    <img src={theme_pattern} alt="pattern" />
                </div>
            </HeadingReveal>

            <motion.div
                ref={gridRef}
                className="certifications-grid"
                variants={staggerGridVariants}
                initial="hidden"
                animate={gridRevealed ? 'visible' : 'hidden'}
            >
                {certificationsData.map((cert) => (
                    <CertificationCard key={cert.title} cert={cert} />
                ))}
            </motion.div>
        </section>
    );
};

export default Certifications;
