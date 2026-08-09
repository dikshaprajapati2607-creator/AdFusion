import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Marketers = () => {
  const [marketers, setMarketers] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/marketers')
      .then(res => setMarketers(Array.isArray(res.data) ? res.data : []))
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
              <h1 className="page-title">Marketers</h1>
              <p className="page-subtitle">{marketers.length} registered marketer{marketers.length !== 1 ? 's' : ''}</p>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">All Marketers</span>
              <span className="badge badge-violet">{marketers.length} total</span>
            </div>
            <div className="data-table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Marketer</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>City</th>
                    <th>Contact</th>
                    <th>Gender</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {marketers.length === 0 ? (
                    <tr>
                      <td colSpan="8">
                        <div className="empty-state">
                          <div className="empty-state-icon">📣</div>
                          <div className="empty-state-text">No marketers found</div>
                        </div>
                      </td>
                    </tr>
                  ) : marketers.map((m, idx) => (
                    <tr key={m._id}>
                      <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{idx + 1}</td>
                      <td>
                        <div className="user-cell">
                          <img
                            src={
                              m.profilepic
                                ? `http://localhost:4000/uploads/${m.profilepic}`
                                : `https://ui-avatars.com/api/?name=${encodeURIComponent(m.marketername || 'M')}&background=8b5cf6&color=fff&size=80`
                            }
                            alt={m.marketername}
                            className="user-avatar"
                          />
                          <div className="user-cell-info">
                            <div className="user-cell-name">{m.marketername || '—'}</div>
                            <div className="id-chip">{m._id?.slice(-8)}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>@{m.username || '—'}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{m.email || '—'}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{m.city || '—'}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{m.contact || '—'}</td>
                      <td>
                        {m.gender ? (
                          <span className={`badge ${m.gender === 'Male' ? 'badge-info' : 'badge-violet'}`}>
                            {m.gender}
                          </span>
                        ) : '—'}
                      </td>
                      <td>
                        <span className={`badge ${m.status === 1 ? 'badge-danger' : 'badge-success'}`}>
                          {m.status === 1 ? 'Blocked' : 'Active'}
                        </span>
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

export default Marketers;