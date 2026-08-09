import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Projects = () => {
    const navigate = useNavigate();
    const uid = localStorage.getItem('uid');
    const role = localStorage.getItem('role');
    const [projects, setProjects] = useState([]);
    const [savedProjects, setSavedProjects] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const filtered = projects
        .filter(p => role === 'client' ? (p.clientId?._id !== uid && p.clientId !== uid) : true)
        .filter(p =>
            p.title?.toLowerCase().includes(search.toLowerCase()) ||
            p.category?.toLowerCase().includes(search.toLowerCase())
        );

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

    useEffect(() => {
        axios.get('http://localhost:3000/getAllProjects')
            .then(res => { if (res.data.status === 200) setProjects(res.data.data); })
            .catch(console.log)
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (!uid) return;
        axios.get(`http://localhost:3000/getSavedProjects/${uid}`)
            .then(res => setSavedProjects(res.data.data))
            .catch(console.log);
    }, [uid]);

    return (
        <>
            <style>{`
                .projects-hero {
                    background: var(--bg-secondary);
                    border-bottom: 1px solid var(--border);
                    padding: 80px 0 40px;
                }
                .search-bar {
                    display: flex; align-items: center;
                    gap: 12px;
                    background: var(--surface-1);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-xl);
                    padding: 4px 16px 4px 20px;
                    max-width: 520px;
                    transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
                }
                .search-bar:focus-within {
                    border-color: rgba(255,255,255,0.25);
                    box-shadow: 0 0 0 3px rgba(255,255,255,0.05);
                }
                .search-bar input {
                    flex: 1; background: none; border: none; outline: none;
                    color: var(--text-primary); font-size: 15px; padding: 10px 0;
                }
                .search-bar input::placeholder { color: var(--text-muted); }

                .proj-card {
                    background: var(--surface-1); border: 1px solid var(--border);
                    border-radius: var(--radius-lg); overflow: hidden;
                    transition: all var(--transition-base);
                    display: flex; flex-direction: column;
                    animation: fadeInUp 0.35s ease both;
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
                .proj-price { font-size: 20px; font-weight: 800; color: var(--text-primary); letter-spacing: -0.02em; }
                .proj-dates { font-size: 12px; color: var(--text-muted); line-height: 1.8; }
                .proj-footer { padding: 12px 16px; border-top: 1px solid var(--border); margin-top: auto; }
                .empty-state { text-align: center; padding: 80px 20px; color: var(--text-muted); }
                .empty-state svg { margin: 0 auto 16px; opacity: 0.3; }
            `}</style>

            <Navbar />
            <div className="page-wrapper">
                {/* Header */}
                <div className="projects-hero">
                    <div className="container">
                        <p className="section-label" style={{marginBottom:8}}>Browse & Explore</p>
                        <h1 style={{fontSize:'clamp(1.8rem, 4vw, 2.8rem)', fontWeight:800, letterSpacing:'-0.03em', marginBottom:20}}>All Projects</h1>
                        <div className="search-bar">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                            <input
                                type="text"
                                placeholder="Search by title or category..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                            {search && (
                                <button onClick={() => setSearch('')} style={{color:'var(--text-muted)', padding:4}}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                </button>
                            )}
                        </div>
                        {search && (
                            <p style={{marginTop:12, fontSize:13, color:'var(--text-muted)'}}>
                                {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{search}"
                            </p>
                        )}
                    </div>
                </div>

                {/* Projects Grid */}
                <section className="section">
                    <div className="container">
                        {loading ? (
                            <div className="grid grid-4">
                                {Array(8).fill(0).map((_, i) => <div key={i} className="skeleton" style={{height:300}} />)}
                            </div>
                        ) : filtered.length === 0 ? (
                            <div className="empty-state">
                                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                                <p style={{fontSize:16, fontWeight:500, marginBottom:8}}>No projects found</p>
                                <p style={{fontSize:14}}>Try a different search term</p>
                            </div>
                        ) : (
                            <div className="grid grid-4">
                                {filtered.map((proj, i) => {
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
                                                <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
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
            </div>
            <Footer />
        </>
    );
};

export default Projects;