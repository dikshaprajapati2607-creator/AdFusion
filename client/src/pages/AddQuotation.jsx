import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AddQuotation = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [alreadyQuoted, setAlreadyQuoted] = useState(false);
    const [budget, setBudget] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);

    const marketerId = localStorage.getItem('uid');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('http://localhost:3000/addQuotation', {
                projectId: id,
                marketerId: marketerId,
                budget: budget,
                description: description
            });
            alert('Quotation submitted successfully');
            navigate(`/project/${id}`);
        } catch (error) {
            console.log(error);
        } finally { setLoading(false); }
    };

    useEffect(() => {
        if (!id || !marketerId) return;
        axios.get(`http://localhost:3000/check-quotation/${id}/${marketerId}`)
            .then(res => setAlreadyQuoted(res.data.exists));
    }, [id, marketerId]);

    return (
        <>
            <style>{`
                .aq-input {
                    width: 100%; background: var(--surface-2); border: 1px solid var(--border);
                    border-radius: var(--radius-md); color: var(--text-primary); font-size: 14px;
                    padding: 11px 14px; transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
                    outline: none;
                }
                .aq-input::placeholder { color: var(--text-muted); }
                .aq-input:focus { border-color: rgba(255,255,255,0.3); box-shadow: 0 0 0 3px rgba(255,255,255,0.05); }
                .spinner { width: 16px; height: 16px; border: 2px solid rgba(20,20,20,0.3); border-top-color: #141414; border-radius: 50%; animation: spin 0.7s linear infinite; }
            `}</style>
            <Navbar />
            <div className="page-wrapper">
                <div style={{minHeight:'calc(100vh - var(--navbar-height))', display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 24px'}}>
                    <div style={{width:'100%', maxWidth:520, animation:'fadeInUp 0.4s ease'}}>
                        <div style={{marginBottom:32, textAlign:'center'}}>
                            <p className="section-label">Marketer Dashboard</p>
                            <h1 style={{fontSize:'2rem', fontWeight:800, letterSpacing:'-0.03em', marginBottom:8}}>Add Quotation</h1>
                            <p style={{color:'var(--text-muted)', fontSize:14}}>Submit your proposal for this project</p>
                        </div>

                        {alreadyQuoted ? (
                            <div style={{background:'rgba(251,191,36,0.08)', border:'1px solid rgba(251,191,36,0.3)', borderRadius:'var(--radius-lg)', padding:32, textAlign:'center'}}>
                                <div style={{fontSize:40, marginBottom:16}}>⚠️</div>
                                <h3 style={{fontWeight:700, color:'var(--warning)', marginBottom:8}}>Already Quoted</h3>
                                <p style={{color:'var(--text-muted)', fontSize:14, marginBottom:20}}>You've already submitted a quotation for this project.</p>
                                <button className="btn btn-ghost" onClick={() => navigate(`/project/${id}`)}>Back to Project</button>
                            </div>
                        ) : (
                            <div style={{background:'var(--surface-1)', border:'1px solid var(--border)', borderRadius:'var(--radius-xl)', padding:36}}>
                                <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:20}}>
                                    <div>
                                        <label style={{fontSize:13, fontWeight:500, color:'var(--text-secondary)', display:'block', marginBottom:6}}>
                                            Your Budget (₹) <span style={{color:'var(--danger)'}}>*</span>
                                        </label>
                                        <input
                                            type="number"
                                            className="aq-input"
                                            value={budget}
                                            onChange={e => setBudget(e.target.value)}
                                            placeholder="e.g., 25000"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label style={{fontSize:13, fontWeight:500, color:'var(--text-secondary)', display:'block', marginBottom:6}}>
                                            Proposal Description <span style={{color:'var(--danger)'}}>*</span>
                                        </label>
                                        <textarea
                                            className="aq-input"
                                            rows="5"
                                            value={description}
                                            onChange={e => setDescription(e.target.value)}
                                            placeholder="Describe your plan, experience, and why you're the right fit for this project..."
                                            required
                                            style={{resize:'vertical'}}
                                        />
                                    </div>

                                    <div style={{display:'flex', gap:12}}>
                                        <button
                                            type="button"
                                            className="btn btn-ghost"
                                            style={{flex:'0 0 auto'}}
                                            onClick={() => navigate(`/project/${id}`)}
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            style={{flex:1, padding:13, fontSize:15, fontWeight:700}}
                                            disabled={loading || alreadyQuoted}
                                        >
                                            {loading ? <span className="spinner" /> : null}
                                            {loading ? 'Submitting...' : 'Submit Quotation'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default AddQuotation;