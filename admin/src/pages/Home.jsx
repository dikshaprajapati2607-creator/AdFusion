import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [users, setUsers]           = useState([]);
  const [marketers, setMarketers]   = useState([]);
  const [projects, setProjects]     = useState([]);
  const [category, setCategory]     = useState([]);
  const [subcategory, setSubCategory] = useState([]);
  const [state, setState]           = useState([]);
  const [city, setCity]             = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/users').then(r => setUsers(r.data)).catch(() => {});
    axios.get('http://localhost:4000/marketers').then(r => setMarketers(r.data)).catch(() => {});
    axios.get('http://localhost:3000/projects').then(r => setProjects(r.data)).catch(() => {});
    axios.get('http://localhost:4000/getCategory').then(r => setCategory(r.data)).catch(() => {});
    axios.get('http://localhost:4000/subcategory').then(r => setSubCategory(r.data)).catch(() => {});
    axios.get('http://localhost:4000/state').then(r => setState(r.data)).catch(() => {});
    axios.get('http://localhost:4000/city').then(r => setCity(r.data)).catch(() => {});
  }, []);

  const stats = [
    { label: 'Total Clients',       value: users.length,       icon: '👥', color: 'green',  link: '/users' },
    { label: 'Total Marketers',     value: marketers.length,   icon: '📣', color: 'orange', link: '/marketers' },
    { label: 'Total Projects',      value: projects.length,    icon: '📁', color: 'violet', link: '/projects' },
    { label: 'Total Categories',    value: category.length,    icon: '🗂️', color: 'cyan',   link: '/category' },
    { label: 'Total Sub Categories',value: subcategory.length, icon: '📂', color: 'pink',   link: '/subcategory' },
    { label: 'Total States',        value: state.length,       icon: '🗺️', color: 'violet', link: '/state' },
    { label: 'Total Cities',        value: city.length,        icon: '🏙️', color: 'red',    link: '/city' },
  ];

  const recentProjects = Array.isArray(projects) ? projects.slice(0, 8) : [];

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar />
        <main className="page-content">

          {/* ── Page Header ──────────────────────────────── */}
          <div className="page-header">
            <div className="page-header-left">
              <h1 className="page-title">Dashboard</h1>
              <p className="page-subtitle">Welcome back, Administrator 👋</p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link to="/projects" className="btn-secondary-custom">View All Projects</Link>
            </div>
          </div>

          {/* ── Stats Grid ───────────────────────────────── */}
          <div className="stats-grid">
            {stats.map((s) => (
              <Link to={s.link} key={s.label} className="stat-card" style={{ textDecoration: 'none' }}>
                <div className={`stat-icon-wrap ${s.color}`}>{s.icon}</div>
                <div className="stat-info">
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-value">{s.value}</div>
                </div>
              </Link>
            ))}
          </div>

          {/* ── Quick Links ──────────────────────────────── */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Quick Actions</span>
            </div>
            <div className="card-body" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {[
                { to: '/category',    label: '+ Add Category' },
                { to: '/subcategory', label: '+ Add Sub Category' },
                { to: '/state',       label: '+ Add State' },
                { to: '/city',        label: '+ Add City' },
              ].map(a => (
                <Link key={a.to} to={a.to} className="btn-primary-custom" style={{ fontSize: '13px', padding: '8px 16px' }}>
                  {a.label}
                </Link>
              ))}
            </div>
          </div>

          {/* ── Recent Projects Table ────────────────────── */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Recent Projects</span>
              <Link to="/projects" style={{ fontSize: '13px', color: 'var(--brand-primary)', fontWeight: 600 }}>
                View all →
              </Link>
            </div>
            <div className="data-table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Category</th>
                    <th>Sub Category</th>
                    <th>Budget</th>
                    <th>Client</th>
                    <th>Marketer</th>
                  </tr>
                </thead>
                <tbody>
                  {recentProjects.length === 0 ? (
                    <tr>
                      <td colSpan="6">
                        <div className="empty-state">
                          <div className="empty-state-icon">📭</div>
                          <div className="empty-state-text">No projects found</div>
                        </div>
                      </td>
                    </tr>
                  ) : recentProjects.map((project) => (
                    <tr key={project._id}>
                      <td>
                        <div className="user-cell">
                          <img
                            src={
                              project.image
                                ? `http://localhost:3000/uploads/${project.image}`
                                : 'https://via.placeholder.com/60x40/1e2330/6366f1?text=AD'
                            }
                            alt="project"
                            className="project-thumb"
                          />
                          <div>
                            <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '14px' }}>
                              {project.title}
                            </div>
                            <div className="id-chip">{project._id?.slice(-8)}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-info">{project.category || '—'}</span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>{project.subcategory || '—'}</td>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                        ₹{project.budget?.toLocaleString() || '—'}
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>
                        {project.clientId?.username || '—'}
                      </td>
                      <td>
                        {project.assignedMarketer?.marketername ? (
                          <span className="badge badge-success">{project.assignedMarketer.marketername}</span>
                        ) : (
                          <span className="badge badge-warning">Unassigned</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Home;