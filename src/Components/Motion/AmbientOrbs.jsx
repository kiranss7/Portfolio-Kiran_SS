import './AmbientOrbs.css'

/**
 * Absolutely positioned radial-gradient background orbs (no filter: blur),
 * animated gently via CSS transform only.
 */
const AmbientOrbs = () => {
    return (
        <div className="ambient-orbs-layer" aria-hidden="true">
            <div className="ambient-orb ambient-orb-purple ambient-orb-top" />
            <div className="ambient-orb ambient-orb-orange ambient-orb-mid" />
            <div className="ambient-orb ambient-orb-purple ambient-orb-low" />
        </div>
    )
}

export default AmbientOrbs
