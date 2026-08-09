import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AddCity = () => {
  const [fData, setFdata]     = useState({ cityname: '', stateId: '' });
  const [data, setData]       = useState([]);
  const [states, setStates]   = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFdata({ ...fData, [name]: value });
  };

  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:4000/getCity');
      setData(Array.isArray(res.data) ? res.data : []);
    } catch (err) { console.log(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fData.cityname.trim()) return alert('City name is required');
    if (!fData.stateId) return alert('Please select a state');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:4000/addCity', fData);
      if (res.status === 200) {
        alert('City added successfully');
        setFdata({ cityname: '', stateId: '' });
        fetchData();
      }
    } catch (err) {
      console.log(err);
      alert('Failed to add city');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this city?')) return;
    try {
      const res = await axios.delete(`http://localhost:4000/deleteCity/${id}`);
      if (res.status === 200) { alert('City deleted'); fetchData(); }
    } catch (err) { console.log(err); alert('Failed to delete'); }
  };

  useEffect(() => {
    fetchData();
    axios.get('http://localhost:4000/getState')
      .then(res => setStates(Array.isArray(res.data) ? res.data : []))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar />
        <main className="page-content">

          <div className="page-header">
            <div>
              <h1 className="page-title">City</h1>
              <p className="page-subtitle">Add and manage cities</p>
            </div>
          </div>

          <div className="split-panel">
            {/* Add Form */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Add City</span>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit} className="form-grid">
                  <div className="form-group">
                    <label className="form-label">
                      City Name <span className="required">*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      name="cityname"
                      value={fData.cityname}
                      placeholder="e.g. Mumbai"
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
                      value={fData.stateId}
                      onChange={handleChange}
                      required
                    >
                      <option value="">— Choose a state —</option>
                      {states.map(s => (
                        <option key={s._id} value={s._id}>{s.sname}</option>
                      ))}
                    </select>
                  </div>
                  <button className="btn-primary-custom w-full" type="submit" disabled={loading}>
                    {loading ? 'Adding…' : '+ Add City'}
                  </button>
                </form>
              </div>
            </div>

            {/* Table */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">All Cities</span>
                <span className="badge badge-info">{data.length} total</span>
              </div>
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>City Name</th>
                      <th>State</th>
                      <th>ID</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.length === 0 ? (
                      <tr>
                        <td colSpan="5">
                          <div className="empty-state">
                            <div className="empty-state-icon">🏙️</div>
                            <div className="empty-state-text">No cities yet</div>
                          </div>
                        </td>
                      </tr>
                    ) : data.map((item, idx) => (
                      <tr key={item._id}>
                        <td style={{ color: 'var(--text-muted)' }}>{idx + 1}</td>
                        <td className="text-primary-col">{item.cityname}</td>
                        <td>
                          <span className="badge badge-violet">{item.stateId?.sname || '—'}</span>
                        </td>
                        <td><span className="id-chip">{item._id?.slice(-8)}</span></td>
                        <td>
                          <div className="action-btns">
                            <Link to={`/updcity/${item._id}`} className="action-btn edit" title="Edit">✏️</Link>
                            <button className="action-btn delete" title="Delete" onClick={() => handleDelete(item._id)}>🗑️</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </main>
        <Footer />
      </div>
    </div>
  );
};

export default AddCity;