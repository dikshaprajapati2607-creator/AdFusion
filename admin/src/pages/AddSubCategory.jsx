import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AddSubCategory = () => {
  const [fData, setFdata]       = useState({ cname: '', category: '' });
  const [data, setData]         = useState([]);
  const [category, setCategory] = useState([]);
  const [loading, setLoading]   = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFdata({ ...fData, [name]: value });
  };

  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:4000/getSubCategory');
      setData(Array.isArray(res.data) ? res.data : []);
    } catch (err) { console.log(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fData.cname.trim()) return alert('Sub Category name is required');
    if (!fData.category) return alert('Please select a category');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:4000/addSubCategory', fData);
      if (res.status === 200) {
        alert('Sub Category added successfully');
        setFdata({ cname: '', category: '' });
        fetchData();
      }
    } catch (err) {
      console.log(err);
      alert('Failed to add sub category');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this sub category?')) return;
    try {
      const res = await axios.delete(`http://localhost:4000/deleteSubCategory/${id}`);
      if (res.status === 200) { alert('Sub Category deleted'); fetchData(); }
    } catch (err) { console.log(err); alert('Failed to delete'); }
  };

  useEffect(() => {
    fetchData();
    axios.get('http://localhost:4000/getCategory')
      .then(res => setCategory(Array.isArray(res.data) ? res.data : []))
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
              <h1 className="page-title">Sub Category</h1>
              <p className="page-subtitle">Add and manage sub-categories</p>
            </div>
          </div>

          <div className="split-panel">
            {/* Add Form */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Add Sub Category</span>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit} className="form-grid">
                  <div className="form-group">
                    <label className="form-label">
                      Sub Category Name <span className="required">*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      name="cname"
                      value={fData.cname}
                      placeholder="e.g. Social Media Ads"
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      Parent Category <span className="required">*</span>
                    </label>
                    <select
                      className="form-control"
                      name="category"
                      value={fData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">— Choose a category —</option>
                      {category.map(cat => (
                        <option key={cat._id} value={cat._id}>{cat.cname}</option>
                      ))}
                    </select>
                  </div>
                  <button className="btn-primary-custom w-full" type="submit" disabled={loading}>
                    {loading ? 'Adding…' : '+ Add Sub Category'}
                  </button>
                </form>
              </div>
            </div>

            {/* Table */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">All Sub Categories</span>
                <span className="badge badge-info">{data.length} total</span>
              </div>
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Sub Category</th>
                      <th>Parent Category</th>
                      <th>ID</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.length === 0 ? (
                      <tr>
                        <td colSpan="5">
                          <div className="empty-state">
                            <div className="empty-state-icon">📂</div>
                            <div className="empty-state-text">No sub-categories yet</div>
                          </div>
                        </td>
                      </tr>
                    ) : data.map((item, idx) => (
                      <tr key={item._id}>
                        <td style={{ color: 'var(--text-muted)' }}>{idx + 1}</td>
                        <td className="text-primary-col">{item.cname}</td>
                        <td>
                          <span className="badge badge-violet">{item.category?.cname || '—'}</span>
                        </td>
                        <td><span className="id-chip">{item._id?.slice(-8)}</span></td>
                        <td>
                          <div className="action-btns">
                            <Link to={`/updsubcat/${item._id}`} className="action-btn edit" title="Edit">✏️</Link>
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

export default AddSubCategory;