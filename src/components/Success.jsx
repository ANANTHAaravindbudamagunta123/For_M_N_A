import React from 'react';
import Confetti from 'react-confetti';
// Removed unused import

const Success = () => {
    // Simple window size hook logic inline to avoid extra dependency installation steps for now
    const [width, setWidth] = React.useState(window.innerWidth);
    const [height, setHeight] = React.useState(window.innerHeight);

    React.useEffect(() => {
        const handleResize = () => {
            setWidth(window.innerWidth);
            setHeight(window.innerHeight);
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#fff0f5'
        }}>
            <Confetti width={width} height={height} numberOfPieces={200} gravity={0.3} />

            <div className="glass-card fade-in glass-card-padding" style={{ maxWidth: '600px', width: '90%' }}>
                <h1 className="hero-title" style={{ color: 'var(--color-primary)' }}>Thank You! ❤️</h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '2rem', lineHeight: '1.6' }}>
                    It means the world to me. I promise to cherish our friendship and never let you down again.
                </p>

                <div className="btn-container">
                    <a
                        href="tel:+918187840836"
                        className="action-btn"
                        style={{
                            backgroundColor: 'var(--color-success)',
                        }}
                    >
                        Call Me 📞
                    </a>
                    <a
                        href="https://wa.me/918187840836"
                        className="action-btn"
                        style={{
                            backgroundColor: '#25D366',
                        }}
                    >
                        WhatsApp Me 💬
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Success;
