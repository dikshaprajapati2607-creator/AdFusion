import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AddCategory = () => {
  const [fData, setFdata]   = useState({ cname: '' });
  const [data, setData]     = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFdata({ ...fData, [name]: value });
  };

  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:4000/getCategory');
      setData(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fData.cname.trim()) return alert('Category name is required');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:4000/addCategory', fData);
      if (res.status === 200) {
        alert('Category added successfully');
        setFdata({ cname: '' });
        fetchData();
      }
    } catch (err) {
      console.log(err);
      alert('Failed to add category');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this category?')) return;
    try {
      const res = await axios.delete(`http://localhost:4000/deletecategory/${id}`);
      if (res.status === 200) {
        alert('Category deleted');
        fetchData();
      }
    } catch (err) {
      console.log(err);
      alert('Failed to delete');
    }
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar />
        <main className="page-content">

          <div className="page-header">
            <div>
              <h1 className="page-title">Category</h1>
              <p className="page-subtitle">Add and manage ad categories</p>
            </div>
          </div>

          <div className="split-panel">
            {/* ── Add Form ── */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Add Category</span>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit} className="form-grid">
                  <div className="form-group">
                    <label className="form-label">
                      Category Name <span className="required">*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      name="cname"
                      value={fData.cname}
                      placeholder="e.g. Digital Marketing"
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button className="btn-primary-custom w-full" type="submit" disabled={loading}>
                    {loading ? 'Adding…' : '+ Add Category'}
                  </button>
                </form>
              </div>
            </div>

            {/* ── Table ── */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">All Categories</span>
                <span className="badge badge-info">{data.length} total</span>
              </div>
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Category Name</th>
                      <th>ID</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.length === 0 ? (
                      <tr>
                        <td colSpan="4">
                          <div className="empty-state">
                            <div className="empty-state-icon">🗂️</div>
                            <div className="empty-state-text">No categories yet</div>
                          </div>
                        </td>
                      </tr>
                    ) : data.map((item, idx) => (
                      <tr key={item._id}>
                        <td style={{ color: 'var(--text-muted)' }}>{idx + 1}</td>
                        <td className="text-primary-col">{item.cname}</td>
                        <td><span className="id-chip">{item._id?.slice(-8)}</span></td>
                        <td>
                          <div className="action-btns">
                            <Link to={`/updcat/${item._id}`} className="action-btn edit" title="Edit">✏️</Link>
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

export default AddCategory;