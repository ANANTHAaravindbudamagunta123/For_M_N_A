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

            <div className="glass-card fade-in" style={{ padding: '3rem', maxWidth: '600px' }}>
                <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Thank You! ❤️</h1>
                <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
                    It means the world to me. I promise to cherish our friendship and never let you down again.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <a // You can replace with actual handling/number if user provides
                        href="tel:+919876543210" // Placeholder
                        style={{
                            textDecoration: 'none',
                            padding: '1rem 2rem',
                            backgroundColor: 'var(--color-success)',
                            color: 'white',
                            borderRadius: '30px',
                            fontSize: '1.2rem'
                        }}
                    >
                        Call Me 📞
                    </a>
                    <a
                        href="https://wa.me/" // Placeholder
                        style={{
                            textDecoration: 'none',
                            padding: '1rem 2rem',
                            backgroundColor: '#25D366',
                            color: 'white',
                            borderRadius: '30px',
                            fontSize: '1.2rem'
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
