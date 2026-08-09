import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const SavedProjects = () => {
    const navigate = useNavigate();
    const uid = localStorage.getItem('uid');
    const role = localStorage.getItem('role');
    const [savedProjects, setSavedProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSaved = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/getSavedProjects/${uid}`);
                setSavedProjects(res.data.data);
            } catch (err) { console.log(err); }
            finally { setLoading(false); }
        };
        fetchSaved();
    }, []);

    const toggleSave = async (projectId) => {
        const res = await axios.post('http://localhost:3000/toggleSave', { marketerId: uid, projectId });
        if (res.data.saved) setSavedProjects(prev => [...prev, { _id: projectId }]);
        else setSavedProjects(prev => prev.filter(p => p._id !== projectId));
    };

    return (
        <>
            <Navbar />
            <div className="page-wrapper">
                <div style={{background:'var(--bg-secondary)', borderBottom:'1px solid var(--border)', padding:'80px 0 36px'}}>
                    <div className="container">
                        <p className="section-label">Dashboard</p>
                        <h1 style={{fontSize:'clamp(1.8rem, 3vw, 2.5rem)', fontWeight:800, letterSpacing:'-0.03em'}}>Saved Projects</h1>
                        <p style={{color:'var(--text-muted)', fontSize:14, marginTop:6}}>{savedProjects.length} project{savedProjects.length !== 1 ? 's' : ''} saved</p>
                    </div>
                </div>
                <section className="section">
                    <div className="container">
                        {loading ? (
                            <div className="grid grid-4">
                                {Array(8).fill(0).map((_, i) => <div key={i} className="skeleton" style={{height:280}} />)}
                            </div>
                        ) : savedProjects.length === 0 ? (
                            <div style={{textAlign:'center', padding:'80px 20px', color:'var(--text-muted)'}}>
                                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{margin:'0 auto 16px', opacity:0.3}}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                                <p style={{fontSize:16, fontWeight:500, marginBottom:8}}>No saved projects yet</p>
                                <p style={{fontSize:14, marginBottom:24}}>Browse projects and save the ones you're interested in</p>
                                <button className="btn btn-primary" onClick={() => navigate('/projects')}>Browse Projects</button>
                            </div>
                        ) : (
                            <div className="grid grid-4">
                                {savedProjects.map((proj, i) => {
                                    const isSaved = savedProjects.some(p => p._id === proj._id);
                                    return (
                                        <div key={proj._id} className="card" style={{animation:`fadeInUp 0.35s ease ${i * 0.04}s both`, display:'flex', flexDirection:'column'}}>
                                            {proj.image ? (
                                                <img src={`http://localhost:3000/uploads/${proj.image}`} alt={proj.title} style={{width:'100%', height:170, objectFit:'cover'}} />
                                            ) : (
                                                <div style={{width:'100%', height:170, background:'var(--surface-2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)'}}>
                                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                                                </div>
                                            )}
                                            <div className="card-body" style={{flex:1, display:'flex', flexDirection:'column', gap:8}}>
                                                <div style={{fontWeight:600, fontSize:15, color:'var(--text-primary)'}}>{proj.title}</div>
                                                <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
                                                    {proj.category && <span className="badge badge-default">{proj.category}</span>}
                                                    {proj.subcategory && <span className="badge badge-default">{proj.subcategory}</span>}
                                                </div>
                                                <div style={{fontSize:19, fontWeight:800}}>₹{proj.budget}</div>
                                                <div style={{fontSize:12, color:'var(--text-muted)', lineHeight:1.8}}>
                                                    Start: {new Date(proj.proposalStartDate).toLocaleDateString()}<br />
                                                    End: {new Date(proj.proposalEndDate).toLocaleDateString()}
                                                </div>
                                                <div style={{display:'flex', gap:8, marginTop:'auto', paddingTop:12, borderTop:'1px solid var(--border)'}}>
                                                    <button className="btn btn-ghost btn-sm" style={{flex:1}} onClick={() => navigate(`/project/${proj._id}`)}>View</button>
                                                    <button
                                                        className={`btn btn-sm ${isSaved ? 'btn-success' : 'btn-ghost'}`}
                                                        onClick={() => toggleSave(proj._id)}
                                                        title="Unsave"
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                                                        {isSaved ? 'Saved' : 'Save'}
                                                    </button>
                                                </div>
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

export default SavedProjects;