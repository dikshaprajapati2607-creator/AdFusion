import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import defaultAvatar from '../assets/img/avatar/default.png';

const Profile = () => {
    const [user, setUser] = useState({});
    const [approved, setApproved] = useState([]);
    const [savedProjects, setSavedProjects] = useState([]);
    const [pending, setPending] = useState([]);
    const [rejected, setRejected] = useState([]);
    const [projects, setProjects] = useState([]);
    const [activeTab, setActiveTab] = useState('approved');
    const { id } = useParams();
    const navigate = useNavigate();
    const uid = id || localStorage.getItem('uid');
    const role = localStorage.getItem('role');
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        const getDashboard = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/getMarketerDashboard/${uid}`);
                if (res.data.status === 200) {
                    setApproved(res.data.data.approved);
                    setPending(res.data.data.pending);
                    setRejected(res.data.data.rejected);
                }
            } catch (error) { console.log('ERROR:', error.response?.data || error.message); }
        };
        if (uid && role === 'marketer') getDashboard();
    }, [uid, role]);

    useEffect(() => {
        if (!uid) return;
        axios.get(`http://localhost:3000/getuser/${uid}`).then(res => setUser(res.data)).catch(err => console.log(err));
    }, [uid]);

    useEffect(() => {
        if (!uid) return;
        axios.get(`http://localhost:3000/getSavedProjects/${uid}`).then(res => setSavedProjects(res.data.data)).catch(err => console.log(err));
    }, [uid]);

    useEffect(() => {
        const getProjects = async () => {
            if (!uid || role !== 'client') return;
            try {
                const response = await axios.get(`http://localhost:3000/getProjects/${uid}`);
                if (response.data.status === 200) setProjects(response.data.data);
            } catch (err) { console.log(err); }
        };
        getProjects();
    }, [uid, role]);

    useEffect(() => {
        if (!uid || role !== 'marketer') return;
        axios.get(`http://localhost:3000/getMarketerReviews/${uid}`)
             .then(res => setReviews(res.data.data))
             .catch(err => console.log(err));
    }, [uid, role]);

    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('profilepic', file);
        try {
            const res = await axios.post(`http://localhost:3000/uploadProfile/${uid}`, formData);
            setUser(res.data);
        } catch (error) { console.log(error); }
    };

    const handleDelete = async (projectId) => {
        try {
            const confirmDelete = window.confirm('Are you sure you want to delete this project?');
            if (!confirmDelete) return;
            await axios.delete(`http://localhost:3000/projects/${projectId}`);
            setPending(pending.filter(proj => proj._id !== projectId));
        } catch (error) { console.error('Failed to delete project:', error); alert('Something went wrong while deleting the project.'); }
    };

    const toggleSave = async (projectId) => {
        const res = await axios.post('http://localhost:3000/toggleSave', { marketerId: uid, projectId });
        if (res.data.saved) setSavedProjects(prev => [...prev, { _id: projectId }]);
        else setSavedProjects(prev => prev.filter(p => p._id !== projectId));
    };

    const getCurrentProjects = () => {
        if (role === 'marketer') {
            if (activeTab === 'approved') return approved;
            if (activeTab === 'pending') return pending;
            if (activeTab === 'rejected') return rejected;
            return [];
        } else if (role === 'client') return projects;
        return [];
    };

    const tabs = role === 'marketer'
        ? [
            { key: 'approved', label: 'Approved', count: approved.length }, 
            { key: 'pending', label: 'Pending', count: pending.length }, 
            { key: 'rejected', label: 'Rejected', count: rejected.length },
            { key: 'reviews', label: 'Reviews', count: reviews.length }
          ]
        : [{ key: 'projects', label: 'My Projects', count: projects.length }];

    return (
        <>
            <style>{`
                .profile-layout { display: grid; grid-template-columns: 280px 1fr; gap: 24px; align-items: start; }
                .profile-sidebar { background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
                .profile-avatar-wrap { position: relative; width: 96px; height: 96px; margin: 0 auto 16px; }
                .profile-avatar-img { width: 96px; height: 96px; border-radius: 50%; object-fit: cover; border: 3px solid var(--border); display: block; }
                .avatar-edit-btn {
                    position: absolute; bottom: 0; right: 0;
                    width: 30px; height: 30px;
                    background: var(--surface-3); border: 2px solid var(--bg-primary);
                    border-radius: 50%; display: flex; align-items: center; justify-content: center;
                    cursor: pointer; transition: background var(--transition-fast); font-size: 14px;
                }
                .avatar-edit-btn:hover { background: var(--border-light); }
                .sidebar-info-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; border-bottom: 1px solid var(--border); font-size: 13px; }
                .profile-tabs { display: flex; gap: 4px; background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 4px; margin-bottom: 20px; flex-wrap: wrap; }
                .profile-tab-btn {
                    display: flex; align-items: center; gap: 6px;
                    padding: 8px 16px; border-radius: var(--radius-sm);
                    font-size: 14px; font-weight: 500; color: var(--text-muted);
                    background: transparent; border: none; cursor: pointer;
                    transition: all var(--transition-fast);
                }
                .profile-tab-btn:hover { color: var(--text-secondary); background: var(--surface-2); }
                .profile-tab-btn.active { background: var(--surface-3); color: var(--text-primary); }
                .tab-count { font-size: 11px; background: var(--surface-3); border-radius: var(--radius-full); padding: 2px 7px; font-weight: 600; }
                .profile-tab-btn.active .tab-count { background: var(--border); }
                @media(max-width:800px) { .profile-layout { grid-template-columns: 1fr; } }
            `}</style>
            <Navbar />
            <div className="page-wrapper">
                <div className="container section">
                    <div className="profile-layout">
                        {/* Sidebar */}
                        <aside>
                            <div className="profile-sidebar">
                                <div style={{padding:'28px 20px 20px', textAlign:'center', borderBottom:'1px solid var(--border)'}}>
                                    <div className="profile-avatar-wrap">
                                        <img
                                            src={user.profilepic ? `http://localhost:3000/uploads/${user.profilepic}` : defaultAvatar}
                                            className="profile-avatar-img"
                                            alt="Profile"
                                        />
                                        <label className="avatar-edit-btn" title="Change photo">
                                            <input type="file" hidden onChange={handleImageChange} />
                                            📷
                                        </label>
                                    </div>
                                    <h2 style={{fontSize:18, fontWeight:700, marginBottom:4}}>{user.uname || user.username || user.marketername}</h2>
                                    <p style={{fontSize:13, color:'var(--text-muted)'}}>{user.email}</p>
                                    <span className="badge badge-default" style={{marginTop:10}}>{role}</span>
                                </div>
                                <div className="sidebar-info-row">
                                    <span style={{color:'var(--text-muted)'}}>Location</span>
                                    <span style={{color:'var(--text-secondary)', fontWeight:500, textTransform:'capitalize'}}>{user.city || '—'}</span>
                                </div>
                                <div className="sidebar-info-row">
                                    <span style={{color:'var(--text-muted)'}}>Contact</span>
                                    <span style={{color:'var(--text-secondary)', fontWeight:500}}>{user.contact || '—'}</span>
                                </div>
                                <div className="sidebar-info-row">
                                    <span style={{color:'var(--text-muted)'}}>Gender</span>
                                    <span style={{color:'var(--text-secondary)', fontWeight:500}}>{user.gender || '—'}</span>
                                </div>
                                <div className="sidebar-info-row" style={{borderBottom:'none'}}>
                                    <span style={{color:'var(--text-muted)'}}>Member Since</span>
                                    <span style={{color:'var(--text-secondary)', fontWeight:500}}>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</span>
                                </div>
                            </div>
                        </aside>

                        {/* Main content */}
                        <div>
                            {/* Tabs */}
                            <div className="profile-tabs">
                                {tabs.map(t => (
                                    <button
                                        key={t.key}
                                        className={`profile-tab-btn ${activeTab === t.key || (role === 'client' && t.key === 'projects') ? 'active' : ''}`}
                                        onClick={() => setActiveTab(t.key)}
                                    >
                                        {t.label}
                                        <span className="tab-count">{t.count}</span>
                                    </button>
                                ))}
                            </div>

                            {/* Tab content: project cards or reviews */}
                            {activeTab === 'reviews' ? (
                                reviews.length === 0 ? (
                                    <div style={{textAlign:'center', padding:'60px 20px', color:'var(--text-muted)', background:'var(--surface-1)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)'}}>
                                        <div style={{fontSize: 32, marginBottom:12}}>⭐</div>
                                        <p>No reviews yet.</p>
                                    </div>
                                ) : (
                                    <div style={{display:'flex', flexDirection:'column', gap:16}}>
                                        {reviews.map(r => (
                                            <div key={r._id} style={{background:'var(--surface-1)', border:'1px solid var(--border)', borderRadius:'var(--radius-md)', padding:'20px'}}>
                                                <div style={{display:'flex', justifyContent:'space-between', marginBottom:12}}>
                                                    <div style={{display:'flex', alignItems:'center', gap:12}}>
                                                        <img src={r.clientId?.profilepic ? `http://localhost:3000/uploads/${r.clientId.profilepic}` : defaultAvatar} alt="Client" style={{width:40, height:40, borderRadius:'50%', objectFit:'cover'}} />
                                                        <div>
                                                            <div style={{fontWeight:600}}>{r.clientId?.name || 'Client'}</div>
                                                            <div style={{fontSize:12, color:'var(--text-muted)'}}>For project: {r.projectId?.title || 'Deleted Project'}</div>
                                                        </div>
                                                    </div>
                                                    <div style={{color:'var(--warning)', letterSpacing:2}}>
                                                        {'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}
                                                    </div>
                                                </div>
                                                <p style={{color:'var(--text-secondary)', lineHeight:1.6}}>{r.comment}</p>
                                                <div style={{fontSize:12, color:'var(--text-muted)', marginTop:12}}>
                                                    {new Date(r.createdAt).toLocaleDateString()}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )
                            ) : (
                                getCurrentProjects().length === 0 ? (
                                    <div style={{textAlign:'center', padding:'60px 20px', color:'var(--text-muted)', background:'var(--surface-1)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)'}}>
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{margin:'0 auto 12px', opacity:0.3}}><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/></svg>
                                        <p>{role === 'marketer' ? 'No quotations yet.' : 'No projects yet.'}</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-3">
                                        {getCurrentProjects().map(proj => {
                                            const isSaved = savedProjects.some(p => p._id === proj._id);
                                            return (
                                                <div key={proj._id} className="card">
                                                    {proj.image ? (
                                                        <img src={`http://localhost:3000/uploads/${proj.image}`} alt={proj.title} style={{width:'100%', height:160, objectFit:'cover'}} />
                                                    ) : (
                                                        <div style={{width:'100%', height:160, background:'var(--surface-2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)'}}>
                                                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                                                        </div>
                                                    )}
                                                    <div className="card-body">
                                                        <div style={{fontWeight:600, fontSize:14, marginBottom:8, color:'var(--text-primary)'}}>{proj.title}</div>
                                                        <div style={{display:'flex', gap:6, marginBottom:10, flexWrap:'wrap'}}>
                                                            <span className="badge badge-default">{proj.category}</span>
                                                            {proj.status && <span className={`badge badge-${proj.status === 'approved' ? 'success' : proj.status === 'rejected' ? 'danger' : 'warning'}`}>{proj.status}</span>}
                                                        </div>
                                                        <div style={{fontSize:18, fontWeight:800, marginBottom:8}}>₹{proj.budget}</div>
                                                        <div style={{fontSize:12, color:'var(--text-muted)', lineHeight:1.8, marginBottom:12}}>
                                                            Start: {new Date(proj.proposalStartDate).toLocaleDateString()}<br />
                                                            End: {new Date(proj.proposalEndDate).toLocaleDateString()}
                                                        </div>
                                                        <div style={{display:'flex', gap:8}}>
                                                            <button className="btn btn-ghost btn-sm" style={{flex:1}} onClick={() => navigate(`/project/${proj._id}`)}>View</button>
                                                            {role === 'marketer' && (
                                                                <button className={`btn btn-sm ${isSaved ? 'btn-success' : 'btn-ghost'}`} onClick={() => toggleSave(proj._id)}>
                                                                    {isSaved ? 'Saved' : 'Save'}
                                                                </button>
                                                            )}
                                                            {role === 'client' && (
                                                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(proj._id)}>Delete</button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Profile;