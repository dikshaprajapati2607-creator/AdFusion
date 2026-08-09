import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import defaultAvatar from '../assets/img/avatar/default.png';

const Navbar = () => {
    const [user, setUser] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const [role, setRole] = useState('');
    const [notifOpen, setNotifOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const uid = localStorage.getItem('uid');
    const navigate = useNavigate();
    const location = useLocation();

    const unreadCount = notifications.filter(n => !n.isRead).length;

    const notifRef = useRef(null);
    const profileRef = useRef(null);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const fetchNotifications = async () => {
        try {
            if (!uid) return;
            const res = await axios.get(`http://localhost:3000/notifications/${uid}`);
            setNotifications(res.data.data);
        } catch (err) {
            console.log(err);
        }
    };

    const markAsRead = async () => {
        try {
            await axios.put(`http://localhost:3000/notifications/read/${uid}`);
            fetchNotifications();
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        const storedRole = localStorage.getItem('role');
        setRole(storedRole);
        if (uid) {
            axios.get(`http://localhost:3000/getuser/${uid}`)
                .then(res => setUser(res.data))
                .catch(err => console.log(err));
        }
    }, [uid]);

    useEffect(() => {
        const handleStorageChange = () => {
            const updatedPic = localStorage.getItem('profilePic');
            if (updatedPic) {
                setUser(prev => prev ? { ...prev, profilepic: updatedPic } : prev);
            }
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 5000);
        return () => clearInterval(interval);
    }, [uid]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdowns on outside click
    useEffect(() => {
        const handler = (e) => {
            if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
            if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    // Close mobile menu on route change
    useEffect(() => { setMobileOpen(false); }, [location]);

    const isActive = (path) => location.pathname === path;

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/projects', label: 'Projects' },
        { to: '/about-us', label: 'About' },
        { to: '/contact-us', label: 'Contact' },
    ];

    return (
        <>
            <style>{`
                .navbar {
                    position: fixed;
                    top: 0; left: 0; right: 0;
                    height: var(--navbar-height);
                    z-index: 1000;
                    transition: background var(--transition-base), border-color var(--transition-base), box-shadow var(--transition-base);
                    background: rgba(20, 20, 20, 0.85);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border-bottom: 1px solid ${scrolled ? 'var(--border)' : 'transparent'};
                    box-shadow: ${scrolled ? '0 2px 20px rgba(0,0,0,0.4)' : 'none'};
                    padding-top: 10px;
                    }
                .navbar-inner {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    height: 100%;
                    gap: 24px;
                }
                .nav-logo {
                    font-size: 1.25rem;
                    font-weight: 800;
                    color: var(--text-primary);
                    letter-spacing: -0.02em;
                    white-space: nowrap;
                }
                .nav-logo span { color: var(--text-muted); font-weight: 400; }

                .nav-links {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }
                .nav-link {
                    padding: 7px 14px;
                    border-radius: var(--radius-sm);
                    font-size: 14px;
                    font-weight: 500;
                    color: var(--text-secondary);
                    transition: color var(--transition-fast), background var(--transition-fast);
                    position: relative;
                }
                .nav-link:hover { color: var(--text-primary); background: var(--accent-dim); }
                .nav-link.active { color: var(--text-primary); background: var(--surface-2); }

                .nav-right {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    flex-shrink: 0;
                }

                /* Notification Bell */
                .notif-btn {
                    position: relative;
                    width: 38px; height: 38px;
                    display: flex; align-items: center; justify-content: center;
                    border-radius: var(--radius-md);
                    background: var(--surface-1);
                    border: 1px solid var(--border);
                    color: var(--text-secondary);
                    transition: all var(--transition-fast);
                    cursor: pointer;
                }
                .notif-btn:hover { background: var(--surface-2); color: var(--text-primary); border-color: var(--border-light); }
                .notif-count {
                    position: absolute;
                    top: -5px; right: -5px;
                    width: 18px; height: 18px;
                    background: var(--danger);
                    color: #fff;
                    font-size: 10px; font-weight: 700;
                    border-radius: 50%;
                    display: flex; align-items: center; justify-content: center;
                    border: 2px solid var(--bg-primary);
                }

                /* Notification Dropdown */
                .dropdown-panel {
                    position: absolute;
                    top: calc(100% + 10px);
                    right: 0;
                    width: 300px;
                    background: var(--surface-1);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-lg);
                    animation: scaleIn 0.18s ease;
                    transform-origin: top right;
                    overflow: hidden;
                    z-index: 999;
                }
                .dropdown-panel-header {
                    padding: 14px 16px;
                    border-bottom: 1px solid var(--border);
                    font-size: 13px;
                    font-weight: 600;
                    color: var(--text-secondary);
                }
                .notif-item {
                    padding: 12px 16px;
                    font-size: 13px;
                    border-bottom: 1px solid var(--border);
                    transition: background var(--transition-fast);
                    color: var(--text-secondary);
                    line-height: 1.5;
                }
                .notif-item:last-child { border-bottom: none; }
                .notif-item:hover { background: var(--surface-2); }
                .notif-item.unread { color: var(--text-primary); font-weight: 500; }
                .notif-empty {
                    padding: 24px 16px;
                    text-align: center;
                    color: var(--text-muted);
                    font-size: 13px;
                }

                /* Profile button */
                .profile-btn {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 5px 10px 5px 5px;
                    border-radius: var(--radius-md);
                    background: var(--surface-1);
                    border: 1px solid var(--border);
                    cursor: pointer;
                    transition: all var(--transition-fast);
                }
                .profile-btn:hover { background: var(--surface-2); border-color: var(--border-light); }
                .profile-username {
                    font-size: 13px;
                    font-weight: 600;
                    color: var(--text-secondary);
                    max-width: 100px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }

                /* Profile Dropdown */
                .profile-dropdown {
                    position: absolute;
                    top: calc(100% + 10px);
                    right: 0;
                    width: 200px;
                    background: var(--surface-1);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-lg);
                    animation: scaleIn 0.18s ease;
                    transform-origin: top right;
                    overflow: hidden;
                    z-index: 999;
                    padding: 6px;
                }
                .profile-dropdown a,
                .profile-dropdown button {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    width: 100%;
                    padding: 10px 12px;
                    border-radius: var(--radius-sm);
                    font-size: 14px;
                    font-weight: 500;
                    color: var(--text-secondary);
                    transition: all var(--transition-fast);
                    text-align: left;
                    background: none;
                    border: none;
                    cursor: pointer;
                }
                .profile-dropdown a:hover,
                .profile-dropdown button:hover {
                    background: var(--surface-2);
                    color: var(--text-primary);
                }
                .profile-dropdown .logout-btn { color: var(--danger); }
                .profile-dropdown .logout-btn:hover { background: rgba(248,113,113,0.1); }
                .profile-divider { height: 1px; background: var(--border); margin: 6px 0; }

                /* Auth links */
                .auth-link {
                    padding: 8px 16px;
                    border-radius: var(--radius-md);
                    font-size: 14px;
                    font-weight: 600;
                    transition: all var(--transition-fast);
                }
                .auth-link-ghost {
                    color: var(--text-secondary);
                    background: transparent;
                    border: 1px solid var(--border);
                }
                .auth-link-ghost:hover { background: var(--surface-2); color: var(--text-primary); }
                .auth-link-primary {
                    color: #141414;
                    background: #ffffff;
                    border: 1px solid #ffffff;
                }
                .auth-link-primary:hover { background: #e8e8e8; box-shadow: 0 0 20px rgba(255,255,255,0.15); }

                /* Mobile menu */
                .hamburger {
                    display: none;
                    flex-direction: column;
                    gap: 5px;
                    width: 38px; height: 38px;
                    align-items: center;
                    justify-content: center;
                    border-radius: var(--radius-md);
                    background: var(--surface-1);
                    border: 1px solid var(--border);
                    cursor: pointer;
                    transition: background var(--transition-fast);
                }
                .hamburger:hover { background: var(--surface-2); }
                .ham-line {
                    width: 18px; height: 1.5px;
                    background: var(--text-secondary);
                    border-radius: 2px;
                    transition: all var(--transition-base);
                    display: block;
                }

                .mobile-menu {
                    position: fixed;
                    top: var(--navbar-height);
                    left: 0; right: 0;
                    background: var(--bg-secondary);
                    border-bottom: 1px solid var(--border);
                    padding: 16px 24px 24px;
                    animation: fadeInDown 0.2s ease;
                    z-index: 999;
                }
                .mobile-nav-link {
                    display: block;
                    padding: 12px 0;
                    font-size: 16px;
                    font-weight: 500;
                    color: var(--text-secondary);
                    border-bottom: 1px solid var(--border);
                    transition: color var(--transition-fast);
                }
                .mobile-nav-link:hover, .mobile-nav-link.active { color: var(--text-primary); }
                .mobile-nav-actions { display: flex; gap: 10px; margin-top: 16px; flex-wrap: wrap; }

                @media (max-width: 860px) {
                    .nav-links { display: none; }
                    .hamburger { display: flex; }
                    .add-project-btn { display: none; }
                    .notif-btn { display: none; }
                }
            `}</style>

            <nav className="navbar">
                <div className="container">
                    <div className="navbar-inner">
                        {/* Logo */}
                        <Link to="/" className="nav-logo">
                            Ad<span>Fusion</span>
                        </Link>

                        {/* Desktop Nav Links */}
                        <div className="nav-links">
                            {navLinks.map(({ to, label }) => (
                                <Link
                                    key={to}
                                    to={to}
                                    className={`nav-link ${isActive(to) ? 'active' : ''}`}
                                >
                                    {label}
                                </Link>
                            ))}
                        </div>

                        {/* Right side */}
                        <div className="nav-right">
                            {/* Add Project (Client only) */}
                            {role === 'client' && (
                                <Link to="/add-project" className="btn btn-primary btn-sm add-project-btn">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                    Add Project
                                </Link>
                            )}

                            {uid ? (
                                <>
                                    {/* Notification Bell */}
                                    <div className="relative" ref={notifRef}>
                                        <button
                                            className="notif-btn"
                                            onClick={() => { setNotifOpen(o => !o); if (!notifOpen) markAsRead(); }}
                                            aria-label="Notifications"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
                                            </svg>
                                            {unreadCount > 0 && (
                                                <span className="notif-count">{unreadCount > 9 ? '9+' : unreadCount}</span>
                                            )}
                                        </button>
                                        {notifOpen && (
                                            <div className="dropdown-panel">
                                                <div className="dropdown-panel-header">
                                                    Notifications {unreadCount > 0 && <span className="badge badge-danger" style={{marginLeft:8}}>{unreadCount} new</span>}
                                                </div>
                                                {notifications.length === 0 ? (
                                                    <div className="notif-empty">
                                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--border-light)" strokeWidth="1.5" style={{margin:'0 auto 8px'}}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                                                        No notifications yet
                                                    </div>
                                                ) : (
                                                    <div style={{maxHeight:280, overflowY:'auto'}}>
                                                        {notifications.map(n => (
                                                            <div key={n._id} className={`notif-item ${!n.isRead ? 'unread' : ''}`}>
                                                                {!n.isRead && <span className="notif-dot" style={{marginRight:8}}></span>}
                                                                {n.message}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Profile */}
                                    <div className="relative" ref={profileRef}>
                                        <button
                                            className="profile-btn"
                                            onClick={() => setProfileOpen(o => !o)}
                                            aria-label="Profile menu"
                                        >
                                            <img
                                                src={user?.profilepic ? `http://localhost:3000/uploads/${user.profilepic}` : defaultAvatar}
                                                alt="profile"
                                                className="avatar avatar-sm"
                                            />
                                            <span className="profile-username hide-mobile">{user?.username}</span>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" className="hide-mobile">
                                                <polyline points="6 9 12 15 18 9" />
                                            </svg>
                                        </button>
                                        {profileOpen && (
                                            <div className="profile-dropdown">
                                                <Link to={`/profile/${uid}`}>
                                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                                    My Profile
                                                </Link>
                                                {role === 'client' && (
                                                    <Link to="/my-projects">
                                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>
                                                        My Projects
                                                        {unreadCount > 0 && <span className="notif-dot" style={{marginLeft:'auto'}}></span>}
                                                    </Link>
                                                )}
                                                {role === 'marketer' && (
                                                    <Link to="/saved-projects">
                                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                                                        Saved Projects
                                                        {unreadCount > 0 && <span className="notif-dot" style={{marginLeft:'auto'}}></span>}
                                                    </Link>
                                                )}
                                                {role === 'marketer' && (
                                                    <Link to="/liked-projects">
                                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                                                        Liked Projects
                                                    </Link>
                                                )}
                                                {role === 'marketer' && (
                                                    <Link to="/my-proposals">
                                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                                                        My Proposals
                                                    </Link>
                                                )}
                                                <div className="profile-divider" />
                                                <button className="logout-btn" onClick={handleLogout}>
                                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                                                    Logout
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </>
                            ) : (
                                <div className="d-flex gap-2">
                                    <Link to="/login" className="auth-link auth-link-ghost">Login</Link>
                                    <Link to="/register" className="auth-link auth-link-primary">Sign Up</Link>
                                </div>
                            )}

                            {/* Mobile Hamburger */}
                            <button className="hamburger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
                                <span className="ham-line" style={mobileOpen ? {transform:'rotate(45deg) translate(5px, 5px)'} : {}}></span>
                                <span className="ham-line" style={mobileOpen ? {opacity:0} : {}}></span>
                                <span className="ham-line" style={mobileOpen ? {transform:'rotate(-45deg) translate(5px, -5px)'} : {}}></span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="mobile-menu">
                    {navLinks.map(({ to, label }) => (
                        <Link key={to} to={to} className={`mobile-nav-link ${isActive(to) ? 'active' : ''}`}>
                            {label}
                        </Link>
                    ))}
                    <div className="mobile-nav-actions">
                        {uid ? (
                            <>
                                <Link to={`/profile/${uid}`} className="btn btn-ghost btn-sm">Profile</Link>
                                {role === 'client' && <Link to="/my-projects" className="btn btn-ghost btn-sm">My Projects</Link>}
                                {role === 'marketer' && <Link to="/saved-projects" className="btn btn-ghost btn-sm">Saved</Link>}
                                {role === 'marketer' && <Link to="/liked-projects" className="btn btn-ghost btn-sm">❤️ Liked</Link>}
                                {role === 'marketer' && <Link to="/my-proposals" className="btn btn-ghost btn-sm">📝 Proposals</Link>}
                                {role === 'client' && <Link to="/add-project" className="btn btn-primary btn-sm">+ Add Project</Link>}
                                <button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
                                <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
