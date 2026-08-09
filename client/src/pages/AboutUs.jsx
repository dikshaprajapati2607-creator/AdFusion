import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const TEAM = [
    { name: 'Arjun Shah', role: 'CEO & Founder', emoji: '👨‍💼' },
    { name: 'Priya Mehta', role: 'Head of Product', emoji: '👩‍💻' },
    { name: 'Rajan Patel', role: 'Lead Engineer', emoji: '👨‍🔧' },
    { name: 'Sneha Kapoor', role: 'Marketing Director', emoji: '📣' },
];

const STATS = [
    { val: '500+', label: 'Projects Posted' },
    { val: '39M+', label: 'Happy Clients' },
    { val: '120M+', label: 'Campaigns Completed' },
    { val: '4.9★', label: 'Avg. Rating' },
];

const VALUES = [
    { icon: '🤝', title: 'Trust', desc: 'We build every feature around transparency and integrity.' },
    { icon: '⚡', title: 'Speed', desc: 'Fast matching, fast results — time is money.' },
    { icon: '🎯', title: 'Precision', desc: 'Connect the right client with the right marketer, every time.' },
    { icon: '🌱', title: 'Growth', desc: 'We help both clients and marketers grow their businesses.' },
];

const AboutUs = () => (
    <>
        <style>{`
            .about-hero {
                background: var(--bg-secondary);
                border-bottom: 1px solid var(--border);
                padding: 100px 0 64px;
                text-align: center;
            }
            .about-hero h1 {
                font-size: clamp(2.5rem, 5vw, 4rem);
                font-weight: 900;
                letter-spacing: -0.04em;
                max-width: 640px;
                margin: 0 auto 20px;
                line-height: 1.1;
            }
            .about-hero p {
                font-size: 17px;
                color: var(--text-secondary);
                max-width: 480px;
                margin: 0 auto;
                line-height: 1.7;
            }
            .about-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
            .about-stat { background: var(--surface-1); padding: 28px 24px; text-align: center; }
            .about-stat-val { font-size: 32px; font-weight: 900; letter-spacing: -0.03em; }
            .about-stat-label { font-size: 13px; color: var(--text-muted); margin-top: 6px; }
            .value-card { background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 24px; transition: all var(--transition-base); }
            .value-card:hover { border-color: var(--border-light); transform: translateY(-3px); box-shadow: var(--shadow-md); }
            .team-card { background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 32px 24px; text-align: center; transition: all var(--transition-base); }
            .team-card:hover { border-color: var(--border-light); transform: translateY(-3px); }
            .team-emoji { font-size: 48px; margin-bottom: 16px; display: block; }
            @media(max-width:760px) { .about-stats { grid-template-columns: repeat(2, 1fr); } }
        `}</style>
        <Navbar />
        <div className="page-wrapper">
            {/* Hero */}
            <div className="about-hero">
                <div className="container">
                    <p className="section-label" style={{marginBottom:16}}>Who We Are</p>
                    <h1>Marketing, <span style={{color:'var(--text-muted)'}}>redefined</span>.</h1>
                    <p>AdFusion connects ambitious businesses with skilled marketers to create impactful campaigns that drive real results.</p>
                </div>
            </div>

            {/* Stats */}
            <section className="section-sm" style={{background:'var(--bg-primary)', borderBottom:'1px solid var(--border)'}}>
                <div className="container">
                    <div className="about-stats">
                        {STATS.map(s => (
                            <div key={s.label} className="about-stat">
                                <div className="about-stat-val">{s.val}</div>
                                <div className="about-stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="section" style={{background:'var(--bg-secondary)', borderBottom:'1px solid var(--border)'}}>
                <div className="container">
                    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:48, alignItems:'center'}}>
                        <div>
                            <p className="section-label">Our Mission</p>
                            <h2 className="section-title" style={{marginBottom:16}}>Building bridges between talent and opportunity</h2>
                            <p className="section-desc">
                                We believe every business deserves access to world-class marketing talent. AdFusion makes it simple for clients to post their projects and instantly connect with verified, skilled marketers who can bring their vision to life.
                            </p>
                            <br />
                            <p className="section-desc">
                                Whether you're a startup looking for your first campaign or an enterprise scaling to new markets, AdFusion has the tools and talent to help you succeed.
                            </p>
                        </div>
                        <div style={{background:'var(--surface-1)', border:'1px solid var(--border)', borderRadius:'var(--radius-xl)', padding:32, display:'flex', flexDirection:'column', gap:16}}>
                            {['Post a project in minutes', 'Get proposals from top marketers', 'Review, approve & collaborate', 'Track progress in real-time'].map((step, i) => (
                                <div key={step} style={{display:'flex', alignItems:'center', gap:16, padding:'14px 16px', background:'var(--surface-2)', borderRadius:'var(--radius-md)'}}>
                                    <span style={{width:28, height:28, background:'var(--surface-3)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, flexShrink:0}}>{i+1}</span>
                                    <span style={{fontSize:15, fontWeight:500}}>{step}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section" style={{borderBottom:'1px solid var(--border)'}}>
                <div className="container">
                    <div style={{marginBottom:40, textAlign:'center'}}>
                        <p className="section-label">What Drives Us</p>
                        <h2 className="section-title">Our core values</h2>
                    </div>
                    <div className="grid grid-4">
                        {VALUES.map((v, i) => (
                            <div key={v.title} className="value-card" style={{animationDelay:`${i * 0.08}s`, animation:'fadeInUp 0.4s ease both'}}>
                                <div style={{fontSize:32, marginBottom:16}}>{v.icon}</div>
                                <h3 style={{fontWeight:700, fontSize:16, marginBottom:8}}>{v.title}</h3>
                                <p style={{fontSize:14, color:'var(--text-muted)', lineHeight:1.6}}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section" style={{background:'var(--bg-secondary)', borderBottom:'1px solid var(--border)'}}>
                <div className="container">
                    <div style={{marginBottom:40, textAlign:'center'}}>
                        <p className="section-label">The People</p>
                        <h2 className="section-title">Meet the team</h2>
                    </div>
                    <div className="grid grid-4">
                        {TEAM.map((m, i) => (
                            <div key={m.name} className="team-card" style={{animationDelay:`${i * 0.08}s`, animation:'fadeInUp 0.4s ease both'}}>
                                <span className="team-emoji">{m.emoji}</span>
                                <h3 style={{fontWeight:700, fontSize:16, marginBottom:4}}>{m.name}</h3>
                                <p style={{fontSize:13, color:'var(--text-muted)'}}>{m.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section">
                <div className="container" style={{textAlign:'center'}}>
                    <h2 style={{fontSize:'clamp(1.8rem, 3vw, 2.5rem)', fontWeight:800, letterSpacing:'-0.03em', marginBottom:16}}>Ready to get started?</h2>
                    <p style={{color:'var(--text-muted)', fontSize:16, marginBottom:32}}>Join thousands of businesses growing with AdFusion.</p>
                    <div style={{display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap'}}>
                        <Link to="/register" className="btn btn-primary btn-lg">Get Started Free</Link>
                        <Link to="/projects" className="btn btn-ghost btn-lg">Browse Projects</Link>
                    </div>
                </div>
            </section>
        </div>
        <Footer />
    </>
);

export default AboutUs;