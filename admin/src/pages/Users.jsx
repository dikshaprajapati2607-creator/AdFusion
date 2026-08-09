import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/users')
      .then(res => setUsers(Array.isArray(res.data) ? res.data : []))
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
              <h1 className="page-title">Clients</h1>
              <p className="page-subtitle">{users.length} registered client{users.length !== 1 ? 's' : ''}</p>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">All Clients</span>
              <span className="badge badge-info">{users.length} total</span>
            </div>
            <div className="data-table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Client</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Gender</th>
                    <th>DOB</th>
                    <th>City</th>
                    <th>Contact</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="9">
                        <div className="empty-state">
                          <div className="empty-state-icon">👥</div>
                          <div className="empty-state-text">No clients found</div>
                        </div>
                      </td>
                    </tr>
                  ) : users.map((user, idx) => (
                    <tr key={user._id}>
                      <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{idx + 1}</td>
                      <td>
                        <div className="user-cell">
                          <img
                            src={
                              user.profilepic
                                ? `http://localhost:4000/uploads/${user.profilepic}`
                                : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'U')}&background=6366f1&color=fff&size=80`
                            }
                            alt={user.name}
                            className="user-avatar"
                          />
                          <div className="user-cell-info">
                            <div className="user-cell-name">{user.name || '—'}</div>
                            <div className="id-chip">{user._id?.slice(-8)}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>@{user.username || '—'}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{user.email || '—'}</td>
                      <td>
                        {user.gender ? (
                          <span className={`badge ${user.gender === 'Male' ? 'badge-info' : 'badge-violet'}`}>
                            {user.gender}
                          </span>
                        ) : '—'}
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                        {user.dob ? new Date(user.dob).toLocaleDateString() : '—'}
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>{user.city || '—'}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{user.contact || '—'}</td>
                      <td>
                        <span className={`badge ${user.status === 1 ? 'badge-danger' : 'badge-success'}`}>
                          {user.status === 1 ? 'Blocked' : 'Active'}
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

export default Users;