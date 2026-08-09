import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MyProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const uid = localStorage.getItem('uid');

    useEffect(() => {
        const getProjects = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/getProjects/${uid}`);
                if (response.data.status === 200) setProjects(response.data.data);
            } catch (err) { console.log(err); }
            finally { setLoading(false); }
        };
        getProjects();
    }, []);

    const handleDelete = async (projectId) => {
        try {
            const confirmDelete = window.confirm('Are you sure you want to delete this project?');
            if (!confirmDelete) return;
            await axios.delete(`http://localhost:3000/projects/${projectId}`);
            setProjects(projects.filter(proj => proj._id !== projectId));
        } catch (error) {
            console.error('Failed to delete project:', error);
            alert('Something went wrong while deleting the project.');
        }
    };

    return (
        <>
            <Navbar />
            <div className="page-wrapper">
                <div style={{background:'var(--bg-secondary)', borderBottom:'1px solid var(--border)', padding:'80px 0 36px'}}>
                    <div className="container">
                        <p className="section-label">Dashboard</p>
                        <h1 style={{fontSize:'clamp(1.8rem, 3vw, 2.5rem)', fontWeight:800, letterSpacing:'-0.03em'}}>My Projects</h1>
                        <p style={{color:'var(--text-muted)', fontSize:14, marginTop:6}}>{projects.length} project{projects.length !== 1 ? 's' : ''} posted</p>
                    </div>
                </div>
                <section className="section">
                    <div className="container">
                        {loading ? (
                            <div className="grid grid-3">
                                {Array(6).fill(0).map((_, i) => <div key={i} className="skeleton" style={{height:300}} />)}
                            </div>
                        ) : projects.length === 0 ? (
                            <div style={{textAlign:'center', padding:'80px 20px', color:'var(--text-muted)'}}>
                                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{margin:'0 auto 16px', opacity:0.3}}><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                                <p style={{fontSize:16, fontWeight:500, marginBottom:8}}>No projects added yet</p>
                                <p style={{fontSize:14, marginBottom:24}}>Post your first project to find skilled marketers</p>
                                <button className="btn btn-primary" onClick={() => navigate('/add-project')}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                    Post a Project
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-3">
                                {projects.map((proj, i) => (
                                    <div key={proj._id} className="card" style={{animation:`fadeInUp 0.35s ease ${i * 0.04}s both`}}>
                                        {proj.image ? (
                                            <img src={`http://localhost:3000/uploads/${proj.image}`} alt={proj.title} style={{width:'100%', height:180, objectFit:'cover'}} />
                                        ) : (
                                            <div style={{width:'100%', height:180, background:'var(--surface-2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)'}}>
                                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                                            </div>
                                        )}
                                        <div className="card-body">
                                            <div style={{fontWeight:700, fontSize:16, marginBottom:8, color:'var(--text-primary)'}}>{proj.title}</div>
                                            <div style={{display:'flex', gap:6, flexWrap:'wrap', marginBottom:10}}>
                                                <span className="badge badge-default">{proj.category}</span>
                                                {proj.subcategory && <span className="badge badge-default">{proj.subcategory}</span>}
                                            </div>
                                            <div style={{fontSize:20, fontWeight:800, marginBottom:8}}>₹{proj.budget}</div>
                                            <div style={{fontSize:12, color:'var(--text-muted)', marginBottom:6}}>
                                                📍 {proj.city}
                                            </div>
                                            <div style={{fontSize:12, color:'var(--text-muted)', lineHeight:1.8, marginBottom:12}}>
                                                Start: {new Date(proj.proposalStartDate).toLocaleDateString()}<br />
                                                End: {new Date(proj.proposalEndDate).toLocaleDateString()}
                                            </div>
                                            <p style={{fontSize:13, color:'var(--text-secondary)', lineHeight:1.6, marginBottom:16}}>{proj.description?.slice(0, 80)}{proj.description?.length > 80 ? '...' : ''}</p>
                                            <div style={{display:'flex', gap:8}}>
                                                <button className="btn btn-ghost btn-sm" style={{flex:1}} onClick={() => navigate(`/project/${proj._id}`)}>
                                                    View Project
                                                </button>
                                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(proj._id)}>
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                                </button>
                                            </div>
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

export default MyProjects;