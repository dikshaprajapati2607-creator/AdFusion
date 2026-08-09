import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import categories1 from '../assets/img/categories/1.svg';
import categories2 from '../assets/img/categories/2.svg';
import categories3 from '../assets/img/categories/3.svg';
import categories4 from '../assets/img/categories/4.svg';
import categories5 from '../assets/img/categories/5.svg';
import categories6 from '../assets/img/categories/6.svg';

const CATEGORY_ICONS = [categories1, categories2, categories3, categories4, categories5, categories6];

const Home = () => {
    const navigate = useNavigate();
    const uid = localStorage.getItem('uid');
    const role = localStorage.getItem('role');
    const [projects, setProjects] = useState([]);
    const [savedProjects, setSavedProjects] = useState([]);
    const [subcategory, setSubCategory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://localhost:4000/subcategory').then(res => setSubCategory(res.data)).catch(console.log);
    }, []);

    const toggleSave = async (projectId) => {
        const res = await axios.post('http://localhost:3000/toggleSave', { marketerId: uid, projectId });
        if (res.data.saved) setSavedProjects(prev => [...prev, { _id: projectId }]);
        else setSavedProjects(prev => prev.filter(p => p._id !== projectId));
    };

    const toggleLike = async (projectId) => {
        const res = await axios.post('http://localhost:3000/toggleLike', { userId: uid, projectId });
        setProjects(prev => prev.map(p => {
            if (p._id !== projectId) return p;
            let updatedLikes = [...(p.likes || [])];
            if (res.data.liked) updatedLikes.push(uid);
            else updatedLikes = updatedLikes.filter(id => id !== uid);
            return { ...p, likes: updatedLikes };
        }));
    };

    useEffect(() => { if (uid == null) navigate('/login'); });

    useEffect(() => {
        axios.get('http://localhost:3000/getAllProjects')
            .then(res => { if (res.data.status === 200) setProjects(res.data.data); })
            .catch(console.log)
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        const fetchSaved = async () => {
            const res = await axios.get(`http://localhost:3000/getSavedProjects/${uid}`);
            setSavedProjects(res.data.data);
        };
        fetchSaved();
    }, []);

    const stats = [
        { val: '500+', label: 'Projects Posted' },
        { val: '39M+', label: 'Happy Clients' },
        { val: '4.9★', label: 'Avg. Rating' },
        { val: '120M+', label: 'Campaigns Done' },
    ];

    return (
        <>
            <style>{`
                /* ─ Hero ─ */
                .hero {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    background: var(--bg-primary);
                    position: relative;
                    overflow: hidden;
                    padding: 120px 0 80px;
                }
                .hero::before {
                    content: '';
                    position: absolute; top: -20%; left: 50%; transform: translateX(-50%);
                    width: 900px; height: 600px;
                    background: radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 70%);
                    pointer-events: none;
                }
                .hero-title {
                    font-size: clamp(2.5rem, 6vw, 4.5rem);
                    font-weight: 900;
                    line-height: 1.08;
                    letter-spacing: -0.04em;
                    color: var(--text-primary);
                    margin-bottom: 20px;
                }
                .hero-title-muted { color: var(--text-muted); }
                .hero-desc { font-size: 17px; color: var(--text-secondary); line-height: 1.7; max-width: 480px; margin-bottom: 36px; }
                .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 56px; }
                .hero-stats { display: flex; gap: 32px; flex-wrap: wrap; border-top: 1px solid var(--border); padding-top: 32px; }
                .hero-stat-val { font-size: 26px; font-weight: 800; color: var(--text-primary); line-height: 1; }
                .hero-stat-label { font-size: 13px; color: var(--text-muted); margin-top: 4px; }
                .hero-right {
                    background: var(--surface-1);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-xl);
                    padding: 24px;
                    animation: fadeInUp 0.6s 0.2s both;
                }
                .hero-right-title { font-size: 13px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 16px; }
                .hero-preview-list { display: flex; flex-direction: column; gap: 12px; }
                .hero-preview-item {
                    display: flex; align-items: center; gap: 12px;
                    padding: 12px; border-radius: var(--radius-md);
                    background: var(--surface-2); border: 1px solid var(--border);
                    transition: border-color var(--transition-fast);
                }
                .hero-preview-item:hover { border-color: var(--border-light); }
                .preview-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--success); flex-shrink: 0; }
                .preview-title { font-size: 14px; font-weight: 500; color: var(--text-primary); flex: 1; truncate: true; }
                .preview-budget { font-size: 13px; color: var(--text-secondary); font-weight: 600; }

                /* ─ Categories ─ */
                .cat-card {
                    background: var(--surface-1); border: 1px solid var(--border);
                    border-radius: var(--radius-lg); padding: 24px 20px; text-align: center;
                    transition: all var(--transition-base); cursor: default;
                    animation: fadeInUp 0.4s ease both;
                }
                .cat-card:hover { background: var(--surface-2); border-color: var(--border-light); transform: translateY(-4px); box-shadow: var(--shadow-md); }
                .cat-icon { width: 48px; height: 48px; margin: 0 auto 16px; opacity: 0.8; }
                .cat-name { font-size: 14px; font-weight: 600; color: var(--text-primary); margin-bottom: 4px; }
                .cat-parent { font-size: 12px; color: var(--text-muted); }

                /* ─ Project Card ─ */
                .proj-card {
                    background: var(--surface-1); border: 1px solid var(--border);
                    border-radius: var(--radius-lg); overflow: hidden;
                    transition: all var(--transition-base);
                    display: flex; flex-direction: column;
                    animation: fadeInUp 0.4s ease both;
                }
                .proj-card:hover { border-color: var(--border-light); transform: translateY(-4px); box-shadow: var(--shadow-md); }
                .proj-img { width: 100%; height: 180px; object-fit: cover; }
                .proj-img-placeholder { width: 100%; height: 180px; background: var(--surface-2); display: flex; align-items: center; justify-content: center; color: var(--text-muted); }
                .proj-actions-row { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px 0; }
                .icon-btn {
                    display: flex; align-items: center; gap: 6px; background: none; border: none;
                    color: var(--text-muted); cursor: pointer; font-size: 13px;
                    transition: color var(--transition-fast); padding: 4px 6px; border-radius: var(--radius-sm);
                }
                .icon-btn:hover { color: var(--text-primary); background: var(--surface-2); }
                .icon-btn.liked { color: var(--danger); }
                .icon-btn.saved { color: var(--success); }
                .proj-body { padding: 16px; flex: 1; display: flex; flex-direction: column; gap: 8px; }
                .proj-title { font-size: 15px; font-weight: 600; color: var(--text-primary); line-height: 1.4; }
                .proj-meta { display: flex; gap: 6px; flex-wrap: wrap; }
                .proj-price { font-size: 20px; font-weight: 800; color: var(--text-primary); letter-spacing: -0.02em; }
                .proj-dates { font-size: 12px; color: var(--text-muted); line-height: 1.8; }
                .proj-footer { padding: 12px 16px; border-top: 1px solid var(--border); margin-top: auto; }

                /* ─ CTA Banner ─ */
                .cta-banner {
                    background: var(--surface-1);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-xl);
                    padding: 56px 48px;
                    display: flex; align-items: center; justify-content: space-between;
                    gap: 40px; flex-wrap: wrap;
                    position: relative; overflow: hidden;
                }
                .cta-banner::before {
                    content: '';
                    position: absolute; top: -50%; right: -10%;
                    width: 400px; height: 400px; border-radius: 50%;
                    background: radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%);
                }
                .cta-counters { display: flex; gap: 40px; flex-wrap: wrap; margin-top: 24px; }
                .cta-counter { }
                .cta-val { font-size: 32px; font-weight: 900; color: var(--text-primary); letter-spacing: -0.03em; }
                .cta-label { font-size: 13px; color: var(--text-muted); margin-top: 4px; }
                
                .empty-state { text-align: center; padding: 60px 20px; color: var(--text-muted); }
                .empty-state svg { margin: 0 auto 16px; opacity: 0.3; }
                .empty-state p { font-size: 15px; }

                @media(max-width: 960px) {
                    .hero-layout { flex-direction: column; }
                    .hero-right { display: none; }
                    .cta-banner { flex-direction: column; text-align: center; }
                    .cta-counters { justify-content: center; }
                }
            `}</style>

            <Navbar />
            <main>
                {/* ─── Hero ─── */}
                <section className="hero">
                    <div className="container">
                        <div style={{display:'flex', gap:48, alignItems:'center'}} className="hero-layout">
                            <div style={{flex:'1 1 500px', animation:'fadeInUp 0.5s ease'}}>
                                <div style={{display:'inline-flex', alignItems:'center', gap:8, background:'var(--surface-2)', border:'1px solid var(--border)', borderRadius:'var(--radius-full)', padding:'6px 14px', marginBottom:24, fontSize:13, color:'var(--text-muted)'}}>
                                    <span style={{width:6, height:6, background:'var(--success)', borderRadius:'50%', display:'inline-block'}}></span>
                                    Now open to marketers worldwide
                                </div>
                                <h1 className="hero-title">
                                    Turn your <span className="hero-title-muted">ideas</span><br />
                                    into campaigns.
                                </h1>
                                <p className="hero-desc">
                                    Connect with skilled marketers, post your projects, and watch your brand grow — all in one place.
                                </p>
                                <div className="hero-actions">
                                    <button className="btn btn-primary btn-lg" onClick={() => navigate('/projects')}>
                                        Explore Projects
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
                                    </button>
                                    {role === 'client' && (
                                        <Link to="/add-project" className="btn btn-ghost btn-lg">Post a Project</Link>
                                    )}
                                </div>
                                <div className="hero-stats">
                                    {stats.map(s => (
                                        <div key={s.label}>
                                            <div className="hero-stat-val">{s.val}</div>
                                            <div className="hero-stat-label">{s.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right preview panel */}
                            <div style={{flex:'0 0 340px'}} className="hero-right">
                                <div className="hero-right-title">Live Projects</div>
                                <div className="hero-preview-list">
                                    {loading ? Array(4).fill(0).map((_, i) => (
                                        <div key={i} className="skeleton" style={{height:56}} />
                                    )) : projects.slice(0, 4).map(p => (
                                        <div key={p._id} className="hero-preview-item" onClick={() => navigate(`/project/${p._id}`)} style={{cursor:'pointer'}}>
                                            <span className="preview-dot"></span>
                                            <span className="preview-title">{p.title}</span>
                                            <span className="preview-budget">₹{p.budget}</span>
                                        </div>
                                    ))}
                                    {!loading && projects.length === 0 && <p style={{color:'var(--text-muted)', fontSize:13, textAlign:'center', padding:16}}>No projects yet</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── Featured Categories ─── */}
                {subcategory.length > 0 && (
                    <section className="section" style={{background:'var(--bg-secondary)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)'}}>
                        <div className="container">
                            <div style={{marginBottom:40}}>
                                <p className="section-label">Browse by Category</p>
                                <h2 className="section-title">Featured Categories</h2>
                                <p className="section-desc" style={{marginTop:8}}>Find the right marketing talent in your niche.</p>
                            </div>
                            <div className="grid grid-4" style={{gridTemplateColumns:'repeat(auto-fill, minmax(160px, 1fr))'}}>
                                {subcategory.map((cat, index) => (
                                    <div key={cat._id} className="cat-card" style={{animationDelay:`${index * 0.05}s`}}>
                                        <img src={CATEGORY_ICONS[index % CATEGORY_ICONS.length]} alt={cat.cname} className="cat-icon" />
                                        <div className="cat-name">{cat.cname}</div>
                                        <div className="cat-parent">{cat.category?.cname}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* ─── Recent Projects ─── */}
                <section className="section">
                    <div className="container">
                        <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:36, flexWrap:'wrap', gap:16}}>
                            <div>
                                <p className="section-label">Latest Work</p>
                                <h2 className="section-title">Recently Added Projects</h2>
                            </div>
                            <Link to="/projects" className="btn btn-ghost">
                                View All
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                            </Link>
                        </div>

                        {loading ? (
                            <div className="grid grid-4">
                                {Array(8).fill(0).map((_, i) => (
                                    <div key={i} className="skeleton" style={{height:300}} />
                                ))}
                            </div>
                        ) : projects.length === 0 ? (
                            <div className="empty-state">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                                <p>No projects added yet. Be the first to post!</p>
                            </div>
                        ) : (
                            <div className="grid grid-4">
                                {projects.map((proj, i) => {
                                    const isSaved = savedProjects?.some(p => p._id === proj._id);
                                    const isLiked = proj.likes?.includes(uid);
                                    return (
                                        <div key={proj._id} className="proj-card" style={{animationDelay:`${i * 0.04}s`}}>
                                            {proj.image ? (
                                                <img src={`http://localhost:3000/uploads/${proj.image}`} alt={proj.title} className="proj-img" />
                                            ) : (
                                                <div className="proj-img-placeholder">
                                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                                                </div>
                                            )}
                                            {role === 'marketer' && (
                                                <div className="proj-actions-row">
                                                    <button className={`icon-btn ${isLiked ? 'liked' : ''}`} onClick={() => toggleLike(proj._id)}>
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                                                        {proj.likes?.length || 0}
                                                    </button>
                                                    <button className={`icon-btn ${isSaved ? 'saved' : ''}`} onClick={() => toggleSave(proj._id)}>
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                                                        {isSaved ? 'Saved' : 'Save'}
                                                    </button>
                                                </div>
                                            )}
                                            <div className="proj-body">
                                                <div className="proj-title">{proj.title}</div>
                                                <div className="proj-meta">
                                                    {proj.category && <span className="badge badge-default">{proj.category}</span>}
                                                    {proj.subcategory && <span className="badge badge-default">{proj.subcategory}</span>}
                                                </div>
                                                <div className="proj-price">₹{proj.budget}</div>
                                                <div className="proj-dates">
                                                    Start: {new Date(proj.proposalStartDate).toLocaleDateString()}<br />
                                                    End: {new Date(proj.proposalEndDate).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <div className="proj-footer">
                                                <button className="btn btn-ghost btn-sm btn-full" onClick={() => navigate(`/project/${proj._id}`)}>
                                                    View Project
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </section>

                {/* ─── CTA ─── */}
                <section className="section-sm" style={{background:'var(--bg-secondary)', borderTop:'1px solid var(--border)'}}>
                    <div className="container">
                        <div className="cta-banner">
                            <div style={{position:'relative', zIndex:1}}>
                                <p style={{fontSize:13, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em', color:'var(--text-muted)', marginBottom:12}}>For Clients</p>
                                <h2 style={{fontSize:'clamp(1.6rem, 3vw, 2.4rem)', fontWeight:800, letterSpacing:'-0.03em', maxWidth:480, lineHeight:1.2, marginBottom:8}}>
                                    Post your project, get proposals from top marketers.
                                </h2>
                                <p style={{color:'var(--text-secondary)', fontSize:15, maxWidth:420, lineHeight:1.6}}>
                                    Describe what you need and let skilled professionals come to you.
                                </p>
                                <div className="cta-counters">
                                    {[['950M+','Total Marketers'],['32M+','Total Projects'],['120M+','Completed']].map(([v,l]) => (
                                        <div key={l} className="cta-counter">
                                            <div className="cta-val">{v}</div>
                                            <div className="cta-label">{l}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div style={{position:'relative', zIndex:1}}>
                                <Link to="/add-project" className="btn btn-primary btn-lg">
                                    Post Your Project
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default Home;