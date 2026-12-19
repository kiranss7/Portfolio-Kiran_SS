import './Footer.css'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import VisitorCounter from './VisitorCounter'
import Reveal from '../Motion/Reveal'

const Footer = () => {
    return (
        <footer className='footer'>
            <Reveal y={16}>
                <div className="footer-top">
                    <h2 className="footer-logo-text">Kiran <span>S S</span></h2>
                    <div className="footer-social-icons">
                        <a href="https://github.com/kiranss7" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
                        <a href="https://www.linkedin.com/in/kiranss-in" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                        <a href="mailto:kiranss2709@gmail.com" aria-label="Email"><FaEnvelope /></a>
                    </div>
                </div>
            </Reveal>
            <hr />
            <Reveal y={12} delay={0.08}>
                <div className="footer-bottom">
                    <VisitorCounter />
                    <p className="footer-bottom-left">© 2026 Kiran S S. All rights reserved.</p>
                </div>
            </Reveal>
        </footer>
    )
}

export default Footer
