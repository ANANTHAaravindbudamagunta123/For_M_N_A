import React from 'react';

const reasons = [
    {
        emoji: "🌟",
        title: "Your Smile",
        desc: "It lights up my world. I never want to be the reason it fades."
    },
    {
        emoji: "🗣️",
        title: "Our Conversations",
        desc: "I miss talking to you. You understand me like no one else."
    },
    {
        emoji: "❤️",
        title: "Your Kindness",
        desc: "You have the biggest heart. I hope you can find it in there to forgive me."
    },
    {
        emoji: "🤝",
        title: "Our Bond",
        desc: "Our friendship is precious. I'm not ready to let it go."
    }
];

const Reasons = () => {
    return (
        <section style={{ padding: '2rem 1rem', maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>Why You Matter</h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '2rem'
            }}>
                {reasons.map((reason, index) => (
                    <div key={index} className="glass-card" style={{
                        animation: `fadeIn 0.5s ease-out ${index * 0.2}s forwards`,
                        opacity: 0,
                        transform: 'translateY(20px)'
                    }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{reason.emoji}</div>
                        <h3 style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }}>{reason.title}</h3>
                        <p>{reason.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Reasons;
