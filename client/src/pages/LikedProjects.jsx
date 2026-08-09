import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LikedProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const uid = localStorage.getItem('uid');

    useEffect(() => {
        axios.get(`http://localhost:3000/getLikedProjects/${uid}`)
            .then(res => {
                if (res.data.status === 200) setProjects(res.data.data);
            })
            .catch(err => console.log(err))
            .finally(() => setLoading(false));
    }, []);

    const handleUnlike = async (projectId) => {
        try {
            await axios.post('http://localhost:3000/toggleLike', { userId: uid, projectId });
            setProjects(prev => prev.filter(p => p._id !== projectId));
        } catch (err) { console.log(err); }
    };

    return (
        <>
            <style>{`
                .lp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
                .lp-card { background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; transition: border-color var(--transition-fast), transform var(--transition-fast); display: flex; flex-direction: column; }
                .lp-card:hover { border-color: var(--border-light); transform: translateY(-2px); }
                .lp-card-img { width: 100%; height: 160px; object-fit: cover; background: var(--surface-2); }
                .lp-card-img-placeholder { width: 100%; height: 160px; background: var(--surface-2); display: flex; align-items: center; justify-content: center; color: var(--text-muted); font-size: 32px; }
                .lp-card-body { padding: 16px; flex: 1; display: flex; flex-direction: column; gap: 10px; }
                .lp-card-footer { padding: 12px 16px; border-top: 1px solid var(--border); display: flex; gap: 8px; }
                .skeleton { background: linear-gradient(90deg, var(--surface-2) 25%, var(--surface-3) 50%, var(--surface-2) 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; border-radius: var(--radius-md); }
                @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
            `}</style>

            <Navbar />
            <div className="page-wrapper">
                {/* Header */}
                <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '80px 0 36px' }}>
                    <div className="container">
                        <p className="section-label">Marketer Dashboard</p>
                        <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>
                            Liked Projects
                        </h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}>
                            {loading ? '...' : `${projects.length} project${projects.length !== 1 ? 's' : ''} liked`}
                        </p>
                    </div>
                </div>

                <section className="section">
                    <div className="container">
                        {loading ? (
                            <div className="lp-grid">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="lp-card">
                                        <div className="skeleton" style={{ height: 160 }} />
                                        <div className="lp-card-body">
                                            <div className="skeleton" style={{ height: 20, width: '70%' }} />
                                            <div className="skeleton" style={{ height: 14, width: '40%' }} />
                                            <div className="skeleton" style={{ height: 14, width: '55%' }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : projects.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
                                <div style={{ fontSize: 48, marginBottom: 16 }}>🤍</div>
                                <h3 style={{ fontWeight: 700, fontSize: 20, marginBottom: 8, color: 'var(--text-primary)' }}>No liked projects yet</h3>
                                <p style={{ fontSize: 14, marginBottom: 24 }}>Browse projects and like the ones you're interested in</p>
                                <button className="btn btn-primary" onClick={() => navigate('/projects')}>
                                    Browse Projects
                                </button>
                            </div>
                        ) : (
                            <div className="lp-grid">
                                {projects.map(p => (
                                    <div key={p._id} className="lp-card">
                                        {p.image ? (
                                            <img src={`http://localhost:3000/uploads/${p.image}`} alt={p.title} className="lp-card-img" />
                                        ) : (
                                            <div className="lp-card-img-placeholder">📋</div>
                                        )}
                                        <div className="lp-card-body">
                                            <div>
                                                <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 6, lineHeight: 1.3 }}>{p.title}</h3>
                                                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                                                    <span className="badge badge-default">{p.category}</span>
                                                    {p.subcategory && <span className="badge badge-default">{p.subcategory}</span>}
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                                                    <span style={{ color: 'var(--text-muted)' }}>Budget</span>
                                                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>₹{p.budget}</span>
                                                </div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                                                    <span style={{ color: 'var(--text-muted)' }}>City</span>
                                                    <span style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{p.city}</span>
                                                </div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                                                    <span style={{ color: 'var(--text-muted)' }}>Deadline</span>
                                                    <span style={{ color: 'var(--text-secondary)' }}>
                                                        {p.proposalEndDate ? new Date(p.proposalEndDate).toLocaleDateString() : 'N/A'}
                                                    </span>
                                                </div>
                                            </div>
                                            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, marginTop: 4 }}>
                                                {p.description?.length > 90 ? p.description.slice(0, 90) + '…' : p.description}
                                            </p>
                                        </div>
                                        <div className="lp-card-footer">
                                            <button
                                                className="btn btn-primary btn-sm"
                                                style={{ flex: 1 }}
                                                onClick={() => navigate(`/project/${p._id}`)}
                                            >
                                                View Project
                                            </button>
                                            <button
                                                className="btn btn-ghost btn-sm"
                                                title="Unlike"
                                                onClick={() => handleUnlike(p._id)}
                                                style={{ padding: '8px 12px' }}
                                            >
                                                ❤️
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
};

export default LikedProjects;
