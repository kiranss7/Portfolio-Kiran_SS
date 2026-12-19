import { FaReact, FaJs } from 'react-icons/fa'
import { SiTailwindcss } from 'react-icons/si'

const ORBIT_ITEMS = [
    { id: 'react', Icon: FaReact, angle: 0, color: '#61DAFB' },
    { id: 'js', Icon: FaJs, angle: 120, color: '#F7DF1E' },
    { id: 'tailwind', Icon: SiTailwindcss, angle: 240, color: '#38BDF8' },
]

const TICKS = Array.from({ length: 24 }, (_, i) => i * 15)

/**
 * Dashed HUD circle with tick marks and CSS-animated orbiting tech icons.
 * Hidden below 768px via CSS.
 */
const OrbitIcons = () => {
    return (
        <div className="hero-orbit-layer" aria-hidden="true">
            <svg
                className="hero-hud-ticks-svg"
                viewBox="0 0 360 360"
                fill="none"
            >
                <circle
                    cx="180"
                    cy="180"
                    r="164"
                    stroke="rgba(168, 85, 247, 0.28)"
                    strokeWidth="1"
                    strokeDasharray="6 8"
                />
                <circle
                    cx="180"
                    cy="180"
                    r="148"
                    stroke="rgba(223, 137, 8, 0.2)"
                    strokeWidth="1"
                    strokeDasharray="2 10"
                />
                {TICKS.map((deg) => (
                    <line
                        key={deg}
                        x1="180"
                        y1={deg % 90 === 0 ? '8' : '12'}
                        x2="180"
                        y2="20"
                        stroke={deg % 90 === 0 ? 'rgba(223, 137, 8, 0.55)' : 'rgba(168, 85, 247, 0.35)'}
                        strokeWidth={deg % 90 === 0 ? '1.5' : '1'}
                        transform={`rotate(${deg} 180 180)`}
                    />
                ))}
            </svg>

            <div className="hero-orbit-ring">
                {ORBIT_ITEMS.map(({ id, Icon, angle, color }) => (
                    <div
                        key={id}
                        className="hero-orbit-slot"
                        style={{ transform: `rotate(${angle}deg)` }}
                    >
                        <div
                            className="hero-orbit-anchor"
                            style={{ transform: `rotate(-${angle}deg)` }}
                        >
                            <div className="hero-orbit-badge">
                                <Icon style={{ color }} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default OrbitIcons
