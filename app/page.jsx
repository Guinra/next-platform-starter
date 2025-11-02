'use client';

export default function Page() {
    const builds = [
        {
            name: "Redemption Guin Build™️",
            subtitle: "Comeback Dominator",
            items: ["Arcane Boots", "Concentrated Energy", "Starlium Scythe", "Holy Crystal", "Queen's Wings", "Divine Glaive"],
            emblem: "Mage (Thrill + Weapon Master + Impure Rage)",
            spell: "Flicker",
            description: "Perfect for comebacks, clutch moments, and mid/late game dominance. Has burst, sustain, and brutal scaling.",
            icon: "🩸"
        },
        {
            name: "SAK+QW Sustain Core",
            subtitle: "Ultimate Lifesteal",
            items: ["Concentrated Energy", "Starlium Scythe", "Holy Crystal", "Queen's Wings", "Divine Glaive", "Blood Wings"],
            emblem: "Mage Sustain (Agility + Observation + Impure Rage)",
            spell: "Flicker",
            description: "Ultimate lifesteal + burst setup. You can 1v4 with pure sustain and damage.",
            icon: "⚔️"
        },
        {
            name: "Hybrid Utility Guin",
            subtitle: "Balanced Power",
            items: ["Arcane Boots", "Starlium Scythe", "Holy Crystal", "Winter Crown", "Oracle", "Divine Glaive"],
            emblem: "Mage (Thrill + Weapon Master + Impure Rage)",
            spell: "Flicker",
            description: "Balanced build for EXP Guinevere. Combines burst, sustain, and utility slow.",
            icon: "💎"
        },
        {
            name: "Tank Carry Guin",
            subtitle: "Immortal Sustain",
            items: ["Arcane Boots", "Cursed Helmet", "Guardian Helmet", "Thunder Belt", "Holy Crystal", "Oracle"],
            emblem: "Mage (Flow + Tenacity + Impure Rage)",
            spell: "Flicker",
            description: "For extremely long games and survival against heavy CC/tank compositions. Massive HP regen + burst.",
            icon: "🛡️"
        },
        {
            name: "Dark System Burst Hybrid",
            subtitle: "Fighter/Mage Fusion",
            items: ["Arcane Boots", "Starlium Scythe", "Blade of Despair", "Holy Crystal", "Ice Queen Wand", "Genius Wand"],
            emblem: "Mage (Thrill + Weapon Master + Impure Rage)",
            spell: "Flicker",
            description: "Hybrid between fighter and mage damage. Brutal combo with 100% scaling on basic attack.",
            icon: "⚡"
        }
    ];

    return (
        <div className="min-h-screen">
            <div className="hero-section">
                <div className="hero-glow"></div>
                <h1 className="hero-title">
                    <span className="title-main">Anty Dark System</span>
                    <span className="title-subtitle">Guinevere Builds Hub</span>
                </h1>
                <p className="hero-badge">
                    #1 Guinevere Main in Slovakia
                </p>
                <div className="season-badge">Season 38</div>
            </div>

            <div className="builds-container">
                <h2 className="builds-heading">
                    <span className="gradient-text">Top 5 Builds</span>
                </h2>
                
                <div className="builds-grid">
                    {builds.map((build, index) => (
                        <div key={index} className="build-card">
                            <div className="build-card-header">
                                <span className="build-icon">{build.icon}</span>
                                <div className="build-number">#{index + 1}</div>
                            </div>
                            <h3 className="build-name">{build.name}</h3>
                            <p className="build-subtitle">{build.subtitle}</p>
                            
                            <div className="build-section">
                                <h4 className="section-label">Items</h4>
                                <div className="items-grid">
                                    {build.items.map((item, i) => (
                                        <div key={i} className="item-box">
                                            <span className="item-number">{i + 1}</span>
                                            <span className="item-name">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="build-section">
                                <h4 className="section-label">Setup</h4>
                                <div className="setup-info">
                                    <div className="info-row">
                                        <span className="info-label">Spell:</span>
                                        <span className="info-value">{build.spell}</span>
                                    </div>
                                    <div className="info-row">
                                        <span className="info-label">Emblem:</span>
                                        <span className="info-value">{build.emblem}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="build-description">
                                <p>{build.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="footer-section">
                <div className="footer-content">
                    <p className="footer-text">Follow me on YouTube:</p>
                    <a 
                        href="https://youtube.com/@Guinra" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="youtube-link"
                    >
                        <span className="yt-icon">▶</span>
                        Guinra
                    </a>
                </div>
            </div>

            <style jsx>{`
                .hero-section {
                    position: relative;
                    text-align: center;
                    padding: 4rem 1rem 3rem;
                    margin-bottom: 3rem;
                    overflow: hidden;
                }

                .hero-glow {
                    position: absolute;
                    top: -50%;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 600px;
                    height: 600px;
                    background: radial-gradient(circle, rgba(147, 51, 234, 0.3) 0%, transparent 70%);
                    pointer-events: none;
                    animation: pulse 4s ease-in-out infinite;
                }

                @keyframes pulse {
                    0%, 100% { opacity: 0.6; transform: translateX(-50%) scale(1); }
                    50% { opacity: 0.8; transform: translateX(-50%) scale(1.1); }
                }

                .hero-title {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                    margin-bottom: 1.5rem;
                    position: relative;
                    z-index: 1;
                }

                .title-main {
                    font-size: 3rem;
                    font-weight: 900;
                    background: linear-gradient(135deg, #fbbf24 0%, #a855f7 50%, #fbbf24 100%);
                    background-size: 200% auto;
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: shimmer 3s linear infinite;
                    text-shadow: 0 0 40px rgba(168, 85, 247, 0.5);
                    letter-spacing: -0.02em;
                }

                .title-subtitle {
                    font-size: 1.5rem;
                    font-weight: 600;
                    color: #d8b4fe;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                }

                @keyframes shimmer {
                    to { background-position: 200% center; }
                }

                .hero-badge {
                    font-size: 1.25rem;
                    font-weight: 600;
                    color: #fbbf24;
                    margin-bottom: 1rem;
                    position: relative;
                    z-index: 1;
                }

                .season-badge {
                    display: inline-block;
                    padding: 0.5rem 1.5rem;
                    background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
                    border: 2px solid #fbbf24;
                    border-radius: 50px;
                    font-weight: 700;
                    font-size: 0.875rem;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    box-shadow: 0 0 20px rgba(168, 85, 247, 0.5);
                    position: relative;
                    z-index: 1;
                }

                .builds-container {
                    padding: 0 1rem 2rem;
                }

                .builds-heading {
                    text-align: center;
                    font-size: 2.5rem;
                    font-weight: 900;
                    margin-bottom: 3rem;
                }

                .gradient-text {
                    background: linear-gradient(135deg, #a855f7 0%, #fbbf24 100%);
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .builds-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                    gap: 2rem;
                    max-width: 1400px;
                    margin: 0 auto;
                }

                .build-card {
                    background: linear-gradient(135deg, rgba(30, 27, 75, 0.9) 0%, rgba(15, 13, 35, 0.95) 100%);
                    border: 2px solid rgba(168, 85, 247, 0.3);
                    border-radius: 1rem;
                    padding: 1.5rem;
                    position: relative;
                    overflow: hidden;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                }

                .build-card:hover {
                    border-color: rgba(251, 191, 36, 0.6);
                    transform: translateY(-5px);
                    box-shadow: 0 10px 40px rgba(168, 85, 247, 0.4);
                }

                .build-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 4px;
                    background: linear-gradient(90deg, #7c3aed 0%, #fbbf24 50%, #7c3aed 100%);
                    background-size: 200% auto;
                    animation: shimmer 3s linear infinite;
                }

                .build-card-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1rem;
                }

                .build-icon {
                    font-size: 2rem;
                }

                .build-number {
                    font-size: 0.875rem;
                    font-weight: 700;
                    color: #fbbf24;
                    background: rgba(251, 191, 36, 0.1);
                    padding: 0.25rem 0.75rem;
                    border-radius: 50px;
                    border: 1px solid rgba(251, 191, 36, 0.3);
                }

                .build-name {
                    font-size: 1.5rem;
                    font-weight: 800;
                    color: #fbbf24;
                    margin-bottom: 0.25rem;
                }

                .build-subtitle {
                    font-size: 0.875rem;
                    color: #c084fc;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    margin-bottom: 1.5rem;
                    font-weight: 600;
                }

                .build-section {
                    margin-bottom: 1.5rem;
                }

                .section-label {
                    font-size: 0.75rem;
                    font-weight: 700;
                    color: #a855f7;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    margin-bottom: 0.75rem;
                }

                .items-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 0.5rem;
                }

                .item-box {
                    background: rgba(0, 0, 0, 0.4);
                    border: 1px solid rgba(168, 85, 247, 0.3);
                    border-radius: 0.5rem;
                    padding: 0.75rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.2s ease;
                }

                .item-box:hover {
                    border-color: rgba(251, 191, 36, 0.5);
                    background: rgba(168, 85, 247, 0.1);
                }

                .item-number {
                    font-size: 0.75rem;
                    font-weight: 700;
                    color: #fbbf24;
                    background: rgba(251, 191, 36, 0.2);
                    width: 1.5rem;
                    height: 1.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    flex-shrink: 0;
                }

                .item-name {
                    font-size: 0.75rem;
                    color: #e9d5ff;
                    font-weight: 500;
                    line-height: 1.2;
                }

                .setup-info {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .info-row {
                    background: rgba(0, 0, 0, 0.4);
                    border: 1px solid rgba(168, 85, 247, 0.2);
                    border-radius: 0.5rem;
                    padding: 0.75rem;
                    display: flex;
                    gap: 0.5rem;
                }

                .info-label {
                    font-size: 0.75rem;
                    font-weight: 700;
                    color: #c084fc;
                    flex-shrink: 0;
                }

                .info-value {
                    font-size: 0.75rem;
                    color: #e9d5ff;
                    font-weight: 500;
                }

                .build-description {
                    background: rgba(168, 85, 247, 0.1);
                    border-left: 3px solid #a855f7;
                    padding: 1rem;
                    border-radius: 0.5rem;
                    font-size: 0.875rem;
                    line-height: 1.6;
                    color: #e9d5ff;
                }

                .footer-section {
                    margin-top: 4rem;
                    padding: 3rem 1rem;
                    border-top: 2px solid rgba(168, 85, 247, 0.3);
                    text-align: center;
                }

                .footer-content {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1rem;
                }

                .footer-text {
                    font-size: 1.125rem;
                    color: #c084fc;
                    font-weight: 600;
                }

                .youtube-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.75rem;
                    padding: 1rem 2rem;
                    background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
                    border-radius: 50px;
                    font-size: 1.5rem;
                    font-weight: 800;
                    color: white;
                    text-decoration: none;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 20px rgba(220, 38, 38, 0.4);
                }

                .youtube-link:hover {
                    transform: scale(1.05);
                    box-shadow: 0 6px 30px rgba(220, 38, 38, 0.6);
                }

                .yt-icon {
                    font-size: 1.5rem;
                }

                @media (max-width: 640px) {
                    .title-main {
                        font-size: 2rem;
                    }
                    
                    .title-subtitle {
                        font-size: 1.125rem;
                    }
                    
                    .builds-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    );
}
