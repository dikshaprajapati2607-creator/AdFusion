import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const UpdateCity = () => {
  const [updData, setUpdData] = useState({ cityname: '', stateId: '' });
  const [states, setStates]   = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:4000/cityDetails/${id}`)
      .then(res => { if (res.status === 200) setUpdData(res.data); })
      .catch(err => console.log(err));
    axios.get('http://localhost:4000/getState')
      .then(res => setStates(Array.isArray(res.data) ? res.data : []))
      .catch(err => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdData({ ...updData, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:4000/updateCity/${id}`, updData);
      if (res.status === 200) {
        alert('City updated successfully');
        navigate('/city');
      } else {
        alert('Failed to update city');
      }
    } catch (err) {
      console.log(err);
      alert('Failed to update city');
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
              <h1 className="page-title">Update City</h1>
              <p className="page-subtitle">Edit city details</p>
            </div>
            <Link to="/city" className="btn-secondary-custom">← Back to Cities</Link>
          </div>

          <div style={{ maxWidth: '480px' }}>
            <div className="card">
              <div className="card-header">
                <span className="card-title">Edit City</span>
                <span className="id-chip">{id?.slice(-8)}</span>
              </div>
              <div className="card-body">
                <form onSubmit={handleUpdate} className="form-grid">
                  <div className="form-group">
                    <label className="form-label">
                      City Name <span className="required">*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      name="cityname"
                      value={updData.cityname || ''}
                      placeholder="City name"
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      Select State <span className="required">*</span>
                    </label>
                    <select
                      className="form-control"
                      name="stateId"
                      value={updData.stateId?._id || updData.stateId || ''}
                      onChange={handleChange}
                    >
                      <option value="">— Choose a state —</option>
                      {states.map(s => (
                        <option key={s._id} value={s._id}>{s.sname}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-primary-custom" type="submit" style={{ flex: 1 }}>
                      ✓ Save Changes
                    </button>
                    <Link to="/city" className="btn-secondary-custom" style={{ flex: 1, justifyContent: 'center' }}>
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

export default UpdateCity;
