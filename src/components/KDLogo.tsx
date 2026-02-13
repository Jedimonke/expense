'use client';

export default function KDLogo({ size = 40 }: { size?: number }) {
    // Premium Red Color from the image
    const redColor = '#a91b1b';

    return (
        <div
            style={{
                width: size,
                height: size,
                backgroundColor: redColor,
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
                borderRadius: '2px' // Slight rounding for premium feel, or 0 for sharp square
            }}
            className="kd-logo"
        >
            {/* Diagonal Lines Pattern */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                pointerEvents: 'none',
            }}>
                {/* Line 1 */}
                <div style={{
                    position: 'absolute',
                    top: '-20%',
                    left: '20%',
                    width: '140%',
                    height: '2px',
                    background: 'white',
                    transform: 'rotate(-45deg)',
                    opacity: 0.9,
                    boxShadow: '0 0 2px rgba(0,0,0,0.1)'
                }} />
                {/* Line 2 */}
                <div style={{
                    position: 'absolute',
                    top: '10%',
                    left: '50%',
                    width: '140%',
                    height: '2px',
                    background: 'white',
                    transform: 'rotate(-45deg)',
                    opacity: 0.9,
                    boxShadow: '0 0 2px rgba(0,0,0,0.1)'
                }} />
                {/* Line 3 (Bottom Left) */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '-10%',
                    width: '140%',
                    height: '2px',
                    background: 'white',
                    transform: 'rotate(-45deg)',
                    opacity: 0.9,
                    boxShadow: '0 0 2px rgba(0,0,0,0.1)'
                }} />
                {/* Line 4 */}
                <div style={{
                    position: 'absolute',
                    top: '80%',
                    left: '20%',
                    width: '140%',
                    height: '2px',
                    background: 'white',
                    transform: 'rotate(-45deg)',
                    opacity: 0.9,
                    boxShadow: '0 0 2px rgba(0,0,0,0.1)'
                }} />
            </div>

            {/* Text KD - using strict geometrical font mimicking the image */}
            <div style={{
                color: 'white',
                fontSize: size * 0.6,
                fontWeight: 900,
                fontFamily: 'Arial, Helvetica, sans-serif', // Basic bold sans-serif works well for this blocky look
                lineHeight: 1,
                zIndex: 10,
                display: 'flex',
                gap: size * 0.05,
                textShadow: '0 1px 2px rgba(0,0,0,0.2)',
                transform: 'translateY(1px)' // Optical alignment
            }}>
                <span>K</span>
                <span>D</span>
            </div>
        </div>
    );
}
