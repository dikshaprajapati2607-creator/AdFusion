import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ProjectDetails = () => {
    const { id } = useParams();
    const uid = localStorage.getItem('uid');
    const role = localStorage.getItem('role');
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [quotations, setQuotations] = useState([]);
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [comment, setComment] = useState('');
    const [reviews, setReviews] = useState([]);
    const [isPaid, setIsPaid] = useState(false);

    // ─── Fetch project ────────────────────────────────────────────────────
    useEffect(() => {
        axios.get(`http://localhost:3000/getProject/${id}`)
            .then(res => { setProject(res.data.data); })
            .catch(err => console.log(err));
    }, [id]);

    // ─── Fetch reviews ────────────────────────────────────────────────────
    const fetchReviews = () => {
        axios.get(`http://localhost:3000/getProjectReviews/${id}`)
            .then(res => setReviews(res.data.data))
            .catch(err => console.log(err));
    };
    useEffect(() => { fetchReviews(); }, [id]);

    // ─── Fetch proposals ──────────────────────────────────────────────────
    const fetchProposals = () => {
        axios.get(`http://localhost:3000/getQuotations/${id}`)
            .then(res => setQuotations(res.data.data))
            .catch(err => console.log(err));
    };
    useEffect(() => { fetchProposals(); }, [id]);

    // ─── Check Payment ────────────────────────────────────────────────────
    const checkPayment = () => {
        axios.get(`http://localhost:3000/check-payment/${id}`)
            .then(res => setIsPaid(res.data.isPaid))
            .catch(err => console.log(err));
    };
    useEffect(() => { checkPayment(); }, [id]);

    // ─── Approve / Assign proposal ───────────────────────────────────────
    const handleApprove = async (proposalId) => {
        try {
            await axios.post(`http://localhost:3000/approve-proposal/${proposalId}`, { userId: uid });
            alert('Proposal approved & project assigned!');
            fetchProposals();
        } catch (err) { console.log(err); }
    };

    // ─── Pay Now (Razorpay) ───────────────────────────────────────────────
    const handlePayNow = async (q) => {
        try {
            const res = await axios.post('http://localhost:3000/create-order', { amount: q.budget });
            if (res.data.status !== 200) { alert('Failed to create order'); return; }
            const { order, key } = res.data;
            const options = {
                key,
                amount: order.amount,
                currency: order.currency,
                name: 'AdFusion',
                description: `Payment for: ${project?.title}`,
                order_id: order.id,
                handler: async (response) => {
                    try {
                        await axios.post('http://localhost:3000/save-payment', {
                            projectId: project._id,
                            clientId: uid,
                            marketerId: q.marketerId._id,
                            amount: q.budget,
                            paymentId: response.razorpay_payment_id,
                            orderId: response.razorpay_order_id || order.id
                        });
                        setIsPaid(true);
                        alert(`✅ Payment successful! Payment ID: ${response.razorpay_payment_id}`);
                    } catch (error) {
                        console.error('Failed to save payment', error);
                        alert(`✅ Payment successful! But failed to save record.`);
                    }
                },
                prefill: {
                    name: q.marketerId?.marketername || '',
                    email: q.marketerId?.email || ''
                },
                theme: { color: '#6366f1' }
            };
            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            console.log(err);
            alert('Payment initialisation failed');
        }
    };

    // ─── Submit review ────────────────────────────────────────────────────
    const handleSubmit = async (marketerId) => {
        if (rating === 0) { alert('Please select rating ⭐'); return; }
        if (!comment.trim()) { alert('Please enter comment'); return; }
        try {
            await axios.post('http://localhost:3000/addReview', { projectId: id, clientId: uid, marketerId, rating, comment });
            alert('Review submitted 💖');
            setRating(0); setComment('');
            fetchReviews();
        } catch (err) { console.log(err); }
    };

    const isAnyApproved = quotations.some(q => q.status === 'approved');

    const statusColor  = (s) => s === 'approved' ? 'var(--success)' : s === 'rejected' ? 'var(--danger)' : 'var(--warning)';
    const statusBg     = (s) => s === 'approved' ? 'rgba(74,222,128,0.1)' : s === 'rejected' ? 'rgba(248,113,113,0.1)' : 'rgba(251,191,36,0.1)';
    const statusBorder = (s) => s === 'approved' ? 'rgba(74,222,128,0.3)' : s === 'rejected' ? 'rgba(248,113,113,0.3)' : 'rgba(251,191,36,0.3)';

    if (!project) {
        return (
            <>
                <Navbar />
                <div className="page-wrapper" style={{display:'flex', alignItems:'center', justifyContent:'center', minHeight:'60vh'}}>
                    <div style={{textAlign:'center', color:'var(--text-muted)'}}>
                        <div className="skeleton" style={{width:60, height:60, borderRadius:'50%', margin:'0 auto 16px'}} />
                        <p>Loading project...</p>
                    </div>
                </div>
            </>
        );
    }

    const user = project.clientId;

    return (
        <>
            <style>{`
                .pd-layout { display: grid; grid-template-columns: 1fr 320px; gap: 24px; align-items: start; }
                .pd-card { background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
                .pd-card-body { padding: 24px; }
                .pd-img { width: 100%; max-height: 360px; object-fit: cover; border-radius: var(--radius-md); margin-bottom: 20px; }
                .pd-title { font-size: 1.8rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 16px; }
                .pd-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 20px; margin-bottom: 24px; }
                .pd-stat-label { font-size: 12px; color: var(--text-muted); margin-bottom: 6px; }
                .pd-stat-val { font-size: 17px; font-weight: 700; color: var(--text-primary); }
                .proposal-card { background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 16px; transition: border-color var(--transition-fast); display: flex; flex-direction: column; gap: 14px; }
                .proposal-card:hover { border-color: var(--border-light); }
                .sidebar-card { background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
                .sidebar-profile { display: flex; flex-direction: column; align-items: center; padding: 28px 20px 20px; border-bottom: 1px solid var(--border); }
                .sidebar-info-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; border-bottom: 1px solid var(--border); font-size: 14px; }
                .review-section { background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 16px; margin-top: 4px; }
                .input-field { width: 100%; background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--radius-md); color: var(--text-primary); font-size: 14px; padding: 10px 12px; outline: none; box-sizing: border-box; }
                .textarea-field { resize: vertical; }
                .star { font-size: 24px; cursor: pointer; transition: color 0.15s; }
                .star.filled { color: var(--warning); }
                .star.empty { color: var(--surface-3); }
                @media(max-width: 900px) { .pd-layout { grid-template-columns: 1fr; } .pd-stats { grid-template-columns: repeat(2, 1fr); } }
            `}</style>

            <Navbar />
            <div className="page-wrapper">
                <div className="container section">
                    <div className="pd-layout">

                        {/* ── Left: Project Info + Proposals ── */}
                        <div style={{display:'flex', flexDirection:'column', gap:24}}>

                            {/* Project card */}
                            <div className="pd-card">
                                <div className="pd-card-body">
                                    <h1 className="pd-title">{project.title}</h1>
                                    
                                    {/* Winner Banner */}
                                    {project.assignedMarketer && (
                                        <div style={{
                                            background: 'rgba(74,222,128,0.1)', 
                                            border: '1px solid rgba(74,222,128,0.3)', 
                                            padding: '14px 18px', 
                                            borderRadius: 'var(--radius-md)', 
                                            marginBottom: 20, 
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            gap: 14
                                        }}>
                                            <span style={{fontSize: 28}}>🏆</span>
                                            <div>
                                                <div style={{fontWeight: 800, color: 'var(--success)', fontSize: 16, marginBottom: 4}}>Project Awarded</div>
                                                <div style={{fontSize: 14, color: 'var(--text-secondary)'}}>
                                                    This project was won by <strong style={{color: 'var(--text-primary)'}}>{project.assignedMarketer.marketername || 'a marketer'}</strong> (<em>@{project.assignedMarketer.username || 'unknown'}</em>).
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {project.image && (
                                        <img src={`http://localhost:3000/uploads/${project.image}`} alt="Project" className="pd-img" />
                                    )}
                                    <div style={{display:'flex', gap:8, marginBottom:20, flexWrap:'wrap'}}>
                                        <span className="badge badge-default">{project.category}</span>
                                        <span className="badge badge-default">{project.subcategory}</span>
                                    </div>
                                    <div className="pd-stats">
                                        <div>
                                            <div className="pd-stat-label">Budget</div>
                                            <div className="pd-stat-val">₹{project.budget}</div>
                                        </div>
                                        <div>
                                            <div className="pd-stat-label">Location</div>
                                            <div className="pd-stat-val" style={{textTransform:'capitalize'}}>{project.city}</div>
                                        </div>
                                        <div>
                                            <div className="pd-stat-label">Deadline</div>
                                            <div className="pd-stat-val">{project.proposalEndDate ? new Date(project.proposalEndDate).toLocaleDateString() : 'N/A'}</div>
                                        </div>
                                    </div>
                                    <h3 style={{fontWeight:600, marginBottom:10, fontSize:16}}>Project Description</h3>
                                    <p style={{color:'var(--text-secondary)', lineHeight:1.8, fontSize:15}}>{project.description}</p>
                                    {role === 'marketer' && !project.assignedMarketer && (
                                        <button className="btn btn-primary btn-full" style={{marginTop:20}} onClick={() => navigate(`/addQuotation/${project._id}`)}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                            Add Quotation
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Proposals */}
                            <div>
                                <h3 style={{fontWeight:700, marginBottom:16, fontSize:18}}>
                                    Proposals <span style={{color:'var(--text-muted)', fontWeight:400, fontSize:14}}>({quotations.length})</span>
                                </h3>

                                {quotations.length === 0 ? (
                                    <div style={{textAlign:'center', padding:'40px 20px', color:'var(--text-muted)', background:'var(--surface-1)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)'}}>
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{margin:'0 auto 12px', opacity:0.3}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                                        No quotations submitted yet
                                    </div>
                                ) : (
                                    <div style={{display:'flex', flexDirection:'column', gap:16}}>
                                        {quotations.map(q => (
                                            <div key={q._id} className="proposal-card">

                                                {/* Marketer profile header */}
                                                <div style={{display:'flex', gap:14, alignItems:'flex-start'}}>
                                                    <img
                                                        src={q.marketerId?.profilepic
                                                            ? `http://localhost:3000/uploads/${q.marketerId.profilepic}`
                                                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(q.marketerId?.marketername || 'M')}&background=333&color=fff&size=80`
                                                        }
                                                        alt="Marketer"
                                                        style={{width:52, height:52, borderRadius:'50%', objectFit:'cover', border:'2px solid var(--border)', flexShrink:0}}
                                                    />
                                                    <div style={{flex:1, minWidth:0}}>
                                                        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:8}}>
                                                            <div>
                                                                <div style={{fontWeight:700, fontSize:15, color:'var(--text-primary)', marginBottom:2}}>
                                                                    {q.marketerId?.marketername || 'Marketer'}
                                                                </div>
                                                                <div style={{fontSize:12, color:'var(--text-muted)', marginBottom:4}}>
                                                                    @{q.marketerId?.username || '—'}
                                                                </div>
                                                                {q.marketerId?.bio && (
                                                                    <div style={{fontSize:13, color:'var(--text-secondary)', lineHeight:1.5, marginBottom:4}}>
                                                                        {q.marketerId.bio}
                                                                    </div>
                                                                )}
                                                                <div style={{display:'flex', gap:12, flexWrap:'wrap', marginTop:4}}>
                                                                    {q.marketerId?.city && (
                                                                        <span style={{fontSize:12, color:'var(--text-muted)'}}>
                                                                            📍 <span style={{textTransform:'capitalize'}}>{q.marketerId.city}</span>
                                                                        </span>
                                                                    )}
                                                                    {q.marketerId?.email && (
                                                                        <span style={{fontSize:12, color:'var(--text-muted)'}}>✉️ {q.marketerId.email}</span>
                                                                    )}
                                                                    {q.marketerId?.contact && (
                                                                        <span style={{fontSize:12, color:'var(--text-muted)'}}>📞 {q.marketerId.contact}</span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            {role === 'client' && (
                                                                <div style={{display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8}}>
                                                                    <span className="badge" style={{background:statusBg(q.status), color:statusColor(q.status), border:`1px solid ${statusBorder(q.status)}`}}>
                                                                        {q.status}
                                                                    </span>
                                                                    {/* Assign Project — pending, none approved yet */}
                                                                    {q.status === 'pending' && !isAnyApproved && (
                                                                        <button
                                                                            className="btn btn-success btn-sm"
                                                                            style={{whiteSpace:'nowrap'}}
                                                                            onClick={() => handleApprove(q._id)}
                                                                        >
                                                                            ✅ Assign Project
                                                                        </button>
                                                                    )}
                                                                    {/* Pay Now or Paid — approved proposal */}
                                                                    {q.status === 'approved' && (
                                                                        <button
                                                                            className={`btn btn-sm ${isPaid ? 'btn-success' : 'btn-primary'}`}
                                                                            style={{
                                                                                whiteSpace:'nowrap', 
                                                                                background: isPaid ? 'rgba(74,222,128,0.1)' : 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                                                                                color: isPaid ? 'var(--success)' : '#fff',
                                                                                border: isPaid ? '1px solid rgba(74,222,128,0.3)' : 'none',
                                                                                cursor: isPaid ? 'default' : 'pointer',
                                                                                pointerEvents: isPaid ? 'none' : 'auto'
                                                                            }}
                                                                            onClick={() => !isPaid && handlePayNow(q)}
                                                                            disabled={isPaid}
                                                                        >
                                                                            {isPaid ? '✅ Paid' : '💳 Pay Now'}
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Proposal details box */}
                                                <div style={{background:'var(--surface-1)', border:'1px solid var(--border)', borderRadius:'var(--radius-md)', padding:'12px 16px', display:'flex', flexDirection:'column', gap:8}}>
                                                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                                                        <span style={{fontSize:12, fontWeight:600, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.06em'}}>Quoted Budget</span>
                                                        <span style={{fontSize:18, fontWeight:800, color:'var(--text-primary)'}}>₹{q.budget}</span>
                                                    </div>
                                                    <div style={{borderTop:'1px solid var(--border)', paddingTop:10}}>
                                                        <div style={{fontSize:12, fontWeight:600, color:'var(--text-muted)', marginBottom:6, textTransform:'uppercase', letterSpacing:'0.06em'}}>Proposal</div>
                                                        <p style={{fontSize:13, color:'var(--text-secondary)', lineHeight:1.6, margin:0}}>{q.description}</p>
                                                    </div>
                                                </div>

                                                {/* Review section — only for approved proposals, client only */}
                                                {role === 'client' && q.status === 'approved' && (
                                                    <div className="review-section">
                                                        <h4 style={{fontSize:14, fontWeight:600, marginBottom:12}}>Give a Review</h4>
                                                        <div style={{display:'flex', gap:4, marginBottom:12}}>
                                                            {[1,2,3,4,5].map(star => (
                                                                <span
                                                                    key={star}
                                                                    className={`star ${star <= (hover || rating) ? 'filled' : 'empty'}`}
                                                                    onClick={() => setRating(star)}
                                                                    onMouseEnter={() => setHover(star)}
                                                                    onMouseLeave={() => setHover(0)}
                                                                >★</span>
                                                            ))}
                                                        </div>
                                                        <textarea
                                                            className="input-field textarea-field"
                                                            placeholder="Write your review..."
                                                            rows="3"
                                                            value={comment}
                                                            onChange={e => setComment(e.target.value)}
                                                            style={{marginBottom:10}}
                                                        />
                                                        <button className="btn btn-success btn-sm" onClick={() => handleSubmit(q.marketerId._id)}>
                                                            Submit Review
                                                        </button>
                                                        {reviews.filter(r => r.marketerId?._id === q.marketerId?._id).map(r => (
                                                            <div key={r._id} style={{marginTop:12, background:'var(--surface-2)', border:'1px solid var(--border)', borderRadius:'var(--radius-md)', padding:12}}>
                                                                <div style={{display:'flex', gap:2, marginBottom:6}}>
                                                                    {[1,2,3,4,5].map(s => (
                                                                        <span key={s} style={{color: s <= r.rating ? 'var(--warning)' : 'var(--surface-3)', fontSize:18}}>★</span>
                                                                    ))}
                                                                </div>
                                                                <p style={{fontSize:14, color:'var(--text-secondary)', margin:0}}>{r.comment}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}

                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* ── Right: Client Sidebar ── */}
                        <div>
                            <div className="sidebar-card">
                                <div style={{padding:'12px 20px', borderBottom:'1px solid var(--border)', fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', color:'var(--text-muted)'}}>
                                    About Client
                                </div>
                                <div className="sidebar-profile">
                                    <img
                                        src={user?.profilepic ? `http://localhost:3000/uploads/${user.profilepic}` : `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'C')}&background=333&color=fff&size=100`}
                                        alt="Client"
                                        style={{width:80, height:80, borderRadius:'50%', objectFit:'cover', border:'2px solid var(--border)', marginBottom:14}}
                                    />
                                    <h3 style={{fontWeight:700, fontSize:17, marginBottom:4}}>{user?.username || user?.name}</h3>
                                    <p style={{color:'var(--text-muted)', fontSize:14}}>{user?.name}</p>
                                </div>
                                <div className="sidebar-info-row">
                                    <span style={{color:'var(--text-muted)', fontSize:13}}>Email</span>
                                    <span style={{fontSize:13, color:'var(--text-secondary)', fontWeight:500}}>{user?.email || 'N/A'}</span>
                                </div>
                                <div className="sidebar-info-row">
                                    <span style={{color:'var(--text-muted)', fontSize:13}}>City</span>
                                    <span style={{fontSize:13, color:'var(--text-secondary)', fontWeight:500, textTransform:'capitalize'}}>{user?.city || 'N/A'}</span>
                                </div>
                                <div className="sidebar-info-row">
                                    <span style={{color:'var(--text-muted)', fontSize:13}}>Member Since</span>
                                    <span style={{fontSize:13, color:'var(--text-secondary)', fontWeight:500}}>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
                                </div>
                                <div className="sidebar-info-row">
                                    <span style={{color:'var(--text-muted)', fontSize:13}}>Contact</span>
                                    <span style={{fontSize:13, color:'var(--text-secondary)', fontWeight:500}}>{user?.contact || 'N/A'}</span>
                                </div>
                                <div style={{padding:16}}>
                                    <button className="btn btn-ghost btn-full" onClick={() => navigate(`/profile/${user?._id}`)}>
                                        Visit Profile
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ProjectDetails;