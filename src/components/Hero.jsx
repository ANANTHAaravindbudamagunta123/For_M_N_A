import React, { useEffect, useState } from 'react';

const Hero = () => {
    return (
        <section className="section-padding">
            <h1 className="fade-in hero-title">
                I'm So Sorry, Manasa
            </h1>

            <div className="glass-card fade-in" style={{ animationDelay: '0.5s', textAlign: 'left', lineHeight: '1.8', fontSize: '1.2rem' }}>
                <p style={{ marginBottom: '1.5rem' }}>
                    Manasa,
                </p>
                <p style={{ marginBottom: '1.5rem' }}>
                    I know I messed up. The last thing I ever wanted to do was to make things awkward or hurt you. My feelings for you came from a place of genuine admiration and care, but I realize now that I might have overstepped or rushed things.
                </p>
                <p style={{ marginBottom: '1.5rem' }}>
                    First and foremost, I value <i>us</i>. I value our talks, our friendship, and the bond we share. Loosing that—loosing you—is my biggest fear.
                </p>
                <p>
                    Please, take your time. But please don't shut me out. I promise to respect your boundaries and your space. I just want my friend back. I just want <i>you</i> back.
                </p>
            </div>
        </section>
    );
};

export default Hero;
