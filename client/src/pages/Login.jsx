import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [fData, setFdata] = useState({ role: 'client' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);
    const navigate = useNavigate();
    const [uid, setUid] = useState(localStorage.getItem('uid'));

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFdata({ ...fData, [name]: value });
        console.log(fData);
    };

    const validateForm = () => {
        let newErrors = {};
        if (!fData.email || fData.email.trim() === '') newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(fData.email)) newErrors.email = 'Enter a valid email';
        if (!fData.password || fData.password.trim() === '') newErrors.password = 'Password is required';
        else if (fData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
        if (!fData.role) newErrors.role = 'Role is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const showToast = (msg, type = 'error') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3500);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:3000/login', {
                email: fData.email,
                password: fData.password,
            });
            console.log(response.data);
            if (response.data.status === 200) {
                localStorage.setItem('uid', response.data.userId);
                localStorage.setItem('role', 'client');
                setUid(response.data.userId);
                navigate('/');
            }
        } catch (error) {
            if (error.response && error.response.status === 401) showToast('Invalid email or password');
            else { showToast('Something went wrong. Please try again.'); console.log(error); }
        } finally { setLoading(false); }
    };

    const handleMarketerLogin = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:3000/marketerLogin', {
                email: fData.email,
                password: fData.password,
            });
            if (response.data.status === 200) {
                localStorage.setItem('uid', response.data.userId);
                localStorage.setItem('role', 'marketer');
                setUid(response.data.userId);
                navigate('/');
            }
        } catch (error) {
            if (error.response && error.response.status === 401) showToast('Invalid marketer credentials');
        } finally { setLoading(false); }
    };

    useEffect(() => { if (uid != null) navigate('/'); }, [uid, navigate]);

    useEffect(() => {
        let newErrors = {};
        if (fData.email && !/\S+@\S+\.\S+/.test(fData.email)) newErrors.email = 'Enter a valid email';
        if (fData.password && fData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
        setErrors(newErrors);
    }, [fData]);

    useEffect(() => {
        const role = localStorage.getItem('role');
        if (role) setFdata(prev => ({ ...prev, role }));
    }, []);

    return (
        <>
            <style>{`
                .login-page {
                    min-height: 100vh;
                    display: flex;
                    align-items: stretch;
                    background: var(--bg-primary);
                }
                .login-form-side {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    padding: 60px 56px;
                    max-width: 520px;
                    animation: fadeInUp 0.45s ease;
                }
                .login-visual-side {
                    flex: 1;
                    background: linear-gradient(135deg, #1a1a1a 0%, #222222 50%, #1a1a1a 100%);
                    border-left: 1px solid var(--border);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 60px;
                    position: relative;
                    overflow: hidden;
                }
                .login-visual-side::before {
                    content: '';
                    position: absolute;
                    top: -30%;
                    right: -20%;
                    width: 500px; height: 500px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%);
                }
                .login-visual-side::after {
                    content: '';
                    position: absolute;
                    bottom: -20%;
                    left: -10%;
                    width: 400px; height: 400px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 70%);
                }
                .login-brand { font-size: 72px; font-weight: 900; line-height: 1; letter-spacing: -0.04em; color: var(--surface-3); position: relative; z-index: 1; }
                .login-tagline { font-size: 16px; color: var(--text-muted); margin-top: 16px; position: relative; z-index: 1; }
                .login-stats { display: flex; gap: 40px; margin-top: 48px; position: relative; z-index: 1; }
                .login-stat-value { font-size: 28px; font-weight: 800; color: var(--text-secondary); line-height: 1; }
                .login-stat-label { font-size: 13px; color: var(--text-muted); margin-top: 4px; }

                .role-toggle { display: flex; gap: 0; background: var(--surface-1); border: 1px solid var(--border); border-radius: var(--radius-md); overflow: hidden; }
                .role-toggle-btn {
                    flex: 1; padding: 10px 16px;
                    font-size: 14px; font-weight: 500;
                    color: var(--text-muted);
                    background: transparent;
                    border: none;
                    cursor: pointer;
                    transition: all var(--transition-fast);
                    display: flex; align-items: center; justify-content: center; gap: 8px;
                }
                .role-toggle-btn.active { background: var(--surface-2); color: var(--text-primary); }

                .form-row { display: flex; flex-direction: column; gap: 6px; }
                .form-row label { font-size: 13px; font-weight: 500; color: var(--text-secondary); }
                .form-row input {
                    background: var(--surface-1);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-md);
                    color: var(--text-primary);
                    font-size: 14px;
                    padding: 11px 14px;
                    transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
                    outline: none;
                    width: 100%;
                }
                .form-row input::placeholder { color: var(--text-muted); }
                .form-row input:focus { border-color: rgba(255,255,255,0.3); box-shadow: 0 0 0 3px rgba(255,255,255,0.05); }
                .form-row input.input-error-field { border-color: rgba(248,113,113,0.5); }
                .error-msg { font-size: 12px; color: var(--danger); animation: slideDown 0.2s ease; }

                .login-submit {
                    width: 100%;
                    padding: 13px;
                    border-radius: var(--radius-md);
                    background: #ffffff;
                    color: #141414;
                    font-size: 15px;
                    font-weight: 700;
                    border: none;
                    cursor: pointer;
                    transition: all var(--transition-base);
                    letter-spacing: 0.02em;
                    display: flex; align-items: center; justify-content: center; gap: 8px;
                }
                .login-submit:hover:not(:disabled) { background: #ebebeb; box-shadow: 0 4px 24px rgba(255,255,255,0.12); transform: translateY(-1px); }
                .login-submit:disabled { opacity: 0.6; cursor: not-allowed; }
                .spinner { width: 16px; height: 16px; border: 2px solid rgba(20,20,20,0.3); border-top-color: #141414; border-radius: 50%; animation: spin 0.7s linear infinite; }

                .remember-row { display: flex; align-items: center; justify-content: space-between; }
                .remember-row label { font-size: 13px; color: var(--text-muted); display: flex; align-items: center; gap: 8px; cursor: pointer; }
                .remember-row input[type=checkbox] { accent-color: var(--text-primary); width: 14px; height: 14px; }
                .forget-link { font-size: 13px; color: var(--text-muted); transition: color var(--transition-fast); }
                .forget-link:hover { color: var(--text-primary); }

                .toast {
                    position: fixed; top: 24px; right: 24px; z-index: 9999;
                    padding: 14px 20px;
                    border-radius: var(--radius-md);
                    font-size: 14px; font-weight: 500;
                    animation: slideRight 0.3s ease, fadeIn 0.3s ease;
                    display: flex; align-items: center; gap: 10px;
                    max-width: 320px;
                }
                .toast-error { background: var(--surface-1); border: 1px solid rgba(248,113,113,0.4); color: var(--danger); }
                .toast-success { background: var(--surface-1); border: 1px solid rgba(74,222,128,0.4); color: var(--success); }

                @media (max-width: 800px) {
                    .login-visual-side { display: none; }
                    .login-form-side { max-width: 100%; padding: 40px 24px; }
                }
            `}</style>

            {/* Toast */}
            {toast && (
                <div className={`toast ${toast.type === 'error' ? 'toast-error' : 'toast-success'}`}>
                    {toast.type === 'error'
                        ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                        : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>}
                    {toast.msg}
                </div>
            )}

            <div className="login-page">
                {/* Form side */}
                <div className="login-form-side">
                    <div style={{marginBottom:40}}>
                        <Link to="/" style={{fontSize:'1.1rem', fontWeight:800, color:'var(--text-primary)', letterSpacing:'-0.02em'}}>
                            Ad<span style={{color:'var(--text-muted)', fontWeight:400}}>Fusion</span>
                        </Link>
                        <h1 style={{fontSize:'1.9rem', fontWeight:700, marginTop:32, marginBottom:8, letterSpacing:'-0.03em'}}>Welcome back</h1>
                        <p style={{color:'var(--text-muted)', fontSize:15}}>Sign in to your account to continue</p>
                    </div>

                    {/* Role Toggle */}
                    <div style={{marginBottom:28}}>
                        <label style={{fontSize:13, fontWeight:500, color:'var(--text-secondary)', display:'block', marginBottom:8}}>Sign in as</label>
                        <div className="role-toggle">
                            <button
                                type="button"
                                className={`role-toggle-btn ${fData.role === 'client' ? 'active' : ''}`}
                                onClick={() => setFdata(prev => ({...prev, role: 'client'}))}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                Client
                            </button>
                            <button
                                type="button"
                                className={`role-toggle-btn ${fData.role === 'marketer' ? 'active' : ''}`}
                                onClick={() => setFdata(prev => ({...prev, role: 'marketer'}))}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                                Marketer
                            </button>
                        </div>
                    </div>

                    <form
                        autoComplete="off"
                        onSubmit={fData.role === 'marketer' ? handleMarketerLogin : handleSubmit}
                        style={{display:'flex', flexDirection:'column', gap:20}}
                    >
                        <div className="form-row">
                            <label htmlFor="email">Email <span style={{color:'var(--danger)'}}>*</span></label>
                            <input
                                type="text"
                                id="email"
                                name="email"
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className={errors.email ? 'input-error-field' : ''}
                            />
                            {errors.email && <span className="error-msg">{errors.email}</span>}
                        </div>

                        <div className="form-row">
                            <label htmlFor="password">Password <span style={{color:'var(--danger)'}}>*</span></label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                onChange={handleChange}
                                placeholder="••••••••"
                                className={errors.password ? 'input-error-field' : ''}
                            />
                            {errors.password && <span className="error-msg">{errors.password}</span>}
                        </div>

                        <div className="remember-row">
                            <label>
                                <input type="checkbox" />
                                Remember me
                            </label>
                            <a href="#" className="forget-link">Forgot password?</a>
                        </div>

                        <button type="submit" className="login-submit" disabled={loading}>
                            {loading ? <span className="spinner" /> : null}
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <p style={{marginTop:28, textAlign:'center', fontSize:14, color:'var(--text-muted)'}}>
                        Don't have an account?{' '}
                        <Link to="/register" style={{color:'var(--text-primary)', fontWeight:600}}>Create one</Link>
                    </p>
                </div>

                {/* Visual side */}
                <div className="login-visual-side">
                    <div className="login-brand">AF</div>
                    <p className="login-tagline">Marketing made <em>simple</em>.</p>
                    <div className="login-stats">
                        <div>
                            <div className="login-stat-value">500+</div>
                            <div className="login-stat-label">Projects Posted</div>
                        </div>
                        <div>
                            <div className="login-stat-value">39M+</div>
                            <div className="login-stat-label">Happy Clients</div>
                        </div>
                        <div>
                            <div className="login-stat-value">4.9★</div>
                            <div className="login-stat-label">Average Rating</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;