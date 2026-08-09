import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CONTACT_INFO = [
    { icon: '📍', label: 'Address', value: 'Surat, Gujarat, India' },
    { icon: '📧', label: 'Email', value: 'hello@adfusion.in' },
    { icon: '📱', label: 'Phone', value: '+91 98765 43210' },
    { icon: '🕐', label: 'Support Hours', value: 'Mon–Sat, 9am–6pm IST' },
];

const ContactUs = () => {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Placeholder – no API for contact form in existing codebase
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setForm({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <>
            <style>{`
                .contact-hero {
                    background: var(--bg-secondary);
                    border-bottom: 1px solid var(--border);
                    padding: 100px 0 60px;
                    text-align: center;
                }
                .contact-layout {
                    display: grid;
                    grid-template-columns: 360px 1fr;
                    gap: 32px;
                    align-items: start;
                }
                .contact-info-card {
                    background: var(--surface-1); border: 1px solid var(--border);
                    border-radius: var(--radius-lg); padding: 28px; display: flex;
                    align-items: flex-start; gap: 18px;
                    transition: all var(--transition-fast);
                }
                .contact-info-card:hover { border-color: var(--border-light); transform: translateY(-2px); }
                .ci-icon { font-size: 28px; flex-shrink: 0; }
                .ci-label { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); margin-bottom: 4px; }
                .ci-value { font-size: 15px; font-weight: 600; color: var(--text-primary); }

                .cf-input {
                    width: 100%; background: var(--surface-2); border: 1px solid var(--border);
                    border-radius: var(--radius-md); color: var(--text-primary); font-size: 14px;
                    padding: 11px 14px;
                    transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
                    outline: none;
                }
                .cf-input::placeholder { color: var(--text-muted); }
                .cf-input:focus { border-color: rgba(255,255,255,0.3); box-shadow: 0 0 0 3px rgba(255,255,255,0.05); }
                .cf-label { font-size: 13px; font-weight: 500; color: var(--text-secondary); display: block; margin-bottom: 6px; }
                .success-toast {
                    position: fixed; top: 24px; right: 24px; z-index: 9999;
                    background: var(--surface-1); border: 1px solid rgba(74,222,128,0.4);
                    border-radius: var(--radius-md); padding: 14px 20px;
                    color: var(--success); font-size: 14px; font-weight: 500;
                    display: flex; align-items: center; gap: 10px;
                    animation: slideRight 0.3s ease;
                }
                @media(max-width:860px) { .contact-layout { grid-template-columns: 1fr; } }
            `}</style>

            {sent && (
                <div className="success-toast">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    Message sent! We'll be in touch soon.
                </div>
            )}

            <Navbar />
            <div className="page-wrapper">
                {/* Hero */}
                <div className="contact-hero">
                    <div className="container">
                        <p className="section-label" style={{marginBottom:16}}>Get in Touch</p>
                        <h1 style={{fontSize:'clamp(2rem, 4vw, 3.5rem)', fontWeight:900, letterSpacing:'-0.04em', marginBottom:16}}>We'd love to hear from you.</h1>
                        <p style={{color:'var(--text-secondary)', fontSize:16, maxWidth:460, margin:'0 auto'}}>
                            Have a question, feedback, or want to learn more about AdFusion? Send us a message.
                        </p>
                    </div>
                </div>

                {/* Contact layout */}
                <section className="section">
                    <div className="container">
                        <div className="contact-layout">
                            {/* Info cards */}
                            <div style={{display:'flex', flexDirection:'column', gap:16}}>
                                {CONTACT_INFO.map(c => (
                                    <div key={c.label} className="contact-info-card">
                                        <span className="ci-icon">{c.icon}</span>
                                        <div>
                                            <div className="ci-label">{c.label}</div>
                                            <div className="ci-value">{c.value}</div>
                                        </div>
                                    </div>
                                ))}
                                <div style={{background:'var(--surface-1)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', padding:24, marginTop:4}}>
                                    <h3 style={{fontWeight:700, fontSize:15, marginBottom:12}}>Follow Us</h3>
                                    <div style={{display:'flex', gap:12}}>
                                        {['Twitter', 'LinkedIn', 'Instagram'].map(s => (
                                            <span key={s} style={{padding:'6px 12px', background:'var(--surface-2)', border:'1px solid var(--border)', borderRadius:'var(--radius-sm)', fontSize:13, color:'var(--text-secondary)', cursor:'pointer', transition:'all var(--transition-fast)'}}>
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Contact form */}
                            <div style={{background:'var(--surface-1)', border:'1px solid var(--border)', borderRadius:'var(--radius-xl)', padding:36}}>
                                <h2 style={{fontWeight:700, fontSize:20, marginBottom:24}}>Send a Message</h2>
                                <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:20}}>
                                    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
                                        <div>
                                            <label className="cf-label">Your Name <span style={{color:'var(--danger)'}}>*</span></label>
                                            <input name="name" type="text" className="cf-input" value={form.name} onChange={handleChange} placeholder="John Doe" required />
                                        </div>
                                        <div>
                                            <label className="cf-label">Email <span style={{color:'var(--danger)'}}>*</span></label>
                                            <input name="email" type="email" className="cf-input" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="cf-label">Subject <span style={{color:'var(--danger)'}}>*</span></label>
                                        <input name="subject" type="text" className="cf-input" value={form.subject} onChange={handleChange} placeholder="How can we help?" required />
                                    </div>
                                    <div>
                                        <label className="cf-label">Message <span style={{color:'var(--danger)'}}>*</span></label>
                                        <textarea name="message" className="cf-input" rows="6" value={form.message} onChange={handleChange} placeholder="Tell us more about your question or feedback..." required style={{resize:'vertical'}} />
                                    </div>
                                    <button type="submit" className="btn btn-primary" style={{padding:14, fontSize:15, fontWeight:700}}>
                                        Send Message
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
};

export default ContactUs;