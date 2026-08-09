import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MyProposals = () => {
    const [proposals, setProposals] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const uid = localStorage.getItem('uid');

    useEffect(() => {
        axios.get(`http://localhost:3000/getMarketerQuotations/${uid}`)
            .then(res => { if (res.data.status === 200) setProposals(res.data.data); })
            .catch(err => console.log(err))
            .finally(() => setLoading(false));
    }, []);

    const statusColor  = (s) => s === 'approved' ? 'var(--success)' : s === 'rejected' ? 'var(--danger)' : 'var(--warning)';
    const statusBg     = (s) => s === 'approved' ? 'rgba(74,222,128,0.1)' : s === 'rejected' ? 'rgba(248,113,113,0.1)' : 'rgba(251,191,36,0.1)';
    const statusBorder = (s) => s === 'approved' ? 'rgba(74,222,128,0.3)' : s === 'rejected' ? 'rgba(248,113,113,0.3)' : 'rgba(251,191,36,0.3)';

    return (
        <>
            <style>{`
                .mp-card { background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; transition: border-color var(--transition-fast); }
                .mp-card:hover { border-color: var(--border-light); }
                .mp-card-header { padding: 16px 20px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
                .mp-card-body { padding: 16px 20px; display: flex; flex-direction: column; gap: 14px; }
                .mp-info-row { display: flex; justify-content: space-between; align-items: center; font-size: 13px; }
                .skeleton { background: linear-gradient(90deg, var(--surface-2) 25%, var(--surface-3) 50%, var(--surface-2) 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; border-radius: var(--radius-md); }
                @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
            `}</style>

            <Navbar />
            <div className="page-wrapper">
                {/* Header */}
                <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '80px 0 36px' }}>
                    <div className="container">
                        <p className="section-label">Marketer Dashboard</p>
                        <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>My Proposals</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}>
                            {loading ? '...' : `${proposals.length} proposal${proposals.length !== 1 ? 's' : ''} submitted`}
                        </p>
                    </div>
                </div>

                <section className="section">
                    <div className="container">
                        {loading ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="mp-card" style={{ padding: 20 }}>
                                        <div className="skeleton" style={{ height: 20, width: '50%', marginBottom: 12 }} />
                                        <div className="skeleton" style={{ height: 14, width: '35%', marginBottom: 8 }} />
                                        <div className="skeleton" style={{ height: 14, width: '60%' }} />
                                    </div>
                                ))}
                            </div>
                        ) : proposals.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
                                <div style={{ fontSize: 48, marginBottom: 16 }}>📝</div>
                                <h3 style={{ fontWeight: 700, fontSize: 20, marginBottom: 8, color: 'var(--text-primary)' }}>No proposals yet</h3>
                                <p style={{ fontSize: 14, marginBottom: 24 }}>Browse projects and submit your first quotation</p>
                                <button className="btn btn-primary" onClick={() => navigate('/projects')}>Browse Projects</button>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {proposals.map(q => {
                                    const proj = q.projectId;
                                    return (
                                        <div key={q._id} className="mp-card">
                                            {/* Card Header: Project title + status */}
                                            <div className="mp-card-header">
                                                <div style={{ flex: 1, minWidth: 0 }}>
                                                    <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        {proj?.title || 'Project Deleted'}
                                                    </h3>
                                                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                                        {proj?.category && <span className="badge badge-default">{proj.category}</span>}
                                                        {proj?.subcategory && <span className="badge badge-default">{proj.subcategory}</span>}
                                                    </div>
                                                </div>
                                                <span
                                                    className="badge"
                                                    style={{
                                                        background: statusBg(q.status),
                                                        color: statusColor(q.status),
                                                        border: `1px solid ${statusBorder(q.status)}`,
                                                        fontSize: 13,
                                                        padding: '6px 14px',
                                                        textTransform: 'capitalize',
                                                        flexShrink: 0
                                                    }}
                                                >
                                                    {q.status === 'approved' ? '✅ Approved' : q.status === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                                                </span>
                                            </div>

                                            {/* Card Body */}
                                            <div className="mp-card-body">
                                                {/* Project quick stats */}
                                                {proj && (
                                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '12px 16px' }}>
                                                        <div>
                                                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Project Budget</div>
                                                            <div style={{ fontWeight: 700, fontSize: 15 }}>₹{proj.budget}</div>
                                                        </div>
                                                        <div>
                                                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>City</div>
                                                            <div style={{ fontWeight: 600, fontSize: 14, textTransform: 'capitalize' }}>{proj.city || 'N/A'}</div>
                                                        </div>
                                                        <div>
                                                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Deadline</div>
                                                            <div style={{ fontWeight: 600, fontSize: 14 }}>
                                                                {proj.proposalEndDate ? new Date(proj.proposalEndDate).toLocaleDateString() : 'N/A'}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* My quotation details */}
                                                <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>My Quotation</div>
                                                    <div className="mp-info-row">
                                                        <span style={{ color: 'var(--text-muted)' }}>Quoted Budget</span>
                                                        <span style={{ fontWeight: 800, fontSize: 16 }}>₹{q.budget}</span>
                                                    </div>
                                                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
                                                        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Proposal Message</div>
                                                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{q.description}</p>
                                                    </div>
                                                    <div className="mp-info-row" style={{ paddingTop: 4 }}>
                                                        <span style={{ color: 'var(--text-muted)' }}>Submitted on</span>
                                                        <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
                                                            {new Date(q.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Action */}
                                                {proj && (
                                                    <button
                                                        className="btn btn-ghost btn-sm"
                                                        style={{ alignSelf: 'flex-start' }}
                                                        onClick={() => navigate(`/project/${proj._id}`)}
                                                    >
                                                        View Project →
                                                    </button>
                                                )}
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

export default MyProposals;
