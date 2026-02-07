import React, { useState } from 'react';

const Forgiveness = ({ onForgive }) => {
    const [noBtnPosition, setNoBtnPosition] = useState({ top: '0', left: '0', position: 'static' });
    const [hoverCount, setHoverCount] = useState(0);

    const moveButton = () => {
        const x = Math.random() * (window.innerWidth - 100);
        const y = Math.random() * (window.innerHeight - 50);

        setNoBtnPosition({
            position: 'fixed',
            top: `${y}px`,
            left: `${x}px`,
            transition: 'all 0.2s ease' // Make it jumpy/fast
        });
        setHoverCount(prev => prev + 1);
    };

    const phrases = [
        "No",
        "Are you sure?",
        "Really sure?",
        "Think again!",
        "Last chance!",
        "Surely not?",
        "You might regret this!",
        "Give it another thought!",
        "Are you absolutely certain?",
        "This could be a mistake!",
        "Have a heart!",
        "Don't be so cold!",
        "Change of heart?",
        "Wouldn't you reconsider?",
        "Is that your final answer?",
        "You're breaking my heart ;(",
    ];

    const getNoButtonText = () => {
        return phrases[Math.min(hoverCount, phrases.length - 1)];
    };

    return (
        <section className="section-padding" style={{ minHeight: '50vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>Will you forgive me?</h2>

            <div className="btn-container">
                <button
                    onClick={onForgive}
                    className="heart-anim action-btn"
                    style={{
                        backgroundColor: 'var(--color-primary)',
                        zIndex: 10
                    }}
                >
                    Yes, I forgive you ❤️
                </button>

                <button
                    onMouseEnter={moveButton}
                    onClick={moveButton} // In case of touch devices
                    className="action-btn"
                    style={{
                        ...noBtnPosition,
                        backgroundColor: '#e0e0e0',
                        color: '#666',
                        zIndex: 100 // Ensure it stays on top when moving
                    }}
                >
                    {getNoButtonText()}
                </button>
            </div>

            {hoverCount > 0 && (
                <p style={{ marginTop: '2rem', opacity: 0.7, fontStyle: 'italic' }}>
                    (It's really hard to say no, isn't it?)
                </p>
            )}
        </section>
    );
};

export default Forgiveness;
