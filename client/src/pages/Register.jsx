import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [fData, setFdata] = useState({});
    const [errors, setErrors] = useState({});
    const [role, setRole] = useState('client');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const cities = ['Gujarat', 'Delhi', 'Mumbai', 'Kolkata', 'Chennai', 'Bangalore', 'Hyderabad', 'Pune', 'Lucknow'];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFdata({ ...fData, [name]: value });
        console.log(fData);
    };

    const validateForm = () => {
        let newErrors = {};
        if (!fData.name || fData.name.trim() === '') newErrors.name = 'Name is required';
        if (!fData.username || fData.username.trim() === '') newErrors.username = 'Username is required';
        if (!fData.email || !/\S+@\S+\.\S+/.test(fData.email)) newErrors.email = 'Enter valid email address';
        if (!fData.password || fData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
        if (!fData.contact || !/^[0-9]{10}$/.test(fData.contact)) newErrors.contact = 'Enter valid 10 digit contact number';
        if (!fData.dob) newErrors.dob = 'Date of birth is required';
        if (!fData.city) newErrors.city = 'Please select a city';
        if (!fData.gender) newErrors.gender = 'Please select gender';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:3000/addUser', {
                name: fData.name, username: fData.username, password: fData.password,
                email: fData.email, gender: fData.gender, dob: fData.dob,
                city: fData.city, contact: fData.contact,
            });
            if (response.status === 200) { alert('Registered successfully'); navigate('/login'); }
        } catch (error) { console.log(error); } finally { setLoading(false); }
    };

    const handleMarketerSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:3000/addMarketer', {
                marketername: fData.marketername, username: fData.username, email: fData.email,
                password: fData.password, bio: fData.bio, city: fData.city,
                contact: fData.contact, gender: fData.gender,
            });
            console.log(response.data);
            alert('Marketer Registered Successfully ✅');
            navigate('/login');
        } catch (error) { console.log(error); alert('Marketer Registration Failed ❌'); }
        finally { setLoading(false); }
    };

    useEffect(() => { validateForm(); }, [fData]);

    const inputClass = (field) => `rf-input ${errors[field] ? 'rf-input-error' : ''}`;

    return (
        <>
            <style>{`
                .register-page {
                    min-height: 100vh;
                    background: var(--bg-primary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 40px 24px;
                    animation: fadeIn 0.35s ease;
                }
                .register-wrapper {
                    width: 100%;
                    max-width: 560px;
                }
                .register-card {
                    background: var(--surface-1);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-xl);
                    padding: 40px;
                    animation: fadeInUp 0.4s ease;
                }
                .reg-tabs { display: flex; gap: 0; background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--radius-md); overflow: hidden; margin-bottom: 28px; }
                .reg-tab {
                    flex: 1; padding: 10px; font-size: 14px; font-weight: 600;
                    cursor: pointer; border: none; background: transparent;
                    color: var(--text-muted); transition: all var(--transition-fast);
                    display: flex; align-items: center; justify-content: center; gap: 8px;
                }
                .reg-tab.active { background: var(--surface-3); color: var(--text-primary); }
                .rf-input {
                    width: 100%; background: var(--surface-2); border: 1px solid var(--border);
                    border-radius: var(--radius-md); color: var(--text-primary); font-size: 14px;
                    padding: 11px 14px; transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
                    outline: none;
                }
                .rf-input::placeholder { color: var(--text-muted); }
                .rf-input:focus { border-color: rgba(255,255,255,0.3); box-shadow: 0 0 0 3px rgba(255,255,255,0.05); }
                .rf-input-error { border-color: rgba(248,113,113,0.5); }
                .rf-label { font-size: 13px; font-weight: 500; color: var(--text-secondary); display: block; margin-bottom: 6px; }
                .rf-error { font-size: 12px; color: var(--danger); margin-top: 4px; animation: slideDown 0.2s ease; }
                .rf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                .rf-submit {
                    width: 100%; padding: 13px;
                    border-radius: var(--radius-md);
                    background: #ffffff; color: #141414;
                    font-size: 15px; font-weight: 700; border: none;
                    cursor: pointer; transition: all var(--transition-base);
                    display: flex; align-items: center; justify-content: center; gap: 8px;
                    margin-top: 8px;
                }
                .rf-submit:hover:not(:disabled) { background: #ebebeb; transform: translateY(-1px); box-shadow: 0 6px 24px rgba(255,255,255,0.1); }
                .rf-submit:disabled { opacity: 0.6; cursor: not-allowed; }
                .spinner { width: 16px; height: 16px; border: 2px solid rgba(20,20,20,0.3); border-top-color: #141414; border-radius: 50%; animation: spin 0.7s linear infinite; }
                .gender-group { display: flex; gap: 20px; }
                .gender-option { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--text-secondary); cursor: pointer; }
                .gender-option input[type=radio] { accent-color: var(--text-primary); width: 15px; height: 15px; cursor: pointer; }
                @media(max-width:560px) { .rf-grid { grid-template-columns: 1fr; } .register-card { padding: 24px; } }
            `}</style>
            <div className="register-page">
                <div className="register-wrapper">
                    <div style={{textAlign:'center', marginBottom:32}}>
                        <Link to="/" style={{fontSize:'1.2rem', fontWeight:800, color:'var(--text-primary)', letterSpacing:'-0.02em'}}>
                            Ad<span style={{color:'var(--text-muted)', fontWeight:400}}>Fusion</span>
                        </Link>
                        <h1 style={{fontSize:'1.7rem', fontWeight:700, marginTop:20, marginBottom:8, letterSpacing:'-0.02em'}}>Create an account</h1>
                        <p style={{color:'var(--text-muted)', fontSize:14}}>Join AdFusion as a Client or Marketer</p>
                    </div>

                    <div className="register-card">
                        {/* Role Tabs */}
                        <div className="reg-tabs">
                            <button className={`reg-tab ${role === 'client' ? 'active' : ''}`} type="button" onClick={() => { setRole('client'); setFdata({}); setErrors({}); }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                Client
                            </button>
                            <button className={`reg-tab ${role === 'marketer' ? 'active' : ''}`} type="button" onClick={() => { setRole('marketer'); setFdata({}); setErrors({}); }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                                Marketer
                            </button>
                        </div>

                        {/* Client Form */}
                        {role === 'client' && (
                            <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:16}}>
                                <div>
                                    <label className="rf-label">Full Name <span style={{color:'var(--danger)'}}>*</span></label>
                                    <input type="text" name="name" placeholder="John Doe" className={inputClass('name')} onChange={handleChange} />
                                    {errors.name && <span className="rf-error">{errors.name}</span>}
                                </div>
                                <div>
                                    <label className="rf-label">Username <span style={{color:'var(--danger)'}}>*</span></label>
                                    <input type="text" name="username" placeholder="johndoe" className={inputClass('username')} onChange={handleChange} />
                                    {errors.username && <span className="rf-error">{errors.username}</span>}
                                </div>
                                <div className="rf-grid">
                                    <div>
                                        <label className="rf-label">Email <span style={{color:'var(--danger)'}}>*</span></label>
                                        <input type="text" name="email" placeholder="demo@email.com" className={inputClass('email')} onChange={handleChange} />
                                        {errors.email && <span className="rf-error">{errors.email}</span>}
                                    </div>
                                    <div>
                                        <label className="rf-label">Password <span style={{color:'var(--danger)'}}>*</span></label>
                                        <input type="password" name="password" placeholder="••••••••" className={inputClass('password')} onChange={handleChange} />
                                        {errors.password && <span className="rf-error">{errors.password}</span>}
                                    </div>
                                </div>
                                <div className="rf-grid">
                                    <div>
                                        <label className="rf-label">Contact <span style={{color:'var(--danger)'}}>*</span></label>
                                        <input type="text" name="contact" placeholder="9876543210" className={inputClass('contact')} onChange={handleChange} />
                                        {errors.contact && <span className="rf-error">{errors.contact}</span>}
                                    </div>
                                    <div>
                                        <label className="rf-label">Date of Birth <span style={{color:'var(--danger)'}}>*</span></label>
                                        <input type="date" name="dob" className={`${inputClass('dob')} rf-input`} onChange={handleChange} style={{colorScheme:'dark'}} />
                                        {errors.dob && <span className="rf-error">{errors.dob}</span>}
                                    </div>
                                </div>
                                <div>
                                    <label className="rf-label">City <span style={{color:'var(--danger)'}}>*</span></label>
                                    <select name="city" className={`rf-input ${errors.city ? 'rf-input-error' : ''}`} onChange={handleChange} style={{colorScheme:'dark', backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23808080' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat:'no-repeat', backgroundPosition:'right 12px center', paddingRight:36}}>
                                        <option value="">Select City</option>
                                        {cities.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                    {errors.city && <span className="rf-error">{errors.city}</span>}
                                </div>
                                <div>
                                    <label className="rf-label">Gender <span style={{color:'var(--danger)'}}>*</span></label>
                                    <div className="gender-group">
                                        {['Male','Female','Other'].map(g => (
                                            <label key={g} className="gender-option">
                                                <input type="radio" name="gender" value={g} onChange={handleChange} /> {g}
                                            </label>
                                        ))}
                                    </div>
                                    {errors.gender && <span className="rf-error">{errors.gender}</span>}
                                </div>
                                <button type="submit" className="rf-submit" disabled={loading}>
                                    {loading && <span className="spinner" />}
                                    {loading ? 'Creating Account...' : 'Create Account'}
                                </button>
                            </form>
                        )}

                        {/* Marketer Form */}
                        {role === 'marketer' && (
                            <form onSubmit={handleMarketerSubmit} style={{display:'flex', flexDirection:'column', gap:16}}>
                                <div>
                                    <label className="rf-label">Marketer Name <span style={{color:'var(--danger)'}}>*</span></label>
                                    <input type="text" name="marketername" placeholder="Marketing Expert" className="rf-input" onChange={handleChange} />
                                </div>
                                <div>
                                    <label className="rf-label">Username <span style={{color:'var(--danger)'}}>*</span></label>
                                    <input type="text" name="username" placeholder="username" className="rf-input" onChange={handleChange} />
                                </div>
                                <div className="rf-grid">
                                    <div>
                                        <label className="rf-label">Email <span style={{color:'var(--danger)'}}>*</span></label>
                                        <input type="text" name="email" placeholder="demo@email.com" className="rf-input" onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="rf-label">Password <span style={{color:'var(--danger)'}}>*</span></label>
                                        <input type="password" name="password" placeholder="••••••••" className="rf-input" onChange={handleChange} />
                                    </div>
                                </div>
                                <div>
                                    <label className="rf-label">Bio <span style={{color:'var(--danger)'}}>*</span></label>
                                    <textarea name="bio" rows="3" placeholder="Tell about your marketing experience..." className="rf-input" onChange={handleChange} style={{resize:'vertical'}} />
                                </div>
                                <div className="rf-grid">
                                    <div>
                                        <label className="rf-label">City <span style={{color:'var(--danger)'}}>*</span></label>
                                        <select name="city" className="rf-input" onChange={handleChange} style={{colorScheme:'dark', backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23808080' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat:'no-repeat', backgroundPosition:'right 12px center', paddingRight:36}}>
                                            <option value="">Select City</option>
                                            {cities.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="rf-label">Contact <span style={{color:'var(--danger)'}}>*</span></label>
                                        <input type="text" name="contact" placeholder="9876543210" className="rf-input" onChange={handleChange} />
                                    </div>
                                </div>
                                <div>
                                    <label className="rf-label">Gender <span style={{color:'var(--danger)'}}>*</span></label>
                                    <div className="gender-group">
                                        {['Male','Female','Other'].map(g => (
                                            <label key={g} className="gender-option">
                                                <input type="radio" name="gender" value={g} onChange={handleChange} /> {g}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <button type="submit" className="rf-submit" disabled={loading}>
                                    {loading && <span className="spinner" />}
                                    {loading ? 'Creating Account...' : 'Create Marketer Account'}
                                </button>
                            </form>
                        )}
                    </div>

                    <p style={{textAlign:'center', marginTop:20, fontSize:14, color:'var(--text-muted)'}}>
                        Already have an account?{' '}
                        <Link to="/login" style={{color:'var(--text-primary)', fontWeight:600}}>Sign in</Link>
                    </p>
                </div>
            </div>
        </>
    );
};

export default Register;