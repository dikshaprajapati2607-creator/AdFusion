import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/projects')
      .then(res => setProjects(Array.isArray(res.data) ? res.data : []))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar />
        <main className="page-content">

          <div className="page-header">
            <div className="page-header-left">
              <h1 className="page-title">Projects</h1>
              <p className="page-subtitle">{projects.length} project{projects.length !== 1 ? 's' : ''} in total</p>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">All Projects</span>
              <span className="badge badge-violet">{projects.length} total</span>
            </div>
            <div className="data-table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Image</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Sub Category</th>
                    <th>Budget</th>
                    <th>Client</th>
                    <th>Marketer</th>
                    <th>Start</th>
                    <th>End</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.length === 0 ? (
                    <tr>
                      <td colSpan="11">
                        <div className="empty-state">
                          <div className="empty-state-icon">📁</div>
                          <div className="empty-state-text">No projects found</div>
                        </div>
                      </td>
                    </tr>
                  ) : projects.map((project, idx) => (
                    <tr key={project._id}>
                      <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{idx + 1}</td>
                      <td>
                        <img
                          src={
                            project.image
                              ? `http://localhost:4000/uploads/${project.image}`
                              : 'https://via.placeholder.com/80x50/1e2330/6366f1?text=AD'
                          }
                          alt="project"
                          className="project-thumb"
                        />
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{project.title || '—'}</div>
                        <div className="id-chip">{project._id?.slice(-8)}</div>
                      </td>
                      <td>
                        <span className="badge badge-info">{project.category || '—'}</span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>{project.subcategory || '—'}</td>
                      <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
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
                      <td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                        {project.proposalStartDate ? new Date(project.proposalStartDate).toLocaleDateString() : '—'}
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                        {project.proposalEndDate ? new Date(project.proposalEndDate).toLocaleDateString() : '—'}
                      </td>
                      <td>
                        <div className="action-btns">
                          <button
                            className="action-btn view"
                            title="View"
                            onClick={() => console.log('View', project._id)}
                          >
                            👁
                          </button>
                        </div>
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

export default Projects;