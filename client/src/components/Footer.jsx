import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer style={{
            background: 'var(--bg-secondary)',
            borderTop: '1px solid var(--border)',
            padding: '48px 0 24px',
            marginTop: 'auto'
        }}>
            <div className="container">
                <div style={{display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gap:40, marginBottom:40}}>
                    {/* Brand */}
                    <div>
                        <div style={{fontSize:'1.2rem', fontWeight:800, color:'var(--text-primary)', marginBottom:12, letterSpacing:'-0.02em'}}>
                            Ad<span style={{color:'var(--text-muted)', fontWeight:400}}>Fusion</span>
                        </div>
                        <p style={{color:'var(--text-muted)', fontSize:14, lineHeight:1.7, maxWidth:280}}>
                            Connecting clients with skilled marketers to turn ideas into impactful campaigns.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <p style={{fontSize:12, fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-muted)', marginBottom:16}}>Navigation</p>
                        <div style={{display:'flex', flexDirection:'column', gap:10}}>
                            {[['/', 'Home'], ['/projects', 'Projects'], ['/about-us', 'About Us'], ['/contact-us', 'Contact']].map(([to, label]) => (
                                <Link key={to} to={to} style={{fontSize:14, color:'var(--text-secondary)', transition:'color var(--transition-fast)'}}>
                                    {label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Account */}
                    <div>
                        <p style={{fontSize:12, fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-muted)', marginBottom:16}}>Account</p>
                        <div style={{display:'flex', flexDirection:'column', gap:10}}>
                            {[['/login', 'Login'], ['/register', 'Register as Client'], ['/register', 'Register as Marketer']].map(([to, label]) => (
                                <Link key={label} to={to} style={{fontSize:14, color:'var(--text-secondary)', transition:'color var(--transition-fast)'}}>
                                    {label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{borderTop:'1px solid var(--border)', paddingTop:24, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12}}>
                    <p style={{fontSize:13, color:'var(--text-muted)'}}>© {year} AdFusion. All rights reserved.</p>
                    <p style={{fontSize:13, color:'var(--text-muted)'}}>Built for marketers & clients alike.</p>
                </div>
            </div>

            <style>{`
                footer a:hover { color: var(--text-primary) !important; }
                @media(max-width: 720px) {
                    footer > div > div:first-child { grid-template-columns: 1fr; }
                }
            `}</style>
        </footer>
    );
};

export default Footer;