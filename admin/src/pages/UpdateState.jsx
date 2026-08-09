import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const UpdateState = () => {
  const [updData, setUpdData] = useState({ sname: '' });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:4000/stateDetails/${id}`)
      .then(res => { if (res.status === 200) setUpdData(res.data); })
      .catch(err => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdData({ ...updData, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:4000/updateState/${id}`, updData);
      if (res.status === 200) {
        alert('State updated successfully');
        navigate('/state');
      } else {
        alert('Failed to update state');
      }
    } catch (err) {
      console.log(err);
      alert('Failed to update state');
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar />
        <main className="page-content">

          <div className="page-header">
            <div>
              <h1 className="page-title">Update State</h1>
              <p className="page-subtitle">Edit state details</p>
            </div>
            <Link to="/state" className="btn-secondary-custom">← Back to States</Link>
          </div>

          <div style={{ maxWidth: '480px' }}>
            <div className="card">
              <div className="card-header">
                <span className="card-title">Edit State</span>
                <span className="id-chip">{id?.slice(-8)}</span>
              </div>
              <div className="card-body">
                <form onSubmit={handleUpdate} className="form-grid">
                  <div className="form-group">
                    <label className="form-label">
                      State Name <span className="required">*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      name="sname"
                      value={updData.sname || ''}
                      placeholder="State name"
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-primary-custom" type="submit" style={{ flex: 1 }}>
                      ✓ Save Changes
                    </button>
                    <Link to="/state" className="btn-secondary-custom" style={{ flex: 1, justifyContent: 'center' }}>
                      Cancel
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>

        </main>
        <Footer />
      </div>
    </div>
  );
};

export default UpdateState;
